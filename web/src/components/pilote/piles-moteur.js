/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les piles » (`piles`, V3), SM, PC et SVT. Plan : docs/refonte/specs/piles.md (fiche C8). Suite directe
 * d’« Évolution spontanée d’un système chimique », dont elle reprend le critère, les mots et les notations.
 *
 * Dix parties, 38 étapes : l’énigme (une réaction qui ne donne que de la chaleur), ce qu’il faut savoir, construire la pile, le
 * sens, une mesure suffit, les équations, compter les électrons, la pile s’use, au bac (PC 2024 R, 2021 R, 2017 N, 2012 N), le retour.
 *
 * Aucun nombre affiché n’est écrit à la main ici : tout provient de `piles-outils.js`. Les citations du bac gardent leur
 * typographie (point pour « multiplié par », capitales sans accent), lues sur les scans.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./piles-autrement";
import {
  fr, ent, sciH, TN, TS, outilsPi, VERIF_DEFAUTS, F, M, K, PILE, HEURE, USURE, B24, B21, B17, B12,
} from "./piles-outils";
import { lireNombre, proche } from "./exercices/nombre.js";
import { scenesA } from "./piles-scenes-a";
import { scenesB } from "./piles-scenes-b";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, S } = ctx;
    const $ = ctx.$;
    const tx = String.raw;
    const O = outilsPi(ctx);
    if (VERIF_DEFAUTS.length) throw new Error("contrôles piles invalides : " + VERIF_DEFAUTS.join(" ; "));
    scenesA(ctx, O);
    scenesB(ctx, O);

    /* ---------- nombres formatés depuis les outils ---------- */
    const kNi = `10<sup>${Math.round(Math.log10(K.znNi))}</sup>`, kCu = "5·10<sup>36</sup>";
    const sciN = (...a) => `<span class="nw">${sciH(...a)}</span>`;
    const Fh = sciN(F, 2), iMa = ent(PILE.I * 1000), vMl = ent(PILE.V * 1000), cM = fr(PILE.c, 2);
    const neH = sciN(HEURE.ne, 3), nZnH = sciN(HEURE.nZn, 2), QH = ent(HEURE.Q), dmZ = ent(-HEURE.dmZn), dmC = ent(HEURE.dmCu);
    const mZn = fr(M.Zn, 1), lameG = fr(PILE.mZn, 2), nLame = sciN(USURE.nZn), nCu = sciN(USURE.nCu), Qmax = ent(USURE.Q);
    const pt = (b) => `${fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0)} pt`;

    /* ---------- mise en forme du panneau (sans regard en arrière : iOS 15) ---------- */
    const IX = { "Q_r,i": "<i>Q</i><sub>r,i</sub>", "Q_r": "<i>Q</i><sub>r</sub>", "Q_max": "<i>Q</i><sub>max</sub>", "Δt_max": "Δ<i>t</i><sub>max</sub>", "Δt": "Δ<i>t</i>", "Δm": "Δ<i>m</i>" };
    const IXRE = /\[[^\[\]]+\]_[i0]|Q_r,i|Q_r|Q_max|Δt_max|Δt|Δm|(^|[^\p{L}\p{N}_°])(K|I|F|Q|M|n|x)(?![\p{L}\p{N}_’'⁺²])/gu;
    const ixSub = (m, pre, l) => (l ? `${pre}<i>${l}</i>` : IX[m] || `${m.slice(0, -2)}<sub>${m.slice(-1)}</sub>`);
    const ix = (s) => typeof s !== "string" ? s : s.split(/(<sub>.*?<\/sub>|<sup>.*?<\/sup>|<i>.*?<\/i>|<\/?[a-zA-Z][^>]*>|\[\[[^\]]*\]\])/).map((p, i) => (i % 2 ? p : p.replace(IXRE, ixSub))).join("");
    const pct = (s) => typeof s === "string"
      ? s.replace(/(\d|<\/sup>) (mol·L⁻¹|mol\.L⁻¹|g\.mol⁻¹|g·mol⁻¹|C·mol⁻¹|C\.mol⁻¹|mol|mL|mA|mg|min|pt|C|A|V|g|h|s|e⁻)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
      : s;
    const P2 = (s) => pct(ix(s));

    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: P2(x), fb: P2(fb), juste: !!j, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: P2(x), ok, fb: P2(fb), indice: P2(indice) })) });
    const copie = (...l) => `<div class="pi-copie">${l.map((x) => `<p>${ctx.html(P2(x))}</p>`).join("")}</div>`;
    const cite = (s) => copie(`« ${s} »`);

    /* ---------- états de scène ---------- */
    const CI = (o) => ({
      jeu: "pile", g: "Zn", d: "Cu", fil: 0, app: "A", brn: 0, lec: "", vl: 0, pont: 0, ion: 0, ib: 0, el: 0, u: 0, ci: 0,
      sg: 0, nm: 0, neg: "g", us: 0, ep: 0, io: 1, cl: 0, cg: "", cd: "", th: 0, dep: 0, rv: 0, tit: "", sub: "", ...o,
    });
    const MONTE = (o) => CI({ fil: 1, pont: 1, ...o });       // la pile montée : le fil, l’appareil, le pont
    const AX = (o) => ({ ax: "ni", x: 0, kv: 1, qv: 1, us: 0, tit: "", sub: "", ...o });
    const BC = (carte, n = 0) => ({ carte, n });

    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "Construire la pile", court: "Monter" },
      { name: "Le sens", court: "Sens" },
      { name: "Une mesure suffit", court: "Mesurer" },
      { name: "Les équations", court: "Équations" },
      { name: "Compter les électrons", court: "Compter" },
      { name: "La pile s’use", court: "User" },
      { name: "Au bac", court: "Au bac" },
      { name: "Retour à l’énigme", court: "Retour" },
    ];

    const STEPS = [
      /* ===== 0. L’énigme ===== */
      {
        cle: "melange", beat: 0, scene: "circuit",
        set: CI({ jeu: "becher", dep: 1, tit: "Du zinc dans une solution bleue", sub: "du cuivre rouge s’est déposé" }),
        text: ["Une lame de zinc plonge dans une solution bleue de sulfate de cuivre. Du cuivre rouge se dépose sur le zinc, et le bleu pâlit. Cette réaction libère de l’énergie."],
        pari: {
          label: "Ici, cette énergie devient…", apresScene: true,
          reveal: [{ p: { th: 1 }, d: 1600 }],
          apres: { html: "<p>Rien d’autre ne s’échappe du bécher : ni lumière, ni courant. On voudrait mieux que de la chaleur.</p>" },
          ...BET([
            ["un courant électrique.", "Un courant utilisable passe dans un fil. Ici, il n’y a pas de fil : regarde le thermomètre."],
            ["de la chaleur.", "Regarde le thermomètre : la solution chauffe.", 1],
            ["une réserve dans le cuivre.", "Le cuivre déposé ne garde pas l’énergie libérée : regarde le thermomètre."],
          ]),
        },
      },
      {
        cle: "separer-pari", beat: 0, scene: "circuit",
        set: CI({ d: "", io: 0, tit: "Les deux réactifs séparés", sub: "chacun dans son bécher", cl: 1, cg: "lame de zinc", cd: "solution bleue" }),
        text: [{ t: "Et si on séparait les deux réactifs, pour récupérer autre chose que de la chaleur ?", fort: true }, "Le zinc est dans un bécher, la solution bleue dans un autre. Plus rien ne se passe."],
        pari: {
          tranche: "pont", label: "Pour que du cuivre se dépose, sans tout perdre en chaleur, il faut…",
          ...BET([
            ["remettre le zinc dans la solution bleue.", "Cela marche, mais on retrouve la chaleur. Est-ce le seul moyen ? Garde ta réponse : on la vérifie dans la partie suivante."],
            ["relier les deux béchers.", "Relier, mais avec quoi ? Garde ta réponse : on la vérifie dans la partie suivante.", 1],
            ["seulement attendre plus longtemps.", "Rien ne passe d’un bécher à l’autre. Garde ta réponse : on la vérifie dans la partie suivante."],
          ]),
        },
      },

      /* ===== 1. Ce qu’il faut savoir ===== */
      {
        cle: "sav-critere", beat: 1, scene: "echelle",
        set: AX({ tit: "Une autre réaction", sub: "zinc et ions nickel, dans un seul bécher" }), sujet: "le critère d’évolution spontanée (Q_r,i face à K)",
        text: ["Avant de répondre, un rappel : juste du premier coup, tu passes à la suite.", `Une lame de zinc plonge dans une solution qui contient autant d’ions Zn²⁺ que d’ions Ni²⁺. Donc Q_r,i = 1. Le sujet 2011 (rattrapage, PC) donne K = ${kNi}.`],
        verifie: {
          label: "Le système évolue…",
          reveal: [{ p: { x: 1 }, d: 2200 }],
          apres: {
            get html() {
              return ctx.juste("sav-critere")
                ? "<button type=\"button\" class=\"pi-saut\" data-aller=\"demi-pile\">Je le sais : passer à la suite →</button>"
                : "<p class=\"small\">Pour revoir ce critère : <a href=\"/pilote/evolution-spontanee\">leçon sur l’évolution spontanée</a>.</p>";
            },
          },
          ...VF([
            ["dans le sens direct (1)", true, `Oui : 1 est sous K = ${kNi}, donc Q_r monte vers K.`],
            ["dans le sens inverse (2)", false, "Critère lu à l’envers : Q_r va vers K, et K est bien au-dessus de 1.", "Q_r va toujours vers K. Doit-il monter ou descendre ?"],
            ["dans aucun des deux sens", false, "Autant d’un ion que de l’autre, ce n’est pas l’équilibre : l’équilibre, c’est Q_r = K.", "À l’équilibre, Q_r vaut-il 1, ou K ?"],
          ]),
        },
      },
      {
        cle: "sav-demi", beat: 1, scene: "bac", set: BC("demi"), sujet: "oxydation et réduction : qui cède, qui capte",
        text: ["L’ion Ni²⁺ devient un atome de nickel, Ni."],
        verifie: {
          label: "C’est…", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p>Oxydation : une espèce cède des électrons. Réduction : une espèce en capte. Les deux ont toujours lieu ensemble.</p>" },
          ...VF([
            ["une réduction : il capte 2 e⁻", true, "Oui : de la charge +2 à la charge 0, il a reçu deux charges négatives. Capter des électrons, c’est être réduit."],
            ["une oxydation : il capte 2 e⁻", false, "Les électrons sont bien comptés, le mot est inversé : capter des électrons, c’est être réduit.", "Le nombre d’électrons est juste. Comment appelle-t-on le fait d’en capter ?"],
            ["une oxydation : il cède 2 e⁻", false, "En cédant des électrons, l’ion deviendrait encore plus positif. Ici la charge passe de +2 à 0 : il en capte.", "La charge passe de +2 à 0. Faut-il ajouter ou enlever des charges négatives ?"],
          ]),
        },
      },

      /* ===== 2. Construire la pile ===== */
      {
        cle: "demi-pile", beat: 2, scene: "circuit",
        set: CI({ tit: "Deux demi-piles", sub: "chaque lame dans une solution de ses ions" }), sujet: "une demi-pile : un métal et ses ions",
        text: ["Chaque lame plonge dans une solution de ses propres ions. Un métal et ses ions forment une [[demipile|demi-pile]]."],
        pari: {
          label: "Avec une lame d’argent, on prend une solution…",
          apres: { html: "<p>Le couple est alors Ag⁺/Ag. Avec du zinc et du cuivre, on obtient la [[daniell|pile Daniell]].</p>" },
          ...VF([
            ["d’ions argent Ag⁺", true, "Oui : la lame et la solution portent les deux espèces du même couple, Ag⁺/Ag."],
            ["d’ions cuivre Cu²⁺", false, "Cu²⁺ appartient au couple Cu²⁺/Cu : il va avec une lame de cuivre.", "Regarde les deux béchers : quel lien y a-t-il entre la lame et les ions ?"],
            ["d’ions zinc Zn²⁺", false, "Zn²⁺ appartient au couple Zn²⁺/Zn : il va avec une lame de zinc.", "Regarde les deux béchers : quel lien y a-t-il entre la lame et les ions ?"],
          ]),
        },
      },
      {
        cle: "fil-pari", beat: 2, scene: "circuit",
        set: CI({ fil: 1, lec: "0 mA", tit: "Un fil, et rien d’autre", sub: "les deux solutions ne se touchent pas" }),
        text: ["On relie les deux lames par un fil et un ampèremètre. Les deux solutions, elles, ne sont pas reliées."],
        pari: {
          label: "L’ampèremètre indique…", reveal: [{ p: { vl: 1 }, d: 600 }],
          apres: { html: "<p>Des électrons qui quitteraient le zinc rendraient un bécher positif et l’autre négatif. Ces charges les retiendraient aussitôt. Il manque un second chemin.</p>" },
          ...BET([
            ["un courant qui dure.", "Regarde l’ampèremètre, puis demande-toi ce que devient la charge de chaque bécher."],
            ["un courant nul.", "Regarde l’ampèremètre : le circuit n’est pas fermé.", 1],
            ["un courant qui grandit.", "Regarde l’ampèremètre, puis demande-toi ce que devient la charge de chaque bécher."],
          ]),
        },
      },
      {
        cle: "pont", beat: 2, scene: "circuit",
        set: MONTE({ lec: `${iMa} mA`, tit: "On ferme le circuit", sub: "un pont entre les deux solutions" }), seq: [{ p: { vl: 1 }, d: 300 }], sujet: "le rôle du pont salin",
        text: ["On pose un [[pont|pont salin]] : un tube rempli d’une solution de nitrate de potassium. Cette fois, un courant passe, et il dure."],
        pari: {
          label: "Dans le pont circulent…", reveal: [{ p: { ion: 1 }, d: 600 }],
          apres: {
            get html() {
              const j = S.first["separer-pari"];
              const v = j == null ? "" : j === 1 ? " Tu avais parié qu’il fallait relier les béchers : c’est cela, mais avec deux liens." : " À l’énigme, il fallait donc relier les béchers, avec deux liens.";
              return `<p><b>Électrons dans le fil, ions dans les solutions et le pont.</b>${v}</p>`;
            },
          },
          ...VF([
            ["des ions", true, "Oui : une solution conduit par ses ions, ici K⁺ et NO₃⁻."],
            ["des électrons", false, "Les électrons libres circulent dans les métaux. Dans une solution, ce sont des ions qui se déplacent.", "Le pont contient une solution, pas un métal. Qu’est-ce qui porte les charges dans une solution ?"],
            ["des atomes", false, "Un atome n’a pas de charge : son déplacement ne ferait aucun courant.", "Pour faire un courant, il faut des porteurs de charge. Un atome est-il chargé ?"],
          ]),
        },
      },
      {
        cle: "volta-pari", beat: 2, scene: "circuit",
        set: CI({ jeu: "volta", tit: "Volta, 1800", sub: "des disques de zinc et de cuivre, du carton" }),
        text: ["En 1800, Alessandro Volta empile des disques de zinc et de cuivre, séparés par du carton. C’est la première pile : le mot vient de là."],
        pari: {
          label: "Pour obtenir un courant qui dure, le carton doit être…", reveal: [{ p: { rv: 1 }, d: 700 }],
          apres: { html: "<p>L’eau salée contient des ions mobiles : le carton mouillé joue le rôle du pont.</p>" },
          ...BET([
            ["bien sec.", "Un carton sec n’a pas d’ions mobiles : rien ne ferme le circuit entre deux disques."],
            ["trempé dans l’eau salée.", "C’est ce que Volta a fait.", 1],
            ["trempé dans l’huile.", "L’huile mouille le carton, mais elle ne contient pas d’ions mobiles."],
          ]),
        },
      },
      {
        cle: "pont-sens", beat: 2, scene: "circuit",
        set: MONTE({ ion: 1, tit: "Dans le pont salin", sub: "du nitrate de potassium" }), sujet: "le sens des ions dans le pont salin",
        text: ["Quand la pile débite, des atomes de zinc passent en solution : ils deviennent des ions Zn²⁺. Cette solution doit pourtant rester neutre."],
        pari: {
          label: "Vers la solution de zinc, le pont envoie…", reveal: [{ p: { ib: 1 }, d: 1200 }],
          apres: { html: "<p>De l’autre côté, des ions Cu²⁺ disparaissent : le pont y envoie des ions K⁺.</p>" },
          ...VF([
            ["des ions NO₃⁻", true, "Oui : leurs charges négatives compensent les charges positives des ions Zn²⁺ qui arrivent."],
            ["des ions K⁺", false, "K⁺ est positif : il ajouterait des charges positives là où il y en a déjà trop.", "La solution gagne des charges positives. Quel signe faut-il lui apporter ?"],
            ["des électrons", false, "Le signe conviendrait, mais les électrons ne circulent pas dans une solution : ils restent dans les métaux.", "Le signe est bon. Mais qu’est-ce qui circule dans le pont ?"],
          ]),
        },
      },

      /* ===== 3. Le sens ===== */
      {
        cle: "sens", beat: 3, scene: "circuit",
        set: MONTE({ tit: "La pile zinc-cuivre", sub: `${vMl} mL de chaque solution, à ${cM} mol·L^{−1}` }), sujet: "du critère d’évolution au sens des électrons",
        text: ["La réaction Zn + Cu²⁺ ⇄ Zn²⁺ + Cu est la même que dans le bécher.", `Au départ, les deux ions ont la même concentration : Q_r,i = 1. Et K = ${kCu} (sujet 2012, PC).`],
        pari: {
          label: "D’après Q_r,i et K, les électrons vont…", reveal: [{ p: { el: 1 }, d: 400 }, { p: { u: 1 }, d: 2600 }],
          apres: { html: "<p>Q_r,i &lt; K : sens direct. Le zinc cède 2 électrons, l’ion Cu²⁺ les capte à la surface du cuivre. C’est le critère qui donne le sens.</p>" },
          ...VF([
            ["du zinc au cuivre, par le fil", true, "Oui : Q_r,i est sous K, donc le sens direct. Le zinc cède, et le fil conduit."],
            ["du cuivre au zinc, par le fil", false, "Ce serait le sens inverse (2), où le cuivre cède des électrons. Or Q_r,i &lt; K.", "Compare Q_r,i à K : quel sens ? Dans ce sens, quel métal cède des électrons ?"],
            ["du zinc au cuivre, par le pont", false, "Le départ et l’arrivée sont bons. Mais le pont conduit par des ions : les électrons prennent le fil.", "Le départ et l’arrivée sont bons. Qu’est-ce qui circule dans le pont ?"],
          ]),
        },
      },
      {
        cle: "courant-pari", beat: 3, scene: "circuit",
        set: MONTE({ el: 1, tit: "Électrons et courant", sub: "dans le fil" }),
        text: ["Dans le fil, les électrons vont du zinc au cuivre. On cherche maintenant le sens du courant I."],
        pari: {
          label: "Dans le fil, le courant I va…", reveal: [{ p: { ci: 1 }, d: 600 }, { p: { u: 1 }, d: 2200 }],
          apres: { html: "<p>Le sens du courant a été choisi comme celui des charges positives. Les électrons sont négatifs : ils vont à l’inverse de I.</p>" },
          ...BET([
            ["du zinc au cuivre.", "C’est le sens des électrons. Regarde la flèche de I : le sens du courant est celui des charges positives."],
            ["du cuivre au zinc.", "Regarde la flèche de I : elle est à l’opposé de celle des électrons.", 1],
            ["dans les deux sens.", "Un courant continu n’a qu’un sens. Regarde la flèche de I."],
          ]),
        },
      },
      {
        cle: "pole", beat: 3, scene: "circuit",
        set: MONTE({ el: 1, ci: 1, tit: "Où est la borne + ?", sub: "les électrons e^{−} et le courant *I*" }), sujet: "trouver la borne + avec le sens du courant",
        text: ["Dans le fil, le courant va de la borne + à la borne −."],
        pari: {
          label: "La borne + est…", reveal: [{ p: { sg: 1 }, d: 600 }],
          apres: { html: "<p>La borne − est le zinc : c’est de là que partent les électrons.</p>" },
          ...VF([
            ["la lame de cuivre", true, "Oui : le courant I en sort, et il revient par le zinc."],
            ["la lame de zinc", false, "Le zinc est la borne d’où partent les électrons. Ils sont négatifs : ils quittent la borne −.", "Suis la flèche de I. De quelle lame sort-elle ?"],
            ["chacune à son tour", false, "Le courant garde le même sens tant que la réaction va dans le même sens. La borne + ne change pas.", "La flèche de I change-t-elle de sens pendant que la pile débite ?"],
          ]),
        },
      },
      {
        cle: "anode-pari", beat: 3, scene: "circuit",
        set: MONTE({ el: 1, sg: 1, tit: "Une électrode, une réaction", sub: "la pile débite" }), sujet: "l’anode : l’électrode de l’oxydation",
        text: ["On appelle [[anode]] l’électrode où a lieu l’oxydation, et [[cathode]] celle où a lieu la réduction."],
        pari: {
          label: "Dans cette pile, l’anode est…", reveal: [{ p: { nm: 1 }, d: 700 }],
          apres: { html: "<p>Pour toute pile qui débite : anode et oxydation à la borne −, cathode et réduction à la borne +.</p>" },
          ...VF([
            ["la lame de zinc", true, "Oui : le zinc cède des électrons, il s’oxyde. L’anode est ici la borne −."],
            ["la lame de cuivre", false, "Sur le cuivre, les ions Cu²⁺ captent des électrons : c’est une réduction. C’est la cathode.", "Cherche d’abord où une espèce cède des électrons."],
            ["les deux lames", false, "Chaque lame a sa réaction : une oxydation d’un côté, une réduction de l’autre.", "Les électrons partent d’une lame et arrivent à l’autre. Les deux lames font-elles la même chose ?"],
          ]),
        },
      },
      {
        cle: "renverser-pari", beat: 3, scene: "circuit",
        set: MONTE({ g: "Ag", neg: "d", tit: "On change une demi-pile", sub: "argent et cuivre" }),
        text: ["On remplace le zinc et sa solution par de l’argent et des ions Ag⁺. Quand cette pile débite, de l’argent se dépose."],
        pari: {
          label: "La lame de cuivre devient…", reveal: [{ p: { el: 1 }, d: 400 }, { p: { u: 1 }, d: 2400 }, { p: { sg: 1, ci: 1 }, d: 600 }],
          apres: { html: "<p>Les ions Ag⁺ captent des électrons ; c’est donc le cuivre qui les cède. <b>Le signe ne tient pas au métal, il tient à la réaction.</b></p>" },
          ...BET([
            ["la borne +, comme avant.", "Regarde d’où partent les électrons : le cuivre n’a pas gardé son signe."],
            ["la borne −, cette fois.", "Regarde d’où partent les électrons.", 1],
            ["tantôt la borne +, tantôt la borne −.", "Regarde les électrons : ils gardent un seul sens tant que la pile débite."],
          ]),
        },
      },

      /* ===== 4. Une mesure suffit ===== */
      {
        cle: "ampere", beat: 4, scene: "circuit",
        set: MONTE({ ci: 1, brn: 1, lec: `−${iMa} mA`, tit: "Lire un ampèremètre", sub: `le courant vaut ${iMa} mA` }), sujet: "le signe affiché par un ampèremètre",
        text: ["Un ampèremètre affiche un nombre positif quand le courant y entre par la borne A et en sort par la borne COM.", "Ici, la borne COM est reliée à la lame de cuivre."],
        pari: {
          label: "Il affiche…", reveal: [{ p: { vl: 1 }, d: 600 }],
          apres: { html: "<p>À retenir : si l’affichage est positif, la borne COM est du côté de la borne −.</p>" },
          ...VF([
            [`−${iMa} mA`, true, "Oui : le courant vient du cuivre, il entre donc par COM. L’appareil le compte négatif."],
            [`+${iMa} mA`, false, "Le courant entre ici par COM, pas par A. Le signe dépend du branchement.", "Suis la flèche de I : par quelle borne entre-t-elle dans l’appareil ?"],
            ["0 mA", false, "Brancher l’appareil à l’envers n’arrête pas le courant : seul le signe change.", "L’appareil est à l’envers, mais le circuit est-il ouvert ?"],
          ]),
        },
      },
      {
        cle: "fem", beat: 4, scene: "circuit",
        set: MONTE({ g: "X", d: "Y", app: "V", brn: 1, vl: 1, lec: "négatif", tit: "Une pile inconnue", sub: "deux métaux, X et Y ; elle ne débite pas" }), sujet: "la f.é.m. et la polarité lues sur un voltmètre",
        text: ["Une pile est faite de deux métaux inconnus. On branche un voltmètre : sa borne <i>V</i> sur X, sa borne COM sur Y. Il affiche un nombre négatif."],
        pari: {
          label: "La borne + est…", reveal: [{ p: { sg: 1 }, d: 600 }],
          apres: { html: "<p>La [[fem|f.é.m.]] <i>E</i> est la tension entre la borne + et la borne −, quand la pile ne débite pas. Elle est positive. Pour la pile zinc-cuivre, on mesure environ 1,1 V ; une autre pile donne une autre valeur.</p>" },
          ...VF([
            ["la lame Y", true, "Oui : l’appareil mesure <i>V</i><sub>X</sub> − <i>V</i><sub>Y</sub>, qui est négatif. Y est donc au potentiel le plus haut."],
            ["la lame X", false, "Avec X à la borne +, l’appareil afficherait un nombre positif.", "L’appareil mesure <i>V</i><sub>X</sub> − <i>V</i><sub>Y</sub>. Si c’est négatif, lequel est le plus grand ?"],
            ["impossible à savoir ainsi", false, "Le signe suffit : il dit quelle lame est au potentiel le plus haut, même sans connaître les métaux.", "Que dit le signe de <i>V</i><sub>X</sub> − <i>V</i><sub>Y</sub> ?"],
          ]),
        },
      },
      {
        cle: "conventionnel", beat: 4, scene: "circuit",
        set: MONTE({ g: "Ag", neg: "d", sg: 1, tit: "La pile cuivre-argent", sub: "à ranger en une ligne" }), sujet: "le schéma conventionnel d’une pile",
        text: ["Le schéma conventionnel tient en une ligne. La borne − s’écrit à gauche, la borne + à droite. Les métaux sont aux deux bouts, et // représente le pont salin."],
        pari: {
          label: "Pour cette pile, on écrit…",
          apres: { html: "<p>La place sur la table ne compte pas : ici, l’argent est à gauche du montage et à droite du schéma.</p>" },
          ...VF([
            ["⊖ Cu / Cu²⁺ // Ag⁺ / Ag ⊕", true, "Oui : le cuivre s’oxyde, il est la borne −, donc à gauche. Chaque métal est au bout, ses ions près du pont."],
            ["⊖ Ag / Ag⁺ // Cu²⁺ / Cu ⊕", false, "Tu as suivi la place des béchers. Le schéma suit les bornes : la borne − à gauche.", "Quel métal est la borne − ? C’est lui qui commence la ligne."],
            ["⊖ Cu²⁺ / Cu // Ag / Ag⁺ ⊕", false, "Les bornes sont bien placées, mais métal et ions sont échangés : le pont relie deux solutions, pas deux métaux.", "Que touche le pont salin : les lames, ou les solutions ?"],
          ]),
        },
      },

      /* ===== 5. Les équations ===== */
      {
        cle: "demi-eq", beat: 5, scene: "circuit",
        set: MONTE({ sg: 1, el: 1, tit: "La pile zinc-cuivre", sub: "ce qui se passe à chaque borne" }), sujet: "l’équation de la réaction à une électrode",
        text: ["Retour à la pile zinc-cuivre. À chaque électrode, on écrit une équation avec ses électrons. À gauche, ce qui disparaît ; à droite, ce qui se forme."],
        pari: {
          label: "À la borne −, on écrit…",
          apres: { html: "<p>À la borne + : Cu²⁺ + 2 e⁻ ⇄ Cu. Le programme demande une double flèche ⇄ aux électrodes, et une seule flèche → pour le bilan de la pile qui débite.</p>" },
          ...VF([
            ["Zn ⇄ Zn²⁺ + 2 e⁻", true, "Oui : à la borne −, le zinc cède des électrons, écrits à droite."],
            ["Zn²⁺ + 2 e⁻ ⇄ Zn", false, "Écrite ainsi, l’équation fait capter des électrons à l’ion Zn²⁺. À la borne −, des électrons partent.", "Les électrons quittent la borne −. De quel côté de la flèche les écrit-on ?"],
            ["Cu²⁺ + 2 e⁻ ⇄ Cu", false, "Cette équation est juste, mais c’est celle de la borne + : l’ion Cu²⁺ y capte des électrons.", "Quel métal est la borne − ?"],
          ]),
        },
      },
      {
        cle: "bilan-electrons", beat: 5, scene: "bac", set: BC("agcu"), sujet: "le bilan : autant d’électrons cédés que captés",
        text: ["Pile cuivre-argent. Le cuivre cède 2 électrons, l’ion Ag⁺ en capte un seul. Aucun électron ne se perd en route."],
        pari: {
          label: "Le bilan s’écrit…", reveal: [{ p: { n: 2 }, d: 1200 }],
          apres: { html: "<p>Pour vérifier, compte les charges : +2 à gauche, +2 à droite.</p>" },
          ...VF([
            ["Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag", true, "Oui : deux ions Ag⁺ captent les 2 électrons cédés par un atome de cuivre."],
            ["Cu + Ag⁺ → Cu²⁺ + Ag", false, "Les atomes sont équilibrés, pas les charges : +1 à gauche, +2 à droite. Il manque un ion Ag⁺.", "Compte les charges à gauche, puis à droite. Sont-elles égales ?"],
            ["2 Cu + Ag⁺ → 2 Cu²⁺ + Ag", false, "Le 2 est du mauvais côté : deux atomes de cuivre cèdent 4 électrons, un ion Ag⁺ n’en capte qu’un.", "Combien d’ions Ag⁺ faut-il pour capter 2 électrons ?"],
          ]),
        },
      },
      {
        cle: "lire-schema", beat: 5, scene: "bac", set: BC("fecu"), sujet: "lire un schéma conventionnel",
        text: ["Dans l’autre sens : on te donne le schéma, et tu retrouves ce qui se passe."],
        pari: {
          label: "Quand la pile débite, la lame qui maigrit est…", reveal: [{ p: { n: 2 }, d: 1200 }],
          ...VF([
            ["celle de fer", true, "Oui : le fer est à gauche, borne −. Il s’oxyde : ses atomes passent en solution."],
            ["celle de cuivre", false, "Le cuivre est à droite, borne +. Des ions Cu²⁺ y deviennent des atomes : la lame s’épaissit.", "À quelle borne a lieu l’oxydation ? Où ce métal est-il écrit ?"],
            ["l’une comme l’autre", false, "Une lame perd des atomes, l’autre en gagne : les électrons cédés d’un côté sont captés de l’autre.", "Les atomes déposés sur une lame, d’où viennent-ils : des ions, ou du métal ?"],
          ]),
        },
      },
      {
        cle: "rappel", beat: 5, scene: "circuit",
        set: MONTE({ g: "Cu", d: "Ni", neg: "d", tit: "La pile nickel-cuivre", sub: "une seule information" }), sujet: "de la masse perdue à la polarité",
        text: ["Mi-parcours : un rappel.", "Une pile nickel-cuivre débite. On pèse les lames : celle de nickel a perdu de la masse."],
        verifie: {
          label: "La borne + est…", reveal: [{ p: { us: 1 }, d: 1200 }, { p: { el: 1 }, d: 300 }, { p: { u: 1, sg: 1 }, d: 2000 }],
          apres: { html: "<p>La chaîne : masse perdue, donc oxydation, donc anode, donc borne −. L’autre lame est la borne +.</p>" },
          ...VF([
            ["la lame de cuivre", true, "Oui : le nickel perd des atomes, il s’oxyde, il est la borne −. Le cuivre est donc la borne +."],
            ["la lame de nickel", false, "Perdre de la masse, c’est s’oxyder, donc céder des électrons : le nickel est la borne −.", "Quand une lame perd des atomes, que deviennent-ils ? Cèdent-ils ou captent-ils des électrons ?"],
            ["impossible à dire sans <i>K</i>", false, "Une observation suffit : la masse perdue montre déjà le sens de la réaction. K sert à le prévoir.", "K sert à prévoir le sens. Ici, as-tu besoin de le prévoir, ou l’as-tu observé ?"],
          ]),
        },
      },

      /* ===== 6. Compter les électrons ===== */
      {
        cle: "charge", beat: 6, scene: "bac", set: BC("compte"), ctl: "calc", etats: [{ p: { n: 2 } }], needLabel: "Calcule d’abord", sujet: "Q = I·Δt = n(e⁻)·F",
        text: [`Sans son signe, la charge d’une mole d’électrons est F = ${Fh} C·mol⁻¹, le [[faraday]]. Compter le courant, c’est donc compter les électrons.`, `La pile débite ${iMa} mA pendant 1 h. Calcule n(e⁻), la quantité d’électrons passés dans le fil.`],
        tex: [[tx`Q=I\,\Delta t=n(e^-)\,F`, "Q = I·Δt = n(e⁻)·F"]],
      },
      {
        cle: "matiere", beat: 6, scene: "bac", set: BC("matiere"), sujet: "des électrons aux moles de métal",
        text: [`La pile a débité ${neH} mol d’électrons. Regarde l’équation à la borne −.`],
        pari: {
          label: "La quantité de zinc consommée vaut…", reveal: [{ p: { n: 1 }, d: 700 }],
          ...VF([
            ["n(e⁻) / 2", true, `Oui : chaque atome de zinc cède 2 électrons. Il faut donc deux fois moins d’atomes : ${nZnH} mol.`],
            ["n(e⁻)", false, "Ce serait juste si chaque atome cédait un seul électron. L’équation dit 2 e⁻.", "Combien d’électrons cède un atome de zinc ?"],
            ["2 × n(e⁻)", false, "Le 2 est du mauvais côté : il y a plus d’électrons que d’atomes, pas l’inverse.", "Un atome donne 2 électrons. Y a-t-il plus d’électrons, ou plus d’atomes ?"],
          ]),
        },
      },
      {
        cle: "masse", beat: 6, scene: "circuit", ctl: "calc", etats: [{ p: { us: 0.1, cl: 1 } }], needLabel: "Calcule d’abord",
        set: MONTE({ sg: 1, io: 1, cg: `−${dmZ} mg`, cd: `+${dmC} mg`, tit: "Peser les lames", sub: "après 1 h de fonctionnement" }), sujet: "la variation de masse d’une lame, avec son signe",
        text: [`En une heure, ${nZnH} mol de zinc ont été consommées. M(Zn) = ${mZn} g·mol⁻¹.`, "Calcule la variation de masse de la lame de zinc : Δm = m(fin) − m(début). Donne-la en milligrammes, avec son signe."],
      },
      {
        cle: "avancement", beat: 6, scene: "bac", set: BC("cr"), sujet: "relier la charge débitée à l’avancement",
        text: ["Dans une pile chrome-cuivre, le bilan met en jeu 2 atomes de chrome et 3 ions Cu²⁺. Chaque atome de chrome cède 3 électrons."],
        pari: {
          label: "Pour un avancement x, la pile a débité…", reveal: [{ p: { n: 3 }, d: 1500 }],
          apres: { html: "<p>Même compte avec le cuivre : 3 ions captent 2 électrons chacun, soit 6 aussi.</p>" },
          ...VF([
            ["Q = 6·x·F", true, "Oui : 2 atomes de chrome cèdent 3 électrons chacun, soit 6 électrons par avancement."],
            ["Q = 3·x·F", false, "3, c’est ce que cède un seul atome de chrome. Le bilan en compte 2.", "Combien d’atomes de chrome réagissent dans le bilan ? Et combien d’électrons chacun ?"],
            ["Q = 2·x·F", false, "2 est le nombre d’atomes de chrome, pas le nombre d’électrons.", "Combien d’électrons cède chaque atome de chrome ? Et il y en a combien ?"],
          ]),
        },
      },

      /* ===== 7. La pile s’use ===== */
      {
        cle: "usee-pari", beat: 7, scene: "echelle",
        set: AX({ ax: "cu", kv: 0, tit: "Pendant que la pile débite", sub: "d’une graduation à l’autre : × 10^{8}" }),
        text: ["La pile zinc-cuivre débite. Sur l’axe, le point marque Q_r = [Zn²⁺] / [Cu²⁺] au départ."],
        pari: {
          label: "Pendant ce temps, Q_r…", reveal: [{ p: { kv: 1 }, d: 500 }, { p: { x: 1 }, d: 2800 }, { p: { us: 1 }, d: 500 }],
          apres: { html: "<p>Tant que Q_r &lt; K, la pile débite : elle est hors équilibre. Quand Q_r = K, elle est [[usee|usée]] : <i>I</i> = 0 et <i>E</i> = 0.</p>" },
          ...BET([
            ["diminue.", "Regarde le point. Zn²⁺ apparaît et Cu²⁺ disparaît : le haut de la fraction grandit, le bas diminue."],
            ["reste constant.", "Regarde le point. La réaction avance dans la pile : les concentrations changent."],
            ["augmente.", "Regarde le point. Zn²⁺ apparaît, en haut ; Cu²⁺ disparaît, en bas.", 1],
          ]),
        },
      },
      {
        cle: "limitant-pari", beat: 7, scene: "circuit",
        set: MONTE({ sg: 1, vl: 1, lec: `${iMa} mA`, cl: 1, cg: `lame : ${lameG} g`, cd: `${vMl} mL à ${cM} mol·L^{−1}`, tit: "Jusqu’à quand ?", sub: "la pile débite" }),
        text: [`La lame de zinc pèse ${lameG} g, soit ${nLame} mol. Côté cuivre, il y a ${vMl} mL de solution d’ions Cu²⁺ à ${cM} mol·L⁻¹.`],
        pari: {
          label: "S’épuise d’abord…", reveal: [{ p: { us: 0.5, ep: 1 }, d: 2400 }, { p: { lec: "0 mA", cg: "il reste du zinc", cd: "presque plus d’ions Cu^{2+}", sub: "la pile ne débite plus" }, d: 1 }],
          apres: { html: `<p>n(Cu²⁺) = ${nCu} mol : quatre fois moins que de zinc. Avec K = ${kCu}, la réaction va presque jusqu’au bout : les ions Cu²⁺ sont pratiquement épuisés.</p>` },
          ...BET([
            ["la lame de zinc.", "Il reste du zinc quand le courant s’arrête : ce n’est pas lui qui s’épuise. Compare les moles."],
            ["les ions Cu²⁺ de la solution.", "Regarde la figure : la solution se vide de ses ions Cu²⁺, et il reste du zinc.", 1],
            ["les deux en même temps.", "Il faudrait autant de moles de zinc que d’ions Cu²⁺. Compare-les, puis regarde la figure."],
          ]),
        },
      },
      {
        cle: "duree-max", beat: 7, scene: "bac", set: BC("duree"), ctl: "calc", etats: [{ p: { n: 2 } }], needLabel: "Calcule d’abord", sujet: "la durée maximale de fonctionnement",
        text: ["La pile s’arrête quand son [[limitant|réactif limitant]] est épuisé. La charge débitée est alors maximale : Q_max = I·Δt_max.", "Calcule Δt_max, en heures. On suppose I constante."],
      },

      /* ===== 8. Au bac ===== */
      {
        cle: "bac24-geste", beat: 8, scene: "bac", set: BC("s2024"), sujet: "trouver la borne + avec un ampèremètre (sujet 2024)",
        text: ["Bac PC 2024, rattrapage : une pile fer-zinc."],
        html: () => cite("L’ampèremètre est branché de façon que sa borne COM (pôle négatif) soit reliée à l’électrode de zinc. A un instant de date t₀ = 0 on ferme le circuit et l’ampèremètre affiche la valeur constante positive I = 500 mA de l’intensité du courant électrique durant Δt = t₁ − t₀ = 10 min.")
          + copie(`(${pt(B24.bar[0])}) « 1- Indiquer, en justifiant, l’électrode positive de la pile. »`),
        pari: {
          label: "Ton premier geste ?", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: {
            html: `<p class="small">Une copie possible, questions 1 et 2 (${pt(B24.bar[0])} et ${pt(B24.bar[1])}) :</p>`
              + `<div class="pi-copie"><p><b>1-</b> L’affichage est positif : le courant sort par la borne COM, reliée au zinc. Il va donc du fer au zinc dans le fil. L’électrode positive est le fer.</p>`
              + `<p><b>2-</b> Borne − (zinc) : <span class="nw">Zn ⇄ Zn²⁺ + 2 e⁻.</span> Borne + (fer) : <span class="nw">Fe²⁺ + 2 e⁻ ⇄ Fe.</span> Bilan : <span class="nw">Zn + Fe²⁺ → Zn²⁺ + Fe.</span></p></div>`,
          },
          ...VF([
            ["lire la borne COM et le signe", true, "Oui : l’énoncé donne une mesure. Elle suffit pour le sens du courant, donc pour la borne +."],
            ["comparer Q_r,i à K", false, "Le sujet ne donne pas K : Q_r,i seul ne dit pas le sens. Il donne une mesure, et c’est elle qui le montre.", "Cherche K dans l’énoncé. Quelle information te donne-t-il à la place ?"],
            ["écrire l’équation bilan", false, "Le bilan vient après : pour l’écrire dans le bon sens, il faut déjà savoir quel métal s’oxyde.", "Pour écrire le bilan, il faut savoir quel métal s’oxyde. Qu’est-ce qui te le dira ?"],
          ]),
        },
      },
      {
        cle: "bac24-ligne", beat: 8, scene: "bac", set: BC("s2024", 1), sujet: "démontrer l’expression de Δm (sujet 2024)",
        text: ["La question 3 donne la relation à démontrer. D’où vient son facteur 2 ?"],
        html: () => copie(`(${pt(B24.bar[2])}) « 3- La pile fonctionne pendant la durée Δt = 10 min. Montrer que la variation de la masse de la plaque de fer a pour expression <span class="nw">Δm = I.Δt.M(Fe)/(2.F).</span> Calculer sa valeur. »`),
        pari: {
          label: "Le 2 vient de ce que…",
          apres: {
            tex: [
              [tx`n(e^-)=\dfrac{I\,\Delta t}{F}`, "n(e⁻) = I·Δt / F"],
              [tx`n(\mathrm{Fe})=\dfrac{n(e^-)}{2}=\dfrac{I\,\Delta t}{2F}`, "n(Fe) = n(e⁻) / 2 = I·Δt / (2F)"],
              [tx`\Delta m=n(\mathrm{Fe})\,M(\mathrm{Fe})=\dfrac{I\,\Delta t\,M(\mathrm{Fe})}{2F}`, "Δm = n(Fe)·M(Fe) = I·Δt·M(Fe) / (2F)"],
            ],
            html: "<p>Trois lignes : les électrons, les moles, la masse.</p>",
          },
          ...VF([
            ["chaque ion Fe²⁺ capte 2 électrons", true, "Oui : Fe²⁺ + 2 e⁻ ⇄ Fe. Il se dépose deux fois moins d’atomes qu’il ne passe d’électrons."],
            ["la pile contient 2 électrodes", false, "Toute pile a deux électrodes. Avec des ions Ag⁺, pourtant, ce facteur vaudrait 1.", "Avec des ions Ag⁺, la pile aurait aussi deux électrodes. Le facteur serait-il encore 2 ?"],
            ["le bilan contient 2 métaux", false, "Le nombre de métaux n’intervient pas. Ce qui compte, c’est le nombre d’électrons par ion.", "Relis l’équation à la borne + : quel nombre y accompagne les électrons ?"],
          ]),
        },
      },
      {
        cle: "bac24-num", beat: 8, scene: "bac", set: BC("s2024", 1), ctl: "calc", etats: [{ p: { n: 2 } }], needLabel: "Calcule d’abord", sujet: "calculer une variation de masse (sujet 2024)",
        text: ["« Calculer sa valeur. » Les données sont sur la figure ; à toi les unités. Pense au signe."],
        tex: [[tx`\Delta m=\dfrac{I\,\Delta t\,M(\mathrm{Fe})}{2F}`, "Δm = I·Δt·M(Fe) / (2F)"]],
      },
      {
        cle: "bac21-bilan", beat: 8, scene: "bac", set: BC("s2021"), sujet: "écrire un bilan depuis le schéma conventionnel (sujet 2021)",
        text: [`À toi. Bac PC 2021, rattrapage : une pile nickel-argent. Chaque question vaut ${pt(B21.bar)}.`],
        html: () => copie("« 2) Ecrire l’équation bilan de la réaction lors du fonctionnement de la pile. »"),
        pari: {
          label: "Tu écris…", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { get html() { return "<p class=\"small\">La question 1 demandait l’électrode de l’oxydation. Une copie possible :</p>" + copie("« 1) Préciser parmi les deux électrodes de nickel et d’argent, celle au niveau de laquelle se produit la réaction d’oxydation. Justifier votre réponse. »", "<b>1)</b> Dans le schéma, le nickel est à la borne −. L’oxydation a lieu à la borne −, donc sur l’électrode de nickel."); } },
          ...VF([
            ["Ni + 2 Ag⁺ → Ni²⁺ + 2 Ag", true, "Oui : le nickel cède 2 électrons, et il faut deux ions Ag⁺ pour les capter."],
            ["Ni²⁺ + 2 Ag → Ni + 2 Ag⁺", false, "Ce bilan est écrit à l’envers : il ferait maigrir l’argent, alors que le nickel est la borne −.", "Quel métal s’oxyde ? Il doit être consommé, donc écrit avant la flèche."],
            ["Ni + Ag⁺ → Ni²⁺ + Ag", false, "Les charges ne sont pas équilibrées : +1 à gauche, +2 à droite. Il faut deux ions Ag⁺.", "Compte les charges à gauche, puis à droite."],
          ]),
        },
      },
      {
        cle: "bac21-duree", beat: 8, scene: "bac", set: BC("s2021", 1), ctl: "calc", etats: [{ p: { n: 2 } }], needLabel: "Calcule d’abord", sujet: "la durée pour épuiser une électrode (sujet 2021)",
        text: ["Ici, c’est la lame qui s’épuise : l’énoncé le dit."],
        html: () => cite("3) Déterminer, en heures, la durée nécessaire pour que la partie immergée de l’électrode de nickel disparaisse totalement."),
      },
      {
        cle: "bac21-conc", beat: 8, scene: "bac", set: BC("s2021", 2), ctl: "calc", etats: [{ p: { n: 3 } }], needLabel: "Calcule d’abord", sujet: "une concentration en fin de réaction (sujet 2021)",
        text: [`Le nickel immergé, ${sciH(B21.n, 1)} mol, est passé en solution. Dernière question du sujet sur cette pile. Donne deux ou trois chiffres.`],
        html: () => cite("4) Calculer, à la fin de la réaction, la concentration effective des ions Ni²⁺."),
      },
      {
        cle: "bac17-charge", beat: 8, scene: "bac", set: BC("s2017"), ctl: "calc", etats: [{ p: { n: 1 } }], needLabel: "Calcule d’abord", sujet: "la charge débitée depuis deux concentrations (sujet 2017)",
        text: ["Bac PC 2017, session normale : la pile aluminium-cuivre. Tu as étudié son sens d’évolution dans la leçon précédente."],
        html: () => copie(`(${pt(B17.bar)}) « 4-Trouver la quantité d’électricité q, débitée lorsque la concentration des ions cuivriques devient <span class="nw">[Cu²⁺(aq)] = 1,6.10<sup>−1</sup> mol.L⁻¹.</span> »`),
      },
      {
        cle: "bac-redige", beat: 8, scene: "bac", set: BC("s2012"), sujet: "rédiger l’expression et la valeur de Δt_max (sujet 2012)",
        text: ["Une dernière, sans aide : Bac PC 2012, session normale. ℱ est le faraday."],
        html: () => copie(`(${pt(B12.bar)}) « 3- Au cours du fonctionnement de la pile, le circuit est traversé par un courant d’intensité constante I = 75 mA. Trouver l’expression de la durée maximale de fonctionnement de la pile Δt_max, en fonction de : <span class="nw">[Cu²⁺(aq)]<sub>i</sub>,</span> <i>V</i>, ℱ et I, puis calculer Δt_max. »`),
        etats: [{ p: { n: 2 } }],
        redige: {
          sur: B12.bar, p: { n: 2 }, consigne: "Prends une feuille. Écris l’expression d’abord, puis la valeur, comme au bac. Ensuite, on compare.",
          indices: ["Le sujet te demande une expression avec [Cu²⁺]_i : quel réactif s’épuise donc le premier ? Combien de moles en a-t-on au départ ?", "Écris la charge débitée de deux façons : avec I et la durée, puis avec la quantité d’électrons."],
          lignes: [
            { t: "J’ai écrit que la pile s’arrête quand les ions Cu²⁺ sont épuisés, et que leur quantité de départ est [Cu²⁺]_i·<i>V</i>.", p: 0.25 },
            { t: "J’ai écrit <span class=\"nw\">Cu²⁺ + 2 e⁻ ⇄ Cu,</span> donc <span class=\"nw\">n(e⁻) = 2·[Cu²⁺]_i·<i>V</i>.</span>", p: 0.25 },
            { t: "J’ai trouvé l’expression <span class=\"nw\">Δt_max = 2·[Cu²⁺]_i·<i>V</i>·ℱ / I.</span>", p: 0.25 },
            { t: `J’ai calculé <span class="nw">Δt_max ≈ ${sciH(B12.dt)} s,</span> avec l’unité.`, p: 0.25 },
          ],
          note: `Écrire environ 1 h ${ent(B12.min - 60)} min est juste aussi. Un tableau d’avancement est accepté aussi. Le sujet compte 1 point ; le partage ligne par ligne est le nôtre.`,
        },
      },

      /* ===== 9. Retour ===== */
      {
        cle: "retour", beat: 9, scene: "circuit",
        set: CI({ jeu: "retour", tit: "Le bécher et la pile", sub: "du zinc et des ions cuivre, deux fois" }), sujet: "la pile : la même réaction, à distance",
        text: ["À gauche, le bécher de l’énigme. À droite, la pile zinc-cuivre."],
        pari: {
          label: "De l’un à l’autre, ce qui a changé, c’est…", reveal: [{ p: { rv: 1 }, d: 800 }],
          apres: { html: "<p>Dans le bécher, les électrons passent sur place du zinc à l’ion Cu²⁺ : l’énergie part en chaleur. Dans la pile, ils n’ont que le fil : une partie de cette énergie devient électrique.</p>" },
          ...VF([
            ["le chemin des électrons", true, "Oui : ils passaient sur place, ils passent maintenant par le fil. La réaction est la même."],
            ["la réaction chimique", false, "Des deux côtés, Zn cède 2 électrons et Cu²⁺ les capte. Le bilan est le même.", "Écris le bilan dans le bécher, puis dans la pile. Sont-ils différents ?"],
            ["l’énergie de départ", false, "Les réactifs sont les mêmes : ils ont la même énergie à libérer. La pile n’en crée pas.", "Les réactifs sont-ils différents ? La pile peut-elle créer de l’énergie ?"],
          ]),
        },
      },
      {
        cle: "fin", beat: 9, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
        text: ["Fin de la séance."], html: () => profileHTML(),
      },
    ];

    /* ---------- les calculs à faire : la valeur, ce qui s’affiche une fois trouvée, les erreurs reconnues à leur résultat ---------- */
    const f3 = (v) => sciN(v, 1);
    const CALC = {
      charge: {
        nom: "n(e⁻)", unite: "mol", ex: "2,5 × 10^-4", val: HEURE.ne, p: { n: 2 },
        bon: `Q = ${fr(PILE.I, 3)} × ${ent(3600)} = ${QH} C, puis n(e⁻) = Q / F = ${QH} / (${Fh}) ≈ <b>${neH} mol</b>.`,
        pieges: [
          [PILE.I * 60 / F, "Tu as laissé la durée en minutes. Un ampère, c’est un coulomb par <b>seconde</b> : 1 h = 3 600 s."],
          [PILE.I / F, "Tu as laissé la durée en heures. Un ampère, c’est un coulomb par <b>seconde</b> : 1 h = 3 600 s."],
          [HEURE.ne * 1000, `Tu as laissé I en milliampères. ${iMa} mA = ${fr(PILE.I, 3)} A.`],
          [HEURE.Q, "Ça, c’est la charge Q, en coulombs. Il reste à diviser par F pour avoir des moles d’électrons."],
          [HEURE.Q * F, "Tu as multiplié par F. Or Q = n(e⁻)·F, donc n(e⁻) = Q / F."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Deux pas : Q = I·Δt, avec I en ampères et Δt en secondes ; puis n(e⁻) = Q / F.",
      },
      masse: {
        nom: "Δm(Zn)", unite: "mg", ex: "+30 ou −12", val: HEURE.dmZn, rel: 0.025, p: { us: 0.1, cl: 1, sub: "trop peu pour se voir à l’œil nu" },
        bon: `La lame perd ${nZnH} × ${mZn} ≈ ${fr(-HEURE.dmZn / 1000, 3)} g : Δm ≈ <b>−${dmZ} mg</b>. Le signe − dit que la masse finale est plus petite. La lame de cuivre, elle, gagne ${dmC} mg.`,
        pieges: [
          [-HEURE.dmZn, "La valeur est bonne, le signe manque : la lame de zinc s’oxyde, elle perd de la masse. Δm = m(fin) − m(début) est négatif."],
          [2 * HEURE.dmZn, `Tu es reparti de n(e⁻). La quantité de zinc est deux fois plus petite : ${nZnH} mol.`],
          [-2 * HEURE.dmZn, `Tu es reparti de n(e⁻). La quantité de zinc est ${nZnH} mol, et la lame perd de la masse.`],
          [-HEURE.dmCu, `Tu as pris la masse molaire du cuivre. C’est du zinc qui part : M(Zn) = ${mZn} g·mol⁻¹.`],
          [HEURE.dmZn / 1000, "C’est la valeur en grammes. On la demande en milligrammes : multiplie par 1 000."],
          [-HEURE.dmZn / 1000, "C’est la valeur en grammes, sans son signe. On la demande en milligrammes, et la lame perd de la masse."],
        ],
        sinon: `Ce n’est pas la bonne valeur. La masse de zinc consommée est n × M, en grammes ; passe en milligrammes, puis demande-toi si la lame gagne ou perd.`,
      },
      "duree-max": {
        nom: "Δt_max", unite: "h", ex: "12,5", val: USURE.h, p: { n: 2 },
        bon: `Les ions Cu²⁺ sont limitants et captent 2 électrons chacun : Q_max = 2 × ${nCu} × ${Fh} = ${Qmax} C. Δt_max = Q_max / I = ${ent(USURE.dt)} s ≈ <b>${fr(USURE.h, 1)} h</b>. Avec un courant deux fois plus faible, la pile dure deux fois plus longtemps, pour la même charge.`,
        pieges: [
          [USURE.hLame, "Tu as fait le calcul sur la lame de zinc. Les ions Cu²⁺ sont épuisés bien avant elle."],
          [USURE.h / 2, "Tu as compté un électron par ion. Cu²⁺ en capte 2 : Q_max = 2·n(Cu²⁺)·F."],
          [USURE.dt, "C’est la durée en secondes. On la demande en heures : divise par 3 600."],
          [USURE.Q, "C’est la charge maximale, en coulombs. Divise-la par I, puis passe en heures."],
          [USURE.dt / 60, "C’est la durée en minutes. On la demande en heures : divise encore par 60."],
          [USURE.h / 1000, "Tu as laissé I en milliampères."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Trois pas : les moles du réactif limitant ; les moles d’électrons, puis la charge ; la durée, enfin, en heures.",
      },
      "bac24-num": {
        nom: "Δm", unite: "g", ex: "0,015", val: B24.dm, p: { n: 2 },
        bon: `Δm = (${fr(B24.I, 3)} × ${B24.dt} × ${B24.M}) / (2 × ${Fh}) ≈ <b>+${f3(B24.dm)} g</b>, soit ${ent(B24.dm * 1000)} mg. Le fer se dépose : la masse de la plaque augmente.`,
        pieges: [
          [-B24.dm, "La valeur est bonne, pas le signe : le fer est la borne +. Des ions Fe²⁺ s’y déposent, la plaque gagne de la masse."],
          [B24.dm / 60, "Tu as laissé la durée en minutes : 10 min = 600 s."],
          [2 * B24.dm, "Il manque le 2 du dénominateur."],
          [B24.dm / 2, "Tu as divisé deux fois par 2."],
          [B24.dm * 1000, "En grammes, c’est mille fois trop. Vérifie I : 500 mA = 0,500 A. Si tu as donné des milligrammes, convertis."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Mets I en ampères et Δt en secondes, puis suis la relation. N’oublie pas les parenthèses autour de 2F.",
      },
      "bac21-duree": {
        nom: "Δt", unite: "h", ex: "3,5", val: B21.h, p: { n: 2 },
        bon: `n(Ni) = ${fr(B21.m, 3)} / ${fr(B21.M, 1)} = ${f3(B21.n)} mol, et chaque atome cède 2 électrons : Q = 2 × ${f3(B21.n)} × ${ent(B21.F)} = ${ent(B21.Q)} C. Δt = Q / I = ${ent(B21.Q)} / ${fr(B21.I, 3)} ≈ ${ent(B21.dt)} s ≈ <b>${fr(B21.h, 1)} h</b>.`,
        pieges: [
          [B21.h / 2, "Tu as compté un électron par atome. Ni ⇄ Ni²⁺ + 2 e⁻ : il en cède 2."],
          [B21.dt, "C’est la durée en secondes. Le sujet la demande en heures : divise par 3 600."],
          [B21.dt / 60, "C’est la durée en minutes. Le sujet la demande en heures : divise encore par 60."],
          [B21.h / 1000, "Tu as laissé I en milliampères : 60 mA = 0,060 A."],
          [B21.h * 2, "Tu as compté 4 électrons par atome. Le nickel en cède 2 ; ce sont les deux ions Ag⁺ qui les captent."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Les moles de nickel, n = m / M ; les moles d’électrons ; la charge Q ; puis Δt = Q / I.",
      },
      "bac21-conc": {
        nom: "[Ni²⁺]", unite: "mol·L⁻¹", ex: "0,35", rel: 0.02, val: B21.c, p: { n: 3 },
        bon: `[Ni²⁺] = [Ni²⁺]_0 + n(Ni) / <i>V</i> = ${fr(B21.c0, 1)} + ${f3(B21.n)} / ${fr(B21.V, 3)} ≈ <b>${fr(B21.c, 3)} mol·L⁻¹</b>, soit 0,22 mol·L⁻¹. Il y avait déjà des ions Ni²⁺ au départ : on les ajoute.`,
        pieges: [
          [B21.n / B21.V, "C’est la concentration des ions formés. Il y en avait déjà 0,2 mol·L⁻¹ au départ : ajoute-les."],
          [B21.c0 - B21.n / B21.V, "Tu as soustrait. Le nickel s’oxyde : il ajoute des ions Ni²⁺ à la solution."],
          [B21.c0 + B21.n, "Tu as ajouté des moles à une concentration. Divise d’abord n(Ni) par le volume, en litres."],
          [B21.c0 + 2 * B21.n / B21.V, "Un atome de nickel donne un seul ion Ni²⁺. Le 2 compte les électrons, pas les ions."],
          [B21.c0, "C’est la concentration de départ. Le nickel dissous y ajoute des ions."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Combien d’ions Ni²⁺ par litre au départ ? Combien le nickel dissous en ajoute-t-il, dans 600 mL ?",
      },
      "bac17-charge": {
        nom: "<i>q</i>", unite: "C", ex: "250", val: B17.q, p: { n: 1 },
        bon: `Ions Cu²⁺ consommés : (${fr(B17.ci, 2)} − ${fr(B17.cf, 2)}) × ${fr(B17.V, 3)} = ${sciN(B17.n, 3)} mol. Chacun capte 2 électrons : <i>q</i> = 2 × ${sciN(B17.n, 3)} × ${Fh} ≈ <b>${f3(B17.q)} C</b>.`,
        pieges: [
          [1.5 * B17.q, "Tu as compté 3 électrons par ion : c’est l’aluminium qui en cède 3. L’ion Cu²⁺ en capte 2."],
          [B17.q / 2, "Tu as compté un électron par ion. Cu²⁺ en capte 2."],
          [3 * B17.q, "6 électrons, c’est pour les 3 ions Cu²⁺ du bilan. Un seul ion en capte 2."],
          [2 * B17.cf * B17.V * B17.F, "Tu as pris la concentration qui reste. Ce qui a débité, ce sont les ions disparus : de 0,65 à 0,16 mol·L⁻¹."],
          [2 * B17.ci * B17.V * B17.F, "Tu as pris tous les ions du départ. Il en reste 0,16 mol·L⁻¹ : seuls les ions disparus comptent."],
          [B17.q * 1000, "Tu as laissé le volume en millilitres : 65 mL = 0,065 L."],
          [B17.q / B17.V, "Il manque le volume : une concentration n’est pas une quantité de matière."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Combien de moles d’ions Cu²⁺ ont disparu ? Combien d’électrons ont-ils captés ? Puis multiplie par F.",
      },
    };
    S.calc = {};
    STEPS.forEach((st) => { if (st.ctl === "calc") st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); });

    // l’unité que l’élève a pu taper après son nombre
    const UNITE = /\s*(m?mol(?:es?)?\s*[·.\/*]?\s*L\b.*|mmol|mol(?:es?)?|mg|milligrammes?|kg|g|grammes?|min(?:utes?)?|s|secondes?|h|heures?|C|coulombs?)\.?\s*$/i;
    const nomUnite = (u) => { const t = u.trim().toLowerCase(); return /^m?mol.*l/.test(t.replace(/^(m?mol)es?/, "$1")) ? (/^mm/.test(t) ? "mmol/l" : "mol/l") : /^mmol/.test(t) ? "mmol" : /^mol/.test(t) ? "mol" : /^(mg|mil)/.test(t) ? "mg" : /^min/.test(t) ? "min" : t[0]; };

    const GRANDEUR = { h: "temps", min: "temps", s: "temps", mol: "matière", mmol: "matière", "mol/l": "concentration", "mmol/l": "concentration", mg: "masse", g: "masse", k: "masse", c: "charge" };
    // « 5 h 22 min » : une durée en heures et minutes, quand on demande des heures
    const heures = (t) => { const x = t.trim().match(/^(\d+)\s*h(?:eures?)?\s*(\d{1,2})\s*(?:min(?:utes?)?)?\.?$/i); return x && +x[2] < 60 ? +x[1] + x[2] / 60 : null; };

    const CTL = {
      // l’élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode (repris de « radioactivite »)
      calc: {
        html: (st) => {
          const C = CALC[st.cle];
          return `<div class="ctl"><label class="saisie"><span>${P2(C.nom)} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${C.ex}"><span class="unite">${C.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`;
        },
        init(st) {
          const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 });
          const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
          const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, st.base, C.p); sc.render(); ctx.majNav(); };
          if (c.ok) { inp.value = c.val; fb.innerHTML = ctx.html(P2(C.bon)); fini(); }
          inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
          const tester = () => {
            const hm = C.unite === "h" ? heures(inp.value) : null, mU = hm == null ? inp.value.match(UNITE) : null, rel = C.rel || 0.03;
            const v = hm != null ? hm : lireNombre(mU ? inp.value.slice(0, mU.index) : inp.value);
            if (!Number.isFinite(v)) { fb.innerHTML = `Écris un nombre, par exemple ${C.ex}.`; return; }
            // une autre unité que celle demandée : on le dit, sans compter d’essai
            const u = mU && nomUnite(mU[1]), voulue = nomUnite(C.unite);
            if (u && u !== voulue) {
              const p = GRANDEUR[u] !== GRANDEUR[voulue] && C.pieges.find(([x]) => proche(v, x, { rel }));
              fb.innerHTML = ctx.html(P2(p ? p[1] : GRANDEUR[u] !== GRANDEUR[voulue] ? `Une réponse en ${mU[1].trim()} n’est pas la grandeur demandée. On cherche un résultat en ${C.unite}.`
                : proche(v, C.val, { rel }) ? `Le nombre est bon, pas l’unité : ce résultat est en ${C.unite}.` : `Ton résultat est en ${mU[1].trim()}. On le demande en ${C.unite} : convertis-le.`));
              ctx.voir(fb); return;
            }
            if (proche(v, C.val, { rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = `Oui. ${ctx.html(P2(C.bon))}`; fini(); $("#next").focus(); }
            else { c.essais++; ctx.memoriser(); const p = C.pieges.find(([x]) => proche(v, x, { rel })); fb.innerHTML = ctx.html(P2(`<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`)); }
            ctx.voir(fb);
          };
          ok.addEventListener("click", tester);
          inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
          voir.addEventListener("click", () => { c.ok = c.vu = true; ctx.memoriser(); fb.innerHTML = ctx.html(P2(C.bon)); fini(); ctx.voir(fb); $("#next").focus(); });
        },
      },
    };

    // une carte change d’un coup : ses lignes de résultat aussi, sinon celles de la carte neuve se lisent avant la question
    STEPS.forEach((st) => { if (st.scene === "bac") st.d = 1; });

    /* ---------- mise en forme de tous les textes ---------- */
    const pP = (p) => (typeof p === "string" ? P2(p) : { ...p, t: P2(p.t) });
    STEPS.forEach((st) => {
      st.text = st.text.map(pP);
      if (st.redige) { const R = st.redige; R.consigne = P2(R.consigne); R.note = P2(R.note); R.indices = R.indices.map(P2); R.lignes.forEach((l) => { l.t = P2(l.t); }); }
      const Q = st.pari || st.verifie;
      if (!Q) return;
      if (Q.label) Q.label = `<span>${P2(Q.label)}</span>`;
      if (Q.apres) {
        const d = Object.getOwnPropertyDescriptor(Q.apres, "html");
        if (d && d.get) Object.defineProperty(Q.apres, "html", { get: () => P2(d.get()), enumerable: true, configurable: true });
        else if (d) Q.apres.html = P2(Q.apres.html);
      }
    });

    /* ---------- fiches de mots ---------- */
    const mots = {
      demipile: { t: "demi-pile", d: "Un métal plongé dans une solution de ses propres ions, par exemple Zn et Zn²⁺. Deux demi-piles reliées par un fil et par un pont salin forment une pile. La lame de métal s’appelle une électrode." },
      daniell: { t: "pile Daniell", d: "La pile zinc-cuivre, construite par le chimiste John Daniell en 1836. Sa f.é.m. est d’environ 1,1 V." },
      pont: { t: "pont salin", d: "Un tube, ou une bande de papier, imbibé d’une solution qui contient des ions. Il ferme le circuit entre les deux solutions sans les mélanger, et les garde neutres." },
      anode: { t: "anode", d: "L’électrode où a lieu une oxydation : une espèce y cède des électrons." },
      cathode: { t: "cathode", d: "L’électrode où a lieu une réduction : une espèce y capte des électrons." },
      fem: { t: "force électromotrice (f.é.m.)", d: "La tension entre la borne + et la borne − d’une pile qui ne débite pas. Notée <i>E</i>, en volts, elle se mesure avec un voltmètre." },
      faraday: { t: "faraday", d: `La charge électrique d’une mole d’électrons, sans son signe : F = ${Fh} C·mol⁻¹. Les sujets l’écrivent F, 1F ou ℱ.` },
      usee: { t: "pile usée", d: "Une pile dont le système a atteint l’équilibre : Q_r = K. Elle ne débite plus." },
      limitant: { t: "réactif limitant", d: "Le réactif épuisé le premier. On le trouve en comparant les quantités de matière, chacune divisée par son coefficient dans le bilan." },
    };
    Object.values(mots).forEach((m) => { m.d = P2(m.d); });

    /* ---------- fin de séance ---------- */
    const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return j == null ? null : !!st.pari.opts[j].juste; };
    function profileHTML() {
      const { phrase } = ctx.bilan();
      const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
      const Q = [
        [ctx.juste("pole"), "trouver la borne +", "les exercices 1 et 3"],
        [ctx.juste("conventionnel"), "écrire le schéma conventionnel", "l’exercice 2"],
        [ctx.juste("bilan-electrons"), "équilibrer les électrons du bilan", "l’exercice 4"],
        [seul("charge"), "ampères et secondes avant Q = I·Δt", "l’exercice 5"],
        [seul("bac24-num"), "la masse, avec son signe", "l’exercice 5"],
        [seul("duree-max"), "le réactif qui s’épuise le premier", "l’exercice 6"],
        [seul("bac21-conc"), "les ions déjà présents au départ", "l’exercice 7"],
      ];
      const rows = Q.map(([ok, t, exo]) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}${ok === false ? ` : refais ${exo}` : ""}</li>`).join("");
      const bets = [];
      const b1 = bet("fil-pari"); if (b1 != null) bets.push(b1 ? "tu avais vu qu’un fil seul ne suffit pas" : "tu pensais qu’un fil seul suffisait");
      const b2 = bet("courant-pari"); if (b2 != null) bets.push(b2 ? "tu savais que I va à l’inverse des électrons" : "tu faisais aller I comme les électrons");
      const b3 = bet("renverser-pari"); if (b3 != null) bets.push(b3 ? "tu avais prévu que le cuivre changerait de signe" : "tu pensais que le cuivre garderait son signe");
      const b4 = bet("limitant-pari"); if (b4 != null) bets.push(b4 ? "tu avais compté les moles avant de choisir le réactif épuisé" : "tu n’avais pas vu que les ions Cu²⁺ s’épuisent les premiers");
      const cle = Object.keys(CALC), seuls = cle.filter((k) => S.calc[k] && S.calc[k].ok && !S.calc[k].vu).length;
      return `<p class="res">${P2(phrase)}</p><p class="res">Calculs trouvés sans ouvrir la solution : <b>${seuls} sur ${cle.length}</b>.</p><a class="lien-exos" href="/pilote/piles/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><div class="pari-k">Les pièges, un par un</div><ul class="prof">${P2(rows)}</ul>${bets.length ? `<p class="small">Tes paris : ${P2(bets.join(" ; "))}.</p>` : ""}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Du critère au sens du courant.</li><li>Le schéma conventionnel.</li><li>Une seule information, toute la pile.</li><li>Les deux équations et le bilan.</li><li>La masse d’une lame.</li><li>La durée maximale de fonctionnement.</li><li>Concentration et charge débitée.</li><li>Les idées fausses, une à une.</li></ol></div></details>`;
    }

    const surSaut = (e) => {
      const b = e.target.closest && e.target.closest("[data-aller]");
      if (!b || !root.contains(b)) return;
      const i = STEPS.findIndex((s) => s.cle === b.dataset.aller);
      if (i >= 0) { e.preventDefault(); ctx.aller(i); }
    };
    root.addEventListener("click", surSaut);

    return {
      BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
      etat: () => ({ calc: S.calc }),
      retablir(o) { S.calc = (o && o.calc) || {}; },
      reset() { S.calc = {}; },
      plain: (s) => s.replace(/⇄/g, " double flèche ").replace(/→/g, " donne ").replace(/⊖/g, "borne moins ").replace(/⊕/g, " borne plus").replace(/e⁻/g, "électrons"),
      demonter() { root.removeEventListener("click", surSaut); },
    };
  });
}
