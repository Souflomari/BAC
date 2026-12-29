/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Évolution spontanée d’un système chimique » (`evolution-spontanee`, V3).
 * Plan : docs/refonte/specs/evolution-spontanee.md (fiche C7). Troisième leçon pilote de chimie, suite directe
 * d’« État d’équilibre, acides et bases » (où Q_r et K ont été construits).
 *
 * Dix parties, 33 étapes (l’étape « Berthollet » du plan est sortie : son texte de 1803 n’est pas lu, décision
 * du 2026-12-06) : l’énigme (un mélange qui avance « à l’envers » de son écriture), ce qu’il faut savoir, le
 * quotient de départ, un second mélange, ce qui décide (le critère, le curseur, l’ajout), le retour à l’énigme,
 * préparer un mélange (n = C·V), avec des métaux, deux sujets du bac, le bilan.
 *
 * Aucun nombre affiché n’est écrit à la main ici : tout provient de `evolution-spontanee-outils.js`.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./evolution-spontanee-autrement";
import {
  fr, ent, sciH, sciF, TN, TS, outilsEs, VERIF_DEFAUTS,
  PKA, K, K_SUJET, MEL, CRANS, melCran, ENIGME, ROUTE, SECOND, CRITERE, AJOUT, RAPPEL, TRANSFERT, DOUBLE,
  VOLUMES, REDOX, B12, B17, B11, Q3, BAC12, BAC17, BAC11, BAC13, V_ML, qrDe, etatDe, qAff, nAff, redoxEtat,
  sujetH, sujetF, sujetT, sujetU,
} from "./evolution-spontanee-outils";
import { scenesA } from "./evolution-spontanee-scenes-a";
import { scenesB } from "./evolution-spontanee-scenes-b";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { clamp, scenes, S } = ctx;
    const $ = ctx.$;
    const tx = String.raw;
    const O = outilsEs(ctx);
    if (VERIF_DEFAUTS.length) throw new Error("contrôles evolution-spontanee invalides : " + VERIF_DEFAUTS.join(" ; "));

    /* ---------- Nombres formatés depuis les outils ---------- */
    const kS = qAff(K), qiE = qAff(ENIGME.qi), pkE = fr(PKA.ethan, 1), pkB = fr(PKA.benzo, 1);
    const kExp = `10<sup>${ent(Math.log10(REDOX.K))}</sup>`, kExpF = `10^{${ent(Math.log10(REDOX.K))}}`;
    const n1 = (v) => nAff(v);
    const finE = ENIGME.fin, finS = SECOND.fin, finA = AJOUT.fin, finT = TRANSFERT.fin;
    const vMl = ent(V_ML);
    const kNh = sciH(CRITERE.K, 1).replace(" × ", "&nbsp;×&nbsp;"), qiCrit = ent(CRITERE.qi);
    const kPk = `10<sup>${fr(PKA.benzo, 1)} − ${fr(PKA.ethan, 1)}</sup>`;
    const kLog = fr(Math.log10(1 / K), 1);
    const qRoute = qAff(ROUTE.q), qRouteFx = qAff(ROUTE.fauxSansCarre), yRoute = fr(ROUTE.y, 2);
    const cAr = sciH(ROUTE.cA, 1), cBr = sciH(ROUTE.cB, 1);
    const qS = qAff(SECOND.qi), qA = qAff(AJOUT.qi), qP = qAff(RAPPEL.qi), qT = qAff(TRANSFERT.qi);
    const nPourK = fr(AJOUT.nPourK, 1);
    const qVol = fr(VOLUMES.q, 3), vTot = ent(VOLUMES.vt), qVolFx = fr(VOLUMES.fauxC, 1), qVolInv = ent(VOLUMES.fauxInv);
    const [vA, vB, vC, vD] = VOLUMES.v.map((v) => fr(v, v >= 10 ? 0 : 1));
    const [nA, nB, nC, nD] = VOLUMES.n.map((v) => nAff(v));
    const cF = sciH(VOLUMES.C, 1);
    const cZn = sciH(REDOX.cZn, 1), cNi = sciH(REDOX.cNi, 1), zEq = sciH(REDOX.zEq, 1);
    const niEq = sciH(REDOX.niEq, 1), niFx1 = sciH(REDOX.fauxInvK, 1), niFx2 = sciH(REDOX.fauxMoitie, 1);
    const b12 = fr(BAC12.bareme, 1), b17a = fr(BAC17.bareme[0], 1), b17b = fr(BAC17.bareme[1], 1), b11 = fr(BAC11.bareme, 1);
    const k12 = sujetH(BAC12.K), k17 = sujetH(BAC17.K), k12T = sujetT(BAC12.K);
    const q17 = fr(B17.qi, 1), q17Fx1 = fr(B17.fauxSansExp, 1), q17Fx2 = fr(B17.fauxUnSeul, 2);
    const cCu17 = sujetH(BAC17.cCu, "."), cCu17F = sujetF(BAC17.cCu, ".");
    const c17 = fr(BAC17.cCu, 2), c17T = c17.replace(",", "{,}");   // 0,65 : la valeur de l’outil, jamais écrite à la main
    const q3K = qAff(Q3.K), q3Q = qAff(Q3.qi);
    const sc2 = (x) => sciH(x, 1).replace(" × ", "&nbsp;×&nbsp;");   // écriture scientifique à deux chiffres significatifs, pour les trois options

    /* ---------- Cartouches de bilan pour la scène `quiz` ---------- */
    const QUIZ = [
      {
        titre: "Une copie imaginée", tag: "sujet 2011 R (filière PC)",
        big: "Zn_{(S)} + Ni^{2+}_{(aq)} ⇌ Zn^{2+}_{(aq)} + Ni_{(S)}",
        sub: `copie : *Q*_{r,i} = ${ent(B11.qi)} < *K* = ${kExpF}, le système recule : sens inverse`,
        r1: `*Q*_{r,i} < *K* : *Q*_{r} monte vers *K*`,
        r2: "le système évolue dans le sens direct (1)",
      },
      {
        titre: "Une copie imaginée", tag: "sujet 2017 N (filière PC)",
        big: "3 Cu^{2+}_{(aq)} + 2 Al_{(s)} ⇄ 3 Cu_{(s)} + 2 Al^{3+}_{(aq)}",
        sub: `copie : *Q*_{r,i} = [Al^{3+}]_{i} / [Cu^{2+}]_{i} = ${sujetF(BAC17.cAl, ".")} / ${cCu17F} = ${ent(B17.fauxSansExp)}`,
        r1: `*Q*_{r,i} = [Al^{3+}]_{i}^{2} / [Cu^{2+}]_{i}^{3} ≈ ${q17}`,
        r2: "les coefficients passent en exposants",
      },
      {
        titre: "Une copie imaginée", tag: "la réaction de la leçon",
        big: "CH_{3}COOH + C_{6}H_{5}COO^{−} ⇄ CH_{3}COO^{−} + C_{6}H_{5}COOH",
        sub: `copie : *K* = ${q3K} et *Q*_{r,i} = ${q3Q} : *Q*_{r,i} < 1, donc sens direct`,
        r1: `${q3Q} > ${q3K} : *Q*_{r,i} est au-dessus de *K*`,
        r2: "le système évolue dans le sens inverse (2)",
      },
    ];
    scenesA(ctx, O);
    scenesB(ctx, O, QUIZ);

    /* ---------- Mise en forme typographique du panneau (sans lookbehind) ---------- */
    const IX = {
      "Q_r,éq": "<i>Q</i><sub>r,éq</sub>", "Q_r,i": "<i>Q</i><sub>r,i</sub>", "Q_r": "<i>Q</i><sub>r</sub>",
      "pK_A1": "p<i>K</i><sub>A1</sub>", "pK_A2": "p<i>K</i><sub>A2</sub>", "pK_A": "p<i>K</i><sub>A</sub>",
      "K_A1": "<i>K</i><sub>A1</sub>", "K_A2": "<i>K</i><sub>A2</sub>", "K_A": "<i>K</i><sub>A</sub>",
      "K": "<i>K</i>", "C": "<i>C</i>", "V": "<i>V</i>", "n": "<i>n</i>",
    };
    const IXRE = /\[[^\[\]]+\]_éq|\[[^\[\]]+\]_i|pK_A1|pK_A2|pK_A|K_A1|K_A2|K_A|Q_r,éq|Q_r,i|Q_r|(^|[^\p{L}\p{N}_°])(K|C|V|n)(?![\p{L}\p{N}_’'])/gu;
    const ixSub = (m, pre, lettre) => (lettre ? pre + IX[lettre] : IX[m] || (/_éq$/.test(m) ? m.slice(0, -3) + "<sub>éq</sub>" : /_i$/.test(m) ? m.slice(0, -2) + "<sub>i</sub>" : m));
    const ix = (s) => typeof s !== "string" ? s : s.split(/(<sub>.*?<\/sub>|<sup>.*?<\/sup>|<i>.*?<\/i>|<\/?[a-zA-Z][^>]*>|\[\[[^\]]*\]\])/).map((p, i) => {
      if (i % 2 === 0) return p.replace(IXRE, ixSub);
      if (/^<sup>.*_/.test(p)) return `<sup>${p.slice(5, -6).replace(IXRE, ixSub)}</sup>`;   // « pK_A » dans un exposant
      const f = /^\[\[([^\]|]+)\|([^\]]+)\]\]$/.exec(p);
      return f ? `[[${f[1]}|${ix(f[2])}]]` : p;
    }).join("");
    const altP = (s) => typeof s !== "string" ? s : s.replace(/10\^\(([^)]*)\)/g, "10 puissance ($1)").replace(/_/g, "");

    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
    const saut = (cle, vers, oui, non) => ({
      get html() {
        return ctx.juste(cle)
          ? `<button type="button" class="es-saut" data-aller="${vers}">${oui} →</button>`
          : `<p class="small">${non}</p>`;
      },
    });

    /* la réponse écrite, sujet 2013 */
    const x13 = "<i>x</i>′<sub>éq</sub>", n1_13 = fr(BAC13.n1, 0), n2_13 = fr(BAC13.n2, 0), xv13 = fr(BAC13.x, 1), r1_13 = fr(BAC13.n1 - BAC13.x, 1), r2_13 = fr(BAC13.n2 - BAC13.x, 1);

    /* Constructeurs d'états de scène */
    const M = (c) => { const n = MEL[c]; return { n1: n[0], n2: n[1], n3: n[2], n4: n[3] }; };
    const EC = (o) => ({
      mode: "a", ac: 0, ...M("E"), x: 0, ax: 0, kv: 0, qv: 0, qn: 0, dom: 0, hl: 0, fant: 0, fl: 0, un: 0, dbl: 0,
      bars: 1, nlab: 1, stat: 0, cl: 0, eq: 1, note: 0, tit: "", sub: "", ...o,
    });
    const BC = (o) => ({ mode: "savoir", n: 0, k: 0, tit: "", sub: "", ...o });
    const RX = (o) => EC({ mode: "r", ax: 1, kv: 1, nlab: 0, ...o });

    function rappelEnigme() {
      const j = S.first["melange-pari"];
      if (j == null) return "À l’énigme, les barres ont montré que de l’acide éthanoïque se formait.";
      return [
        "À l’énigme, tu avais parié sur l’acide benzoïque : les barres ont montré l’inverse.",
        "À l’énigme, tu avais parié que rien ne changerait : les barres ont montré qu’il se formait de l’acide éthanoïque.",
        "À l’énigme, tu avais parié sur l’acide éthanoïque ; garde ta raison en tête.",
      ][j];
    }

    /* ---------- Les 10 parties ---------- */
    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "Le quotient de départ", court: "Départ" },
      { name: "Un second mélange", court: "Second" },
      { name: "Ce qui décide", court: "Décider" },
      { name: "Retour à l’énigme", court: "Retour" },
      { name: "Préparer un mélange", court: "Préparer" },
      { name: "Avec des métaux", court: "Métaux" },
      { name: "Au bac", court: "Au bac" },
      { name: "Bilan", court: "Bilan" },
    ];

    const STEPS = [

      /* ===== 0. L'énigme (2) ===== */
      {
        cle: "melange-pari", beat: 0, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 0, bars: 1, nlab: 1, cl: 0, qv: 0, dom: 0, tit: "Quatre espèces dans un bécher", sub: `${n1(1)} mmol de chaque · ${vMl} mL` }),
        text: [`Dans ${vMl} mL d’eau, on verse ${n1(1)} mmol de chacune des quatre espèces de cette réaction.`, "Que se passe-t-il dans le bécher ?"],
        pari: {
          apresScene: true,
          reveal: [{ p: { x: 1, note: 1 }, d: 1500 }],
          apres: { html: "<p>De l’acide éthanoïque s’est formé : la réaction a avancé des produits vers les réactifs, dans le <b>sens inverse (2)</b>. Des réactifs vers les produits, c’est le <b>sens direct (1)</b>.</p>" },
          label: "Dans le bécher…",
          ...BET([
            ["de l’acide benzoïque se forme.", "C’est le sens dans lequel l’équation s’écrit. Les barres vont trancher."],
            ["rien ne change.", "Autant de chaque espèce : est-ce forcément l’équilibre ? Regarde les barres."],
            ["de l’acide éthanoïque se forme.", "Les barres vont le dire. Retiens pourquoi tu l’as choisi : on vérifiera ta raison plus loin.", 1],
          ]),
        },
      },
      {
        cle: "question", beat: 0, scene: "echelle",
        set: EC({ ...M("E"), x: 1, stat: 1, ax: 0, bars: 1, nlab: 1, note: 1, tit: "Le bécher de l’énigme", sub: "à la fin de l’évolution" }),
        text: [{ t: "La même réaction, la même écriture, et elle avance à l’envers. Qu’est-ce qui décide du sens ? Peut-on le savoir avant de mélanger ?", fort: true }],
      },
      /* ===== 1. Ce qu'il faut savoir (2) ===== */
      {
        cle: "sav-test", beat: 1, scene: "bac", set: BC({ mode: "savoir", k: 0 }), sujet: "la constante d’équilibre entre deux couples (K = K_A1 / K_A2)",
        text: ["Avant de répondre, un rappel : juste du premier coup, tu passes à la suite.", "Cette réaction met en jeu deux couples acide/base, dont les pK_A sont donnés. Que vaut sa constante d’équilibre K ?"],
        verifie: {
          ...VF([
            [kS, true, `Oui : K = K_A1 / K_A2 = ${kPk} ≈ ${kS}.`],
            [qAff(1 / K), false, "K renversé : l’acide qui réagit est CH₃COOH, donc son K_A se place au numérateur, et K = 10<sup>pK_A2 − pK_A1</sup>.", "Quel est l’acide qui cède son proton, avant la double flèche ?"],
            [fr(PKA.ethan - PKA.benzo, 2), false, "L’écart des pK_A pris pour K : cet écart vaut log K en valeur absolue, pas K.", "L’écart des pK_A donne-t-il K, ou le logarithme de K ?"],
          ]),
          apres: saut("sav-test", "qri-calc", "Je le sais : passer à la suite", "La suite rappelle l’essentiel. Pour revoir K entre deux couples : <a href=\"/pilote/acides-bases\">leçon sur les acides et les bases</a>."),
        },
      },
      {
        cle: "sav-qr", beat: 1, scene: "bac", set: BC({ mode: "savoir", k: 1 }), sujet: "l’expression du quotient de réaction",
        text: [`Pour cette réaction, K = ${kS}.`, "Q_r se calcule pour n’importe quel état du mélange, avec les concentrations de cet instant. Quelle est son expression ?"],
        verifie: {
          ...VF([
            ["[CH₃COO⁻][C₆H₅COOH] / ([CH₃COOH][C₆H₅COO⁻])", true, "Oui : les deux espèces écrites après la double flèche au numérateur, les deux d’avant au dénominateur."],
            ["[CH₃COOH][C₆H₅COO⁻] / ([CH₃COO⁻][C₆H₅COOH])", false, "Quotient renversé : Q_r s’écrit avec les produits (après la double flèche) au numérateur et les réactifs au dénominateur.", "Dans Q_r, les produits sont-ils au numérateur ou au dénominateur ?"],
            ["[CH₃COO⁻][C₆H₅COO⁻] / ([CH₃COOH][C₆H₅COOH])", false, "Les bases au numérateur, les acides au dénominateur : le rapport de prédominance d’un couple étendu aux deux. Q_r met les produits en haut, quels qu’ils soient.", "Quelles espèces sont les produits de la réaction : les bases, ou CH₃COO⁻ et C₆H₅COOH ?"],
          ]),
          apres: {
            tex: [[tx`Q_r=\dfrac{[\mathrm{CH_3COO^-}]\,[\mathrm{C_6H_5COOH}]}{[\mathrm{CH_3COOH}]\,[\mathrm{C_6H_5COO^-}]}`, "Q_r = [CH₃COO⁻][C₆H₅COOH] / ([CH₃COOH][C₆H₅COO⁻])"]],
            html: "<p>Pour cette réaction, les volumes se simplifient : on peut calculer Q_r avec les quantités de matière.</p>",
          },
        },
      },

      /* ===== 2. Le quotient de départ (4) ===== */
      {
        cle: "qri-calc", beat: 2, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 0, bars: 1, nlab: 1, cl: 1, qv: 0, tit: "Avant toute évolution", sub: `état initial · ${vMl} mL` }),
        sujet: "calculer Q_r,i d’un mélange de concentrations égales",
        text: ["Revenons au bécher de l’énigme, avant toute évolution. On note Q_r,i la valeur de Q_r dans cet état initial."],
        pari: {
          label: "Q_r,i = ?",
          apres: { tex: [[tx`Q_{r,i}=\dfrac{(${TS(ENIGME.n0[0] / V_ML, 1)})^2}{(${TS(ENIGME.n0[0] / V_ML, 1)})^2}=${TN(ENIGME.qi, 1)}`, `Q_r,i = ${qiE}`]] },
          ...VF([
            [qiE, true, "Oui : les quatre concentrations sont égales, le quotient vaut 1."],
            [kS, false, "Q_r et K confondus : K est la valeur de Q_r à l’équilibre, pas à l’état initial.", "Q_r vaut-il K à tout instant, ou seulement à un instant précis ?"],
            [sciH(ENIGME.n0[0] / V_ML, 1), false, "Une concentration prise pour le quotient : deux concentrations au numérateur, deux au dénominateur, égales deux à deux.", "Combien de concentrations au numérateur ? Et au dénominateur ? Que vaut leur rapport ?"],
          ]),
        },
      },
      {
        cle: "qr-glisse", beat: 2, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 1, bars: 1, nlab: 1, tit: "Sur une échelle de quotients", sub: "le point de départ sur l’axe" }),
        sujet: "Q_r tend vers K au cours de l’évolution",
        text: ["Même mélange, sur une échelle de quotients : chaque graduation vaut dix fois la précédente.", "Le point marque Q_r, que l’évolution va déplacer."],
        pari: {
          label: "Au cours de l’évolution, le point de Q_r s’arrête…",
          reveal: [{ p: { x: 1 }, d: 2000 }],
          apres: { html: `<p>Q_r,éq = K (leçon précédente). De ${qiE} à ${kS} : ${kLog} graduation, un peu plus d’une demi-graduation (une lecture de l’axe, non demandée au bac).</p>` },
          ...VF([
            ["sur la marque K", true, "Oui : à l’équilibre, Q_r vaut K, et le point s’arrête sur sa marque."],
            ["tout près de zéro", false, "Tout ne se transforme pas : à l’équilibre, il reste des réactifs et des produits, et Q_r garde une valeur finie, non nulle.", "Au bout d’un moment, les produits (au numérateur) ont-ils tous disparu ? Que vaudrait alors Q_r ?"],
            ["à mi-chemin entre le départ et K", false, "Rien ne place l’arrêt à mi-chemin : Q_r s’arrête là où le système est en équilibre.", "Dans un état d’équilibre, que vaut Q_r ? Leçon précédente."],
          ]),
        },
      },
      {
        cle: "qr-route", beat: 2, scene: "echelle",
        set: EC({ ...M("E"), x: ROUTE.x, stat: 1, ax: 1, kv: 1, qv: 0, bars: 1, nlab: 1, cl: 1, tit: "En route", sub: `${yRoute} mmol d’ions éthanoate ont réagi` }),
        sujet: "calculer Q_r en cours d’évolution (Q_r ≠ K)",
        text: [`Le système évolue. À un instant, ${yRoute} mmol d’ions éthanoate CH₃COO⁻ ont réagi : les barres montrent l’état du mélange à cet instant.`],
        pari: {
          label: "À cet instant, Q_r = ?",
          reveal: [{ p: { qv: 1, qn: 1 }, d: 700 }],
          apres: { html: "<p>En route, Q_r est entre sa valeur de départ et K : il n’a pas fini de descendre.</p>" },
          ...VF([
            [qRoute, true, `Oui : Q_r = (${cBr} × ${cBr}) / (${cAr} × ${cAr}) = ${qRoute}.`],
            [qRouteFx, false, "Un seul facteur de chaque côté : [CH₃COO⁻] et [C₆H₅COOH] valent tous deux la même concentration, leur produit est un carré, comme au dénominateur.", "Combien de concentrations au numérateur de Q_r ? Et au dénominateur ?"],
            [kS, false, "Q_r et K confondus : Q_r ne vaut K qu’à l’équilibre, et le système n’y est pas encore.", "À cet instant, le système est-il déjà à l’équilibre ?"],
          ]),
        },
      },
      {
        cle: "egal-k", beat: 2, scene: "echelle",
        set: EC({ ...M("E"), x: 1, stat: 1, ax: 1, kv: 1, qv: 1, bars: 1, nlab: 1, cl: 0, tit: "À l’équilibre", sub: "les quantités ne varient plus" }),
        sujet: "l’équilibre dynamique : les deux sens continuent",
        text: ["Q_r = K : les quantités ne bougent plus."],
        pari: {
          label: "À l’échelle des molécules, à cet instant…",
          reveal: [{ p: { dbl: 1 }, d: 500 }],
          apres: { html: "<p>C’est l’équilibre dynamique de la première leçon de chimie.</p>" },
          ...VF([
            ["les deux sens continuent, à la même vitesse", true, "Oui : des molécules réagissent encore, autant dans un sens que dans l’autre, et les quantités ne varient plus."],
            ["plus aucune molécule ne réagit", false, "Équilibre pris pour un arrêt : les quantités sont constantes parce que les deux sens se compensent, pas parce que plus rien ne réagit.", "Si plus rien ne réagissait, que deviendrait la vitesse de chaque sens ?"],
            ["seul le sens direct (1) se poursuit", false, "Une seule des deux réactions supposée continuer : à l’équilibre, les deux ont lieu, à la même vitesse, et les quantités ne varient plus.", "Si seul le sens direct (1) continuait, les quantités resteraient-elles constantes ?"],
          ]),
        },
      },

      /* ===== 3. Un second mélange (2) ===== */
      {
        cle: "sous-k-pari", beat: 3, scene: "echelle",
        set: EC({ ...M("S"), x: 0, ax: 1, kv: 1, qv: 1, un: 0, dom: 0, bars: 1, nlab: 1, tit: "Un second mélange", sub: `${nAff(MEL.S[2])} mmol d’éthanoate · ${n1(1)} mmol des trois autres` }),
        text: [`Même réaction. Cette fois, on part de ${nAff(MEL.S[2])} mmol d’éthanoate de sodium et de ${n1(1)} mmol de chacune des trois autres espèces.`],
        pari: {
          apresScene: true,
          label: "Au cours du temps, le point de Q_r…",
          reveal: [{ p: { x: 1 }, d: 2000 }, { p: { un: 1 }, d: 400 }],
          ...BET([
            ["monte jusqu’à K", "Les barres et le point vont le dire.", 1],
            ["monte jusqu’à 1", "Autant de produits que de réactifs, ce n’est pas l’équilibre : l’équilibre, c’est Q_r = K."],
            ["descend, comme dans l’énigme", "Le sens n’est pas attaché à la réaction : regarde d’où part Q_r."],
          ]),
        },
      },
      {
        cle: "deux-melanges", beat: 3, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 0, fant: 1, dom: 0, bars: 0, ac: 0, tit: "Deux mélanges", sub: "côte à côte" }),
        text: ["Deux mélanges de la même réaction. Mets-les côte à côte."],
        deriv: [
          { tex: tx`\begin{aligned}Q_{r,i}&=${TN(ENIGME.qi, 1)}>K\\&\Rightarrow Q_r\ \text{diminue jusqu'à}\ K\end{aligned}`, alt: `Q_r,i = ${qiE} > K : Q_r diminue jusqu’à K`, r: "les barres de l’énigme : sens inverse (2)" },
          { tex: tx`\begin{aligned}Q_{r,i}&=${TN(SECOND.qi, 2)}<K\\&\Rightarrow Q_r\ \text{augmente jusqu'à}\ K\end{aligned}`, alt: `Q_r,i = ${qS} < K : Q_r augmente jusqu’à K`, r: "le pari d’avant : sens direct (1)" },
        ],
      },
      {
        cle: "critere", beat: 3, scene: "echelle", d: 1,
        // la question a sa propre scène : l’axe de la nouvelle réaction (K marqué, sans curseur ni domaines) ; les deux mélanges de la réaction précédente n’y sont plus
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 0, fant: 0, dom: 0, bars: 0, eq: 0, ac: 1, tit: "Une autre réaction", sub: "CH₃COOH + NH₃" }),
        sujet: "le critère d’évolution spontanée (sens, seuil K)",
        text: ["Une autre réaction, avec d’autres données."],
        html: () => ix(`<p class="es-ctx">Maintenant une autre réaction, de constante K = ${kNh} (calculée dans la leçon précédente avec les pK<sub>A</sub> du sujet 2012). Un mélange a Q_r,i = ${qiCrit}.</p><div class="formula"><span class="m" data-display="1" data-tex="${tx`\begin{aligned}&\mathrm{CH_3COOH_{(aq)}+NH_{3(aq)}}\\&\overset{1}{\underset{2}{\rightleftarrows}}\ \mathrm{CH_3COO^-_{(aq)}+{NH_4^+}_{(aq)}}\end{aligned}`}">CH₃COOH + NH₃ ⇄ CH₃COO⁻ + NH₄⁺</span></div>`),
        pari: {
          label: "Il évolue dans…",
          reveal: [{ p: { qv: 1, dom: 1, hl: 1 }, d: 700 }],
          apres: {
            tex: [
              [tx`Q_{r,i}<K\ \Rightarrow\ \text{sens direct (1)}`, "Q_r,i < K : sens direct (1)"],
              [tx`Q_{r,i}>K\ \Rightarrow\ \text{sens inverse (2)}`, "Q_r,i > K : sens inverse (2)"],
              [tx`Q_{r,i}=K\ \Rightarrow\ \text{équilibre}`, "Q_r,i = K : équilibre"],
            ],
            html: "<p>C’est le [[critere|critère d’évolution spontanée]] : au cours du temps, Q_r tend vers K.</p>",
          },
          ...VF([
            ["le sens direct (1)", true, `Oui : ${qiCrit} est sous K. Q_r monte jusqu’à ${kNh}.`],
            ["le sens inverse (2)", false, `Tu as comparé ${qiCrit} à 1. Le seuil est K, et ici K vaut ${kNh}.`, `Lequel est le plus grand : ${qiCrit} ou ${kNh} ?`],
            ["aucun des deux", false, "Q_r,i et K sont tous deux au-dessus de 1, mais ce n’est pas 1 qui compte : tant que Q_r,i ≠ K, Q_r bouge vers K.", "Vers quelle valeur Q_r va-t-il ? Dans quel sens faut-il aller pour l’atteindre ?"],
          ]),
        },
      },

      /* ===== 4. Ce qui décide (3) ===== */
      {
        cle: "qr-ou-k", beat: 4, scene: "echelle", d: 1,
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 1, dom: 1, hl: -1, bars: 1, nlab: 1, tit: "Ce qui décide", sub: "le mélange de l’énigme" }),
        sujet: "le mélange déplace Q_r,i, jamais K",
        text: [`On double la quantité d’éthanoate de sodium, de ${n1(1)} à ${n1(2)} mmol, avant toute évolution.`],
        pari: {
          label: "Que deviennent Q_r,i et K ?",
          reveal: [{ p: { n3: 2, hl: -1 }, d: 1 }],
          ...VF([
            [`Q_r,i double ; K reste ${kS}`, true, `Oui : Q_r,i passe de ${qiE} à ${qAff(DOUBLE.qi)}, et K ne dépend que de la réaction et de la température.`],
            [`Q_r,i reste ${qiE} ; K double`, false, "K supposé dépendre du mélange : K est fixé par la réaction et la température. Ce qui dépend du mélange, c’est Q_r,i.", "Qu’est-ce qui change quand on ajoute de l’éthanoate : le mélange, ou la réaction ?"],
            ["Q_r,i est divisé par 2 ; K est divisé par 2", false, "Quotient renversé : l’éthanoate est un produit, au numérateur de Q_r,i ; en doubler la quantité double Q_r,i.", "L’éthanoate est-il au numérateur ou au dénominateur de Q_r ?"],
          ]),
        },
      },
      {
        cle: "curseur", beat: 4, scene: "echelle", ctl: "n", needLabel: "Franchis K dans les deux sens d’abord",
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 1, dom: 1, hl: -1, fl: 1, bars: 1, nlab: 1, tit: "Faire varier le mélange", sub: "la quantité d’éthanoate" }),
        text: ["Fais varier la quantité d’éthanoate. Regarde ce qui bouge et ce qui ne bouge pas."],
      },
      {
        cle: "ajout", beat: 4, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 0, dom: 1, hl: 0, bars: 1, nlab: 1, tit: "Un réactif en plus", sub: `+ ${n1(1)} mmol d’acide éthanoïque` }),
        d: 1,   // posée sans interpolation : l’entrée depuis qr-ou-k montrait 1,62 puis 1,01 mmol en route
        // les lectures en mmol se cachent pendant que la barre monte : aucune quantité intermédiaire (1,37 mmol…) à l’écran
        seq: [{ p: { nlab: 0 }, d: 1, w: 200 }, { p: { n1: 2 }, d: 800 }, { p: { nlab: 1 }, d: 1 }],
        text: [`Au mélange de l’énigme, avant toute évolution, on ajoute ${n1(1)} mmol d’acide éthanoïque, un réactif.`],
        pari: {
          apresScene: true,
          label: "Le mélange évolue…",
          reveal: [{ p: { qv: 1 }, d: 500, w: 200 }, { p: { x: 1 }, d: 1600 }],
          apres: { html: "<p><b>Ce n’est pas l’espèce ajoutée qui décide : c’est Q_r,i face à K.</b></p>" },
          ...BET([
            ["dans le sens direct : Q_r,i passe au-dessous de K", `Tu as peut-être pensé « un réactif ajouté, donc il est consommé ». Calcule : ${n1(1)} × ${n1(1)} / (${n1(2)} × ${n1(1)}) = ${qA}. Est-ce sous ${kS} ?`],
            ["dans le sens inverse : Q_r,i reste au-dessus de K", "Regarde le curseur paraître.", 1],
            ["dans aucun sens : Q_r,i devient égal à K d’emblée", `Pour amener Q_r,i sur K, il faudrait environ ${nPourK} mmol d’acide éthanoïque au total, pas ${n1(2)}.`],
          ]),
        },
      },

      /* ===== 5. Retour à l'énigme (2) ===== */
      {
        cle: "retour", beat: 5, scene: "echelle",
        set: EC({ ...M("E"), x: 0, ax: 1, kv: 1, qv: 1, dom: 1, hl: -1, bars: 1, nlab: 1, tit: "Le bécher de l’énigme", sub: "de l’état initial à l’équilibre" }),
        d: 1,
        seq: [{ p: { x: 1 }, d: 1800, w: 500 }],
        text: () => [
          rappelEnigme(),
          `Dans le bécher, Q_r,i = ${qiE} est au-dessus de K = ${kS} : Q_r tend vers K, il ne peut que baisser, donc le sens inverse (2).`,
          { t: "Le sens se calcule : Q_r,i face à K.", fort: true },
        ],
      },
      {
        cle: "retour-transfert", beat: 5, scene: "echelle",
        set: EC({ ...M("T"), x: 0, ax: 1, kv: 1, qv: 0, dom: 1, hl: 0, bars: 1, nlab: 1, tit: "Le même bécher", sub: `${n1(MEL.T[1])} mmol de benzoate · ${n1(1)} mmol des trois autres` }),
        d: 1,
        sujet: "le sens d’un mélange où K < 1 mais Q_r,i est plus petit encore",
        text: [`Même réaction. On part de ${n1(MEL.T[1])} mmol de benzoate de sodium et de ${n1(1)} mmol de chacune des trois autres espèces.`],
        pari: {
          label: "Il se forme…",
          reveal: [{ p: { qv: 1 }, d: 500, w: 200 }, { p: { x: 1 }, d: 1800 }],
          apres: { html: "<p>Même K, plus petit que 1, et pourtant le sens direct : K seul ne dit pas le sens.</p>" },
          ...VF([
            ["de l’acide benzoïque", true, `Oui : Q_r,i = ${qT} est sous K, donc le sens direct (1).`],
            ["de l’acide éthanoïque", false, "Comme dans l’énigme ? Le mélange a changé : calcule Q_r,i avant de choisir le sens.", "Q_r,i est-il au-dessus ou au-dessous de K, pour ce mélange ?"],
            ["ni l’un ni l’autre", false, `Ce mélange n’est pas à l’équilibre : Q_r,i = ${qT} n’est pas égal à K, le système évolue.`, "À quelle condition le mélange est-il déjà à l’équilibre ?"],
          ]),
        },
      },

      /* ===== 6. Préparer un mélange (2) ===== */
      {
        cle: "rappel", beat: 6, scene: "echelle",
        set: EC({ ...M("P"), x: 0, ax: 1, kv: 1, qv: 0, dom: 0, bars: 0, tit: "Un mélange à tester", sub: "avant toute évolution" }),
        sujet: "le sens de variation de Q_r quand Q_r,i est au-dessus de K",
        text: ["Mi-parcours : une pause, puis un rappel.", `Un mélange de la réaction de l’énigme a Q_r,i = ${qP}.`],
        verifie: {
          label: "Au cours du temps, Q_r…",
          reveal: [{ p: { qv: 1 }, d: 400 }, { p: { x: 1, dom: 1, hl: -1 }, d: 1800 }],
          ...VF([
            [`diminue jusqu’à ${kS}`, true, `Oui : ${qP} est au-dessus de K, donc Q_r baisse jusqu’à K.`],
            [`augmente au-delà de ${qP}`, false, "Critère lu à l’envers : Q_r va toujours vers K, et K est au-dessous de Q_r,i.", "Q_r,i est-il au-dessus ou au-dessous de K ? Vers où Q_r va-t-il ?"],
            ["diminue jusqu’à la graduation 1", false, "Seuil pris à 1 : Q_r ne s’arrête pas à 1, il s’arrête à K.", "Dans un état d’équilibre, que vaut Q_r : 1, ou K ?"],
          ]),
        },
      },
      {
        cle: "volumes", beat: 6, scene: "bac", set: BC({ mode: "vol" }), sujet: "Q_r,i d’un mélange de solutions : n = C·V, puis les concentrations",
        text: ["On verse dans un même bécher le contenu de quatre flacons de même concentration, sans rien ajouter d’autre. Calcule Q_r,i du mélange, avant toute évolution."],
        pari: {
          label: "Q_r,i = ?",
          apres: {
            tex: [[tx`n=C\,V\ :\ ${TN(VOLUMES.n[0], 2)}\ ;\ ${TN(VOLUMES.n[1], 2)}\ ;\ ${TN(VOLUMES.n[2], 3)}\ ;\ ${TN(VOLUMES.n[3], 3)}\ \text{mmol}`, `n = C·V : ${nA} ; ${nB} ; ${nC} ; ${nD} mmol`]],
            html: `<p>Le volume total, ${vTot} mL, se simplifie : deux concentrations en haut, deux en bas. Q_r,i = ${qVol} est sous K : sens direct (1).</p>`,
          },
          ...VF([
            [qVol, true, `Oui : avec les quantités ${nA} ; ${nB} ; ${nC} ; ${nD} mmol, Q_r,i = (${nC} × ${nD}) / (${nA} × ${nB}) = ${qVol}.`],
            [qVolFx, false, `Concentrations des flacons prises pour celles du mélange : elles étaient égales avant le mélange, plus après.`, `Chaque espèce est maintenant dans ${vTot} mL : sa concentration n’est plus celle du flacon. Calcule d’abord n = C·V.`],
            [qVolInv, false, "Quotient renversé : les produits sont au numérateur, les réactifs au dénominateur.", "Dans Q_r, les produits sont-ils au numérateur ou au dénominateur ?"],
          ]),
        },
      },

      /* ===== 7. Avec des métaux (5) ===== */
      {
        cle: "redox-qr", beat: 7, scene: "bac", set: BC({ mode: "s2011" }), sujet: "les solides ne figurent pas dans Q_r",
        text: [`Une réaction d’oxydoréduction : l’équation du sujet 2011 R, avec sa constante K = ${kExp} (filière PC).`, "Quelle est l’expression de Q_r ?"],
        pari: {
          label: "Q_r = ?",
          apres: {
            tex: [[tx`Q_r=\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Ni^{2+}}]}`, "Q_r = [Zn²⁺] / [Ni²⁺]"]],
            html: "<p>Les solides n’ont pas de concentration : ils ne figurent pas dans Q_r.</p>",
          },
          ...VF([
            ["[Zn²⁺] / [Ni²⁺]", true, "Oui : seules les espèces dissoutes figurent dans Q_r, les produits au numérateur."],
            ["[Zn²⁺][Ni] / ([Ni²⁺][Zn])", false, "Solides écrits dans Q_r : Zn(s) et Ni(s) ne sont pas dissous, ils n’ont pas de concentration.", "Une lame de zinc a-t-elle une concentration en mol·L⁻¹ ?"],
            ["[Ni²⁺] / [Zn²⁺]", false, "Quotient renversé : Zn²⁺ est un produit, il va au numérateur.", "Quel ion est produit par la réaction écrite : Zn²⁺ ou Ni²⁺ ?"],
          ]),
        },
      },
      {
        cle: "redox-sens", beat: 7, scene: "echelle",
        set: RX({ x: 0, qv: 0, bars: 1, cl: 1, tit: "Une lame de zinc dans un bécher", sub: "mélange construit, avec le *K* du sujet 2011 R" }),
        sujet: "le critère vaut pour une oxydoréduction : Q_r,i face à K",
        text: [`Dans un bécher, avec une lame de zinc : [Zn²⁺]_i = ${cZn} mol·L⁻¹ et [Ni²⁺]_i = ${cNi} mol·L⁻¹ (valeurs de la leçon, pas du sujet). K = ${kExp}.`],
        pari: {
          label: "Le système évolue…",
          reveal: [{ p: { bars: 0 }, d: 300 }, { p: { qv: 1 }, d: 500, w: 200 }, { p: { x: 1 }, d: 2400 }],
          apres: { html: "<p>Dans une pile, c’est ce critère qui donne le sens du courant : chapitre suivant.</p>" },
          ...VF([
            ["dans le sens direct (1)", true, `Oui : Q_r,i = ${ent(REDOX.qi)} est sous K = ${kExp}, donc Q_r monte vers K.`],
            ["dans le sens inverse (2)", false, `${ent(REDOX.qi)} est au-dessus de 1, mais le seuil est K.`, `Place ${ent(REDOX.qi)} et ${kExp} sur l’axe : lequel est le plus grand ?`],
            ["dans aucun des deux", false, "Le critère ne demande ni acide ni base : il vaut pour toute réaction.", "Q_r,i est-il égal à K ? Le critère s’applique-t-il seulement aux acides ?"],
          ]),
        },
      },
      {
        cle: "redox-qui", beat: 7, scene: "echelle",
        set: RX({ x: 1, qv: 1, bars: 0, tit: "Une lame de zinc dans un bécher", sub: "le sens direct (1)" }),
        sujet: "oxydé, réduit : le réducteur cède des électrons",
        text: ["Dans le sens direct (1), le zinc métallique est consommé."],
        pari: {
          label: "L’atome de zinc…",
          apres: { html: "<p>Zn → Zn²⁺ + 2 e⁻ : oxydation. Les ions Ni²⁺ captent ces électrons : réduction.</p>" },
          ...VF([
            ["cède deux électrons : il est oxydé", true, "Oui : Zn devient Zn²⁺, il perd deux électrons, et perdre des électrons, c’est être oxydé."],
            ["cède deux électrons : il est réduit", false, "Oxydé et réduit inversés : l’espèce qui cède des électrons est oxydée, celle qui en capte est réduite.", "Quand une espèce perd des électrons, est-elle oxydée ou réduite ?"],
            ["capte deux électrons : il est réduit", false, "Sens du transfert inversé : Zn devient Zn²⁺, ion de charge positive, il a perdu des électrons.", "Zn devient Zn²⁺ : l’atome a-t-il gagné ou perdu deux charges négatives ?"],
          ]),
        },
      },
      {
        cle: "ni-final", beat: 7, scene: "echelle",
        set: RX({ x: 1, qv: 1, bars: 0, cl: 1, tit: "Une lame de zinc dans un bécher", sub: "à l’équilibre" }),
        sujet: "à l’équilibre, Q_r = K donne [Ni²⁺]_éq quand K est très grand",
        text: [`À l’équilibre, Q_r = K = ${kExp} et [Zn²⁺]_éq ≈ [Zn²⁺]_i + [Ni²⁺]_i = (${cZn} + ${cNi}) mol·L⁻¹.`],
        pari: {
          label: "[Ni²⁺]_éq est…",
          reveal: [{ p: { bars: 1 }, d: 600 }],
          apres: { html: `<p>Il ne reste pratiquement plus d’ions Ni²⁺ : avec K = ${kExp}, la transformation est pratiquement totale (leçon précédente, K grand).</p>` },
          ...VF([
            [`environ ${sc2(REDOX.niEq)} mol·L⁻¹`, true, `Oui : Q_r = [Zn²⁺]_éq / [Ni²⁺]_éq = K, donc [Ni²⁺]_éq = ${zEq} / ${kExp} ≈ ${niEq} mol·L⁻¹.`],
            [`environ ${sc2(REDOX.fauxInvK)} mol·L⁻¹`, false, "Concentration en zinc oubliée : [Ni²⁺]_éq = [Zn²⁺]_éq / K, et [Zn²⁺]_éq n’est pas égale à 1.", "Dans Q_r = [Zn²⁺] / [Ni²⁺], que vaut le numérateur à l’équilibre ?"],
            [`environ ${sc2(REDOX.fauxMoitie)} mol·L⁻¹`, false, "Équilibre pris pour un partage moitié-moitié : avec K très grand, presque tout Ni²⁺ a réagi, pas la moitié.", "Un K très grand favorise-t-il les réactifs ou les produits ?"],
          ]),
        },
      },
      {
        cle: "vitesse", beat: 7, scene: "echelle",
        set: RX({ x: 1, qv: 1, bars: 1, cl: 1, tit: "Une lame de zinc dans un bécher", sub: "à l’équilibre" }),
        sujet: "le critère donne un sens, pas une durée",
        text: ["Le critère a donné le sens direct."],
        pari: {
          label: "Sur la durée de la transformation, le critère…",
          apres: { html: "<p>Le critère compare deux nombres sans unité de temps. La durée, c’est la cinétique.</p>" },
          ...VF([
            ["ne la prévoit pas", true, "Oui : Q_r,i et K sont sans unité de temps, ils disent vers où, pas à quelle vitesse."],
            ["la prévoit rapide", false, `K = ${kExp} est énorme, mais K ne parle pas de temps.`, "Une constante sans unité de temps peut-elle fixer une durée ?"],
            ["la prévoit immédiate", false, "« Spontanée » dit un sens, pas « tout de suite ».", "Un sens d’évolution fixe-t-il le temps que met le système à l’atteindre ?"],
          ]),
        },
      },

      /* ===== 8. Au bac (5) ===== */
      {
        cle: "bac", beat: 8, scene: "bac", set: BC({ mode: "s2012", n: 0 }), sujet: "premier geste : écrire Q_r,i (sujet 2012)",
        text: [`Bac PC 2012, session normale, chimie, 2ᵉ partie : la suite du sujet porte sur la pile (chapitre suivant), seule la question 1 (${b12} pt) est ici.`, "Préciser le sens d’évolution spontané du système. Quel est ton premier geste ?"],
        pari: {
          label: "Premier geste ?",
          reveal: [{ p: { n: 1 }, d: 700 }],
          ...VF([
            ["écrire Q_r,i à l’état initial", true, "Oui : on calcule Q_r,i dans l’état initial, puis on le compare à K."],
            ["comparer directement K à 1", false, "K seul ne dit pas le sens : il faut le comparer à Q_r,i, la valeur du quotient dans l’état initial.", "Que compare-t-on à K pour connaître le sens ?"],
            ["chercher le métal le plus réactif", false, "Un métal « plus réactif » ne décide pas seul : le sens se calcule avec Q_r,i et K.", "Le sens dépend-il d’un seul métal, ou du mélange présent ?"],
          ]),
        },
      },
      {
        cle: "bac-ed", beat: 8, scene: "bac", set: BC({ mode: "s2012", n: 1 }),
        text: [`Voici la rédaction complète de la question 1 (${b12} pt), avec la pensée de celui qui l’écrit.`, "L’expression littérale précède toujours l’application numérique."],
        deriv: [
          { tex: tx`Q_{r,i}=\dfrac{[\mathrm{Zn^{2+}}]_i}{[\mathrm{Cu^{2+}}]_i}`, alt: "Q_r,i = [Zn²⁺]_i / [Cu²⁺]_i", r: "j’écris Q_r,i : les solides n’y figurent pas" },
          { tex: tx`Q_{r,i}=\dfrac{${sujetT(BAC12.cZn)}}{${sujetT(BAC12.cCu)}}=${TN(B12.qi, 0)}`, alt: `Q_r,i = ${sujetU(BAC12.cZn)} / ${sujetU(BAC12.cCu)} = ${ent(B12.qi)}`, r: "je remplace par les concentrations initiales" },
          { tex: tx`Q_{r,i}=${TN(B12.qi, 0)}<K=${k12T}`, alt: `Q_r,i = ${ent(B12.qi)} < K = ${k12}`, r: `je compare à K, pas à 1 : Q_r,i = ${ent(B12.qi)} ne veut pas dire équilibre` },
          { tex: tx`\text{sens direct (1)}`, alt: "sens direct (1)", r: "je conclus : le zinc est consommé, du cuivre se dépose" },
        ],
        html: () => ix(`<p class="small">Barème imprimé du sujet 2012 N : ${b12} pt. Les sujets écrivent aussi Qr_i pour Q_r,i. Les questions suivantes (schéma conventionnel, quantité d’électricité) : la suite du sujet, chapitre des piles.</p>`),
      },
      {
        cle: "bac-2a", beat: 8, scene: "bac", set: BC({ mode: "s2017", n: 0 }), sujet: "l’expression de Q_r,i avec les coefficients en exposants (sujet 2017)",
        text: ["À toi. Bac PC 2017, session normale, exercice I, partie I (la pile aluminium - cuivre).", `Question 1 (${b17a} pt) : écrire l’expression de Q_r,i, puis calculer sa valeur. Commence par l’expression.`],
        pari: {
          label: "Expression de Q_r,i ?",
          apres: { tex: [[tx`Q_{r,i}=\dfrac{[\mathrm{Al^{3+}}]_i^{2}}{[\mathrm{Cu^{2+}}]_i^{3}}`, "Q_r,i = [Al³⁺]_i² / [Cu²⁺]_i³"]] },
          ...VF([
            ["[Al³⁺]<sub>i</sub><sup>2</sup> / [Cu²⁺]<sub>i</sub><sup>3</sup>", true, "Oui : les solides sont écartés, et les coefficients 2 et 3 passent en exposants."],
            ["[Al³⁺]<sub>i</sub> / [Cu²⁺]<sub>i</sub>", false, "Coefficients oubliés : 2 Al³⁺ et 3 Cu²⁺ donnent les exposants 2 et 3.", "Que deviennent les nombres stœchiométriques 2 et 3 dans Q_r ?"],
            ["[Cu²⁺]<sub>i</sub><sup>3</sup> / [Al³⁺]<sub>i</sub><sup>2</sup>", false, "Quotient renversé : Al³⁺ est un produit, il va au numérateur.", "Quel ion est produit par la réaction écrite : Al³⁺ ou Cu²⁺ ?"],
          ]),
        },
      },
      {
        cle: "bac-2b", beat: 8, scene: "bac", set: BC({ mode: "s2017", n: 0 }), sujet: "calculer Q_r,i avec des puissances (sujet 2017)",
        text: [`Avec l’expression de la question précédente et [Al³⁺]_i = [Cu²⁺]_i = ${cCu17} mol.L⁻¹ (données du sujet), calcule la valeur de Q_r,i.`],
        pari: {
          label: "Valeur de Q_r,i ?",
          apres: { tex: [[tx`Q_{r,i}=\dfrac{${c17T}^{2}}{${c17T}^{3}}=\dfrac{1}{${c17T}}\approx ${TN(B17.qi, 1)}`, `Q_r,i = ${c17}² / ${c17}³ = 1 / ${c17} ≈ ${q17}`]] },
          ...VF([
            [q17, true, `Oui : ${c17}² / ${c17}³ = 1 / ${c17} ≈ ${q17}.`],
            [q17Fx1, false, `Puissances mal simplifiées : ${c17}² / ${c17}³ ne vaut pas ${c17} / ${c17}, les exposants 2 et 3 ne sont pas égaux.`, `${c17}² et ${c17}³ sont-ils égaux ? Que vaut leur rapport ?`],
            [q17Fx2, false, `Une puissance oubliée en simplifiant : ${c17}² / ${c17}³ = ${c17}<sup>2 − 3</sup> = ${c17}<sup>−1</sup>, pas ${c17}.`, `Quel exposant reste quand on divise ${c17}² par ${c17}³ ?`],
          ]),
        },
      },
      {
        cle: "bac-2c", beat: 8, scene: "bac", set: BC({ mode: "s2017", n: 1 }), sujet: "conclure le sens d’évolution spontanée en comparant Q_r,i à K (sujet 2017)",
        text: [`Question 2 (${b17b} pt) : préciser le sens d’évolution spontanée du système chimique, et justifier. K = ${k17} (donnée du sujet).`],
        pari: {
          label: "Le sens d’évolution spontanée ?",
          apres: {
            html: `<div class="es-copie"><p><b>2.</b> Q<sub>r,i</sub> ≈ ${q17} &lt; K = ${k17} : le système évolue dans le sens direct (1), vers les produits écrits à droite.</p></div><p class="small">Barème imprimé du sujet 2017 N : ${b17a} + ${b17b} pt pour les deux questions. La suite du sujet (schéma conventionnel, quantité d’électricité) : chapitre des piles.</p>`,
          },
          ...VF([
            ["le sens direct (1)", true, `Oui : Q_r,i ≈ ${q17} est sous K = ${k17}, donc Q_r monte vers K.`],
            ["le sens inverse (2)", false, `${q17} est au-dessus de 1, mais le seuil est K.`, `Compare ${q17} et ${k17} : lequel est le plus grand ? Q_r va vers K.`],
            ["aucun des deux", false, "Deux concentrations égales ne font pas un équilibre : compare Q_r,i à K.", "À quelle condition le système est-il déjà à l’équilibre ?"],
          ]),
        },
      },
      {
        cle: "bac-redige", beat: 8, scene: "bac", set: BC({ mode: "s2013", n: 0 }), sujet: "rédiger la question 2-6 (sujet 2013)",
        text: [
          "Un autre sujet, sans aide : Bac PC 2013, session de rattrapage. En fin d’année, tu verras l’acide méthanoïque réagir avec l’éthanol. L’eau est ici un produit, pas le solvant : elle compte dans Q_r.",
          `On a trouvé K ≈ ${fr(BAC13.K, 0)} à la question 2-5, à la même température.`,
        ],
        html: () => `<div class="es-copie"><p>${ctx.html(pct(ix(`2-6- (${fr(BAC13.bareme, 2)} pt) « On mélange dans les mêmes conditions expérimentales précédentes, la quantité de matière <i>n</i><sub>1</sub> = ${n1_13} mmol d’acide méthanoïque avec la quantité de matière <i>n</i><sub>2</sub> = ${n2_13} mmol d’éthanol. S’assurer que la nouvelle valeur de l’avancement de la réaction à l’équilibre est <span class="nw">${x13} = ${xv13} mmol</span>. »`)))}</p></div>`,
        etats: [{ p: { n: 1 } }],   // ce que « comparer » révèle, pour le cadrage
        redige: {
          sur: BAC13.bareme, p: { n: 1 }, consigne: "Prends une feuille. Écris ta vérification ligne par ligne, comme au bac. Ensuite, on compare.",
          indices: [`La température n’a pas changé, donc K non plus. Si l’avancement vaut ${x13}, combien de mmol d’acide ont disparu ? Combien de mmol d’ester se sont formées ?`, "À l’équilibre, Q_r,éq = K. Remplace chaque concentration par la quantité divisée par V."],
          lignes: [
            { t: `J’ai écrit les quantités à l’équilibre, en mmol : <span class="nw">${n1_13} − ${x13}</span> d’acide, <span class="nw">${n2_13} − ${x13}</span> d’éthanol, ${x13} d’ester et ${x13} d’eau.`, p: 0.25 },
            { t: `J’ai écrit <span class="nw">Q_r,éq = ${x13}² / [(${n1_13} − ${x13})</span> <span class="nw">(${n2_13} − ${x13})]</span> : le volume V se simplifie.`, p: 0.25 },
            { t: `J’ai calculé <span class="nw">${xv13}² / (${r1_13} × ${r2_13}) ≈ ${fr(BAC13.q, 1)}</span>, et j’ai conclu : c’est K, donc l’équilibre est bien atteint pour ${xv13} mmol.`, p: 0.25 },
          ],
          note: `Avec K ≈ 4,1 à la question 2-5, la vérification tient aussi. Résoudre l’équation avec K = ${fr(BAC13.K, 0)} est juste aussi : on trouve ${fr(BAC13.racine, 1)} mmol, et l’autre racine, ${fr(BAC13.rejetee, 0)} mmol, est rejetée car elle dépasse ${n2_13} mmol. Le sujet compte ${fr(BAC13.bareme, 2)} point ; le partage ligne par ligne est le nôtre.`,
        },
      },

      /* ===== 9. Bilan (4) ===== */
      {
        cle: "q1", beat: 9, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "lire le critère dans le bon sens (sujet 2011 R)",
        text: [`Une copie imaginée, sur le sujet 2011 R (filière PC) : « Q_r,i = ${ent(B11.qi)} < K = ${kExp} : Q_r,i est plus petit, le système recule : sens inverse. »`, "Quelle est son erreur ?"],
        verifie: {
          ...VF([
            ["elle lit le critère à l’envers", true, "Oui : Q_r,i < K veut dire que Q_r doit monter jusqu’à K, donc le sens direct (1)."],
            ["elle devait lire le sens sur K seul", false, "K seul ne dit pas le sens : c’est bien Q_r,i qu’on compare à K.", "Que compare-t-on à K pour connaître le sens ?"],
            ["elle oublie Zn et Ni solides dans Q_r,i", false, "Les solides sont justement écartés de Q_r,i : la copie a eu raison de ne pas les écrire.", "Un solide a-t-il une concentration en mol·L⁻¹ ?"],
          ]),
          reveal: [{ p: { rv: 1 }, d: 1200 }],
        },
      },
      {
        cle: "q2", beat: 9, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "les coefficients en exposants dans Q_r,i (sujet 2017)",
        text: [`Une copie imaginée, sur le sujet 2017 N : « Q_r,i = [Al³⁺]_i / [Cu²⁺]_i = ${cCu17} / ${cCu17} = ${ent(B17.fauxSansExp)}. »`, "Quelle est son erreur ?"],
        verifie: {
          ...VF([
            ["elle oublie les coefficients en exposants", true, `Oui : Q_r,i = [Al³⁺]_i² / [Cu²⁺]_i³ ≈ ${q17}.`],
            ["elle oublie Al et Cu solides dans Q_r,i", false, "Les solides sont justement écartés de Q_r,i : la copie a eu raison de ne pas les écrire.", "Un solide figure-t-il dans Q_r ?"],
            ["elle met les réactifs en haut", false, "Al³⁺ est un produit, et la copie l’a bien mis au numérateur : l’erreur est ailleurs.", "Que deviennent les nombres 2 et 3 de l’équation dans l’expression de Q_r,i ?"],
          ]),
          reveal: [{ p: { rv: 1 }, d: 1200 }],
        },
      },
      {
        cle: "q3", beat: 9, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "le seuil du critère est K, pas 1",
        text: [`Une copie imaginée : « K = ${q3K} et Q_r,i = ${q3Q} : Q_r,i < 1, donc sens direct. »`, "Quelle est son erreur ?"],
        verifie: {
          ...VF([
            ["elle compare Q_r,i à 1 au lieu de K", true, `Oui : ${q3Q} > ${q3K}, donc Q_r baisse jusqu’à K : sens inverse (2).`],
            ["elle lit le critère à l’envers", false, "Sa lecture du critère est correcte : c’est le nombre auquel elle compare Q_r,i qui est faux.", "Avec quelle valeur compare-t-elle Q_r,i : K, ou autre chose ?"],
            ["elle devait regarder K seul : K < 1", false, "K seul ne dit pas le sens : il faut le comparer à Q_r,i.", "Que compare-t-on à K pour connaître le sens ?"],
          ]),
          reveal: [{ p: { rv: 1 }, d: 1200 }],
        },
      },
      {
        cle: "fin", beat: 9, scene: "end", seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
        text: ["Fin de la séance."],
        html: () => profileHTML(),
      },
    ];

    STEPS.forEach((st) => {
      if (st.ctl === "n") st.need = () => !!(S.esSous && S.esSur);
    });

    /* Espaces insécables avant % et unités */
    const pct = (s) => typeof s === "string"
      ? s.replace(/(\d) %/g, "$1 %").replace(/(\d|<\/sup>) (mol·L⁻¹|mol\.L⁻¹|mol|mL|L|pt|mmol|°C)(?=[\s.,;:)<]|$)/g, "$1 $2")
      : s;
    const pctP = (p) => typeof p === "string" ? pct(ix(p)) : p && typeof p === "object" ? { ...p, t: pct(ix(p.t)) } : p;
    const pctOpts = (P) => {
      if (!P) return;
      if (P.opts) P.opts.forEach((o) => { o.t = pct(o.t); o.fb = pct(o.fb); o.indice = pct(o.indice); });
      if (P.label) P.label = `<span>${pct(ix(P.label))}</span>`;
      if (P.apres) {
        const d = Object.getOwnPropertyDescriptor(P.apres, "html");
        if (d && !d.get && typeof P.apres.html === "string") P.apres.html = pct(ix(P.apres.html));
        else if (d && d.get) {
          const f = d.get;
          Object.defineProperty(P.apres, "html", { get: () => pct(ix(f())), enumerable: true, configurable: true });
        }
      }
    };
    STEPS.forEach((st) => {
      if (typeof st.text === "function") {
        const f = st.text;
        st.text = () => { const v = f(); return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== "").map(pctP); };
      } else {
        st.text = (Array.isArray(st.text) ? st.text : [st.text]).filter((x) => x != null && x !== "").map(pctP);
      }
      if (st.deriv) st.deriv.forEach((x) => { x.r = pct(ix(x.r)); x.alt = altP(x.alt); });
      if (st.redige) { const R = st.redige; R.consigne = pct(ix(R.consigne)); R.note = pct(ix(R.note)); R.indices = R.indices.map((x) => pct(ix(x))); R.lignes.forEach((l) => { l.t = pct(ix(l.t)); }); }
      if (Array.isArray(st.tex)) st.tex.forEach((x) => { x[1] = altP(x[1]); });
      [st.pari, st.verifie].forEach((Q) => { if (Q && Q.apres && Array.isArray(Q.apres.tex)) Q.apres.tex.forEach((x) => { x[1] = altP(x[1]); }); });
      pctOpts(st.pari);
      pctOpts(st.verifie);
      if (typeof st.html === "function") { const f = st.html; st.html = () => pct(f()); }
    });

    /* ---------- Fiches de mots (aucune ne dévoile la question de l'étape ni de la suivante) ---------- */
    const mots = {
      quotient: {
        t: "quotient de réaction",
        d: "Grandeur sans unité, notée <i>Q</i><sub>r</sub>, associée à l’équation d’une réaction dans un état donné du système : produit des concentrations des produits, chacune élevée à la puissance de son coefficient stœchiométrique, sur celui des réactifs ; ni le solvant ni les solides n’y figurent. Dans l’état initial, on le note <i>Q</i><sub>r,i</sub>.",
      },
      constante: {
        t: "constante d’équilibre",
        d: "Valeur prise par le quotient de réaction à l’état d’équilibre du système : <i>Q</i><sub>r,éq</sub> = <i>K</i>. Elle ne dépend que de l’équation de la réaction et de la température.",
      },
      critere: {
        t: "critère d’évolution spontanée",
        d: "Au cours du temps, la valeur du quotient de réaction <i>Q</i><sub>r</sub> tend vers la constante d’équilibre <i>K</i>. Si <i>Q</i><sub>r,i</sub> &lt; <i>K</i>, le système évolue dans le sens direct (1) ; si <i>Q</i><sub>r,i</sub> &gt; <i>K</i>, dans le sens inverse (2) ; si <i>Q</i><sub>r,i</sub> = <i>K</i>, il est déjà à l’équilibre.",
      },
    };
    Object.values(mots).forEach((m) => { m.d = pct(m.d); m.t = ix(m.t); });

    /* ---------- Fin de séance : résultats, paris rappelés et renvoi piège par piège (B7) ---------- */
    const bet = (k) => {
      const st = STEPS.find((s) => s.cle === k), j = S.first[k];
      return !st || j == null ? null : !!st.pari.opts[j].juste;
    };
    function profileHTML() {
      const { phrase } = ctx.bilan();
      const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok));
      const pv = P.filter((s) => bet(s.cle) != null);
      const Q = [
        ["q1", "lire le critère dans le bon sens"],
        ["q2", "les coefficients en exposants dans Q_r,i"],
        ["q3", "le seuil du critère : K, pas 1"],
      ];
      const res = Q.map(([k]) => ctx.juste(k));
      const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");

      const bets = [];
      const b1 = bet("melange-pari"); if (b1 != null) bets.push(b1 ? "tu avais prévu que l’acide éthanoïque se formerait" : "à l’énigme, « acide benzoïque » ou « rien ne change » t’avait tenté");
      const b2 = bet("sous-k-pari"); if (b2 != null) bets.push(b2 ? "tu avais vu que Q_r monte jusqu’à K, pas jusqu’à 1" : "tu pensais que Q_r monte jusqu’à 1 ou qu’il descend");
      const b3 = bet("ajout"); if (b3 != null) bets.push(b3 ? "tu avais vu que l’espèce ajoutée ne décide pas du sens" : S.first.ajout === 0 ? "tu pensais qu’un réactif ajouté impose le sens direct" : "tu pensais qu’ajouter un réactif suffit à amener Q_r,i sur K");
      const jBac = ctx.juste("bac"); if (jBac != null) bets.push(jBac ? "au bac, tu es parti de Q_r,i" : "au bac, le premier geste (écrire Q_r,i) mérite d’être revu");

      return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/evolution-spontanee/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${pct(ix(bets.join(" ; ")))}.</p>` : ""}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div>${pct(ix(`<ol><li>Q_r renversé, solides ou exposants oubliés : l’exercice 1.</li><li>Q_r,i d’un mélange de solutions : l’exercice 2.</li><li>Seuil pris à 1, critère à l’envers : l’exercice 3.</li><li>K de deux couples : l’exercice 4.</li><li>Espèce ajoutée, dilution : l’exercice 5.</li><li>Équilibre, durée : l’exercice 6.</li><li>Un sujet du bac complet : l’exercice 7.</li></ol>`))}</div></details>`;
    }

    /* ---------- Contrôle interactif : le curseur de la quantité d'éthanoate ---------- */
    S.esSous = false; S.esSur = false; S.esCran = 3;
    const CTL = {
      n: {
        html: () => `<div class="ctl"><div class="es-cur"><label><span><i>n</i></span><input id="sl-n" type="range" min="0" max="${CRANS.length - 1}" step="1" value="${S.esCran}" aria-label="quantité d’éthanoate de sodium"><output id="so-n" for="sl-n">${nAff(CRANS[S.esCran])} mmol</output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="es-auto">Montre-moi un exemple</button></div></div><p class="ctl-note" id="es-note"></p>`,
        init() {
          const sc = scenes.echelle, sl = $("#sl-n"), out = $("#so-n"), nt = $("#es-note");
          const maj = (i, interaction) => {
            const c = clamp(Math.round(Number(i)), 0, CRANS.length - 1), v = CRANS[c], q = qrDe(melCran(v));
            S.esCran = c; sl.value = c; out.textContent = `${nAff(v)} mmol`;
            if (interaction) { if (q < K) S.esSous = true; else S.esSur = true; }
            sc.p.n3 = v; sc.p.x = 0; sc.p.qv = 1; sc.p.dom = 1; sc.p.hl = q < K ? 1 : -1; sc.p.fl = 1; sc.render();
            const fin = S.esSous && S.esSur ? `<br><b>${pct(ix("Le mélange déplace Q_r,i ; K ne bouge pas."))}</b>` : "";
            nt.innerHTML = pct(ix(`n(CH₃COO⁻) = ${nAff(v)} mmol : Q_r,i = ${qAff(q)}, K = ${kS}.<br>${S.esSous ? "✓" : "·"} sous K &nbsp; ${S.esSur ? "✓" : "·"} au-dessus de K${fin}`));
            ctx.majNav();
          };
          sl.addEventListener("input", () => { ctx.stop(); maj(sl.value, true); });
          $("#es-auto").addEventListener("click", async () => {
            ctx.stop();
            maj(0, true); await ctx.tween(sc, { n3: CRANS[0] }, 450);
            maj(CRANS.length - 1, true); await ctx.tween(sc, { n3: CRANS[CRANS.length - 1] }, 550);
          });
          maj(S.esCran, false);
        },
      },
    };

    const surSaut = (e) => {
      const b = e.target.closest && e.target.closest("[data-aller]");
      if (!b || !root.contains(b)) return;
      const i = STEPS.findIndex((s) => s.cle === b.dataset.aller);
      if (i >= 0) { e.preventDefault(); ctx.aller(i); }
    };
    root.addEventListener("click", surSaut);

    return {
      BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
      reset() { S.esSous = false; S.esSur = false; S.esCran = 3; },
      plain: (s) => s.replace(/ ?%/g, " pour cent").replace(/⇄/g, " double flèche ").replace(/⇌/g, " double flèche ").replace(/→/g, " flèche "),
      demonter() { root.removeEventListener("click", surSaut); },
    };
  });
}
