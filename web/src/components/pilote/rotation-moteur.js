/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La rotation autour d'un axe fixe », V3 (plan : docs/refonte/specs/rotation.md).
 *
 * Neuf parties, 33 écrans : l'énigme (deux cylindres, la même charge), le moment d'une force, décrire la rotation, ce qui fait
 * tourner, ce qui résiste, la rotation uniformément variée, la charge et la poulie, quatre sujets du bac (PC 2024 N, SM 2024 N,
 * SM 2022 R, PC 2011 R), le bilan. Filières SM et PC.
 *
 * Suite de la leçon « lois-de-newton » : mêmes lois, mêmes flèches. Les scènes vivent dans rotation-scenes-{a,b}.js, les données
 * sourcées et les calculs dans rotation-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur, θ̇ et θ̈ (rendus par KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./rotation-autrement";
import { outilsDessin } from "./lois-de-newton-dessin";
import {
  fr, sciF, outilsMvt, G, accCharge, SAV, SAV_M, SAV_Q, ENI, TPP, TPP_A, TPP_0, TPP_I, ACC, ACC_N, ACC_V, RFD, RFD_A, RFD_0, RFD_S,
  TRS, TRS_R, TRS_N, RAP, RAP_A, RAP_0, RAP_I, REG, reussi, P24, S24, S22, P11,
} from "./rotation-outils";
import { scenesA } from "./rotation-scenes-a";
import { scenesB } from "./rotation-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uw = "rad·s⁻¹", ua = "rad·s⁻²", um = "m·s⁻²", uJ = "kg·m²", uM = "N·m";
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const tn = (x, d) => fr(x, d).replace(",", "{,}");
  const sc = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}");   // texte de scène : exposants en balisage

  const FIN = [
    ["*v* = *R*·*θ̇* ; *a*_{T} = *R*·*θ̈* ; *a*_{N} = *R*·*θ̇*²", "un angle pour tout le solide, une vitesse pour chaque point"],
    ["Moment = force × distance", "distance de l’axe à la droite de la force"],
    ["*J*_{Δ}, en kg·m²", "chaque masse compte avec le carré de sa distance à l’axe"],
    ["Σ*M*_{Δ} = *J*_{Δ}·*θ̈*", "un sens positif, puis les moments avec leur signe"],
    ["*θ* = ½·*θ̈*·*t*² + *θ̇*_{0}·*t* + *θ*_{0}", "si les moments sont constants ; un tour vaut 2π rad"],
    ["Charge et poulie : deux solides, deux lois", "la tension relie les deux ; elle n’est pas le poids"],
    ["*a* = *R*·*θ̈*", "le fil ne glisse pas : la dernière égalité, qui ferme le calcul"],
  ];

  scenesA(ctx, O, outilsDessin(ctx));
  scenesB(ctx, O, FIN);

  /* ---------- écritures pour le panneau : *x* italique, *a⃗* vecteur (KaTeX), _{…} indice, ^{…} exposant ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const subTex = (s) => (/^[A-Za-z0-9]$/.test(s) ? s : /^[A-Za-z]{2,}$/.test(s) ? `\\mathrm{${s}}` : s.replace(/→/g, "\\to "));
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vec = [];
    return p
      .replace(/_(?!\{)([A-Za-z0-9]+)/g, "_{$1}")
      .replace(/\*?θ([\u0307\u0308])\*?(?:_\{([^}]*)\})?/g, (m, d, sub) => { vec.push(mathe(`${d === "\u0308" ? "\\ddot" : "\\dot"}{\\theta}${sub ? `_{${sub}}` : ""}`, `θ${d}${sub ? `<sub>${sub}</sub>` : ""}`)); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/𝓜/g, () => { vec.push(mathe("\\mathcal{M}", "ℳ")); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/(\*?)([A-Za-z])⃗(\*?)/g, (m, a, l, b) => (a || b ? m : `*${l}⃗*`))
      .replace(/\*([A-Za-z])⃗\*(?:_\{([^}]*)\})?/g, (m, l, sub) => { vec.push(mathe(`\\vec{${l}}${sub ? `_{${subTex(sub)}}` : ""}`, `${l}⃗${sub ? `<sub>${sub}</sub>` : ""}`)); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/0⃗/g, () => { vec.push(mathe("\\vec{0}", "0⃗")); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/\u0001(\d+)\u0002/g, (m, k) => vec[Number(k)]);
  };
  const ix = (s) => (typeof s !== "string" ? s : s
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const R = (dec, o) => ({ dec, tit: "", sub: "", av: 0, tps: "0", tc: 0, w0: 0, a2: 0, J: 0, m2: 0, v: 0, at: 0, an: 0, ar: 0, mo: 0, lmo: "", fr: 0, lfr: "", F: 0, lF: "", cote: 1, monte: 0, P: 0, T: 0, Ta: 0, Tp: 0, Tpa: 0, eP: 1, kT: 0.6, Po: 0, Ro: 0, br: 0, se: 0, li: 0, pq: 0, mq: 0, ch: 0, ac: 5, ax: 0, lb: "", RN: 0, x: 0, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", rv: 0, rw: 0, tr: 1, ...o });
  const pcs = "Sujet PC", sms = "Tombé en SM", smp = "Tombé en SM · pour aller plus loin en PC";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;
  /** le temps que met la charge du plein pour descendre de 24 cm, jusqu’au bas de la scène */
  const T_ENI = Math.sqrt((2 * 0.24) / ENI.ap).toFixed(4);

  /* ---------- les 9 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Décrire la rotation", court: "Décrire" },
    { name: "Ce qui fait tourner", court: "Moment" },
    { name: "Ce qui résiste", court: "Inertie" },
    { name: "La rotation uniformément variée", court: "Régulier" },
    { name: "Une charge et une poulie", court: "Poulie" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "cylindres-pari", beat: 0, scene: "mobile", set: R("cylindres", { tps: `0;${T_ENI}`, tit: "Deux cylindres, la même charge", sub: `même masse : ${fr(ENI.M, 1)} kg · même rayon : ${fr(100 * ENI.R, 0)} cm` }),
      text: ["Deux cylindres ont la même masse et le même rayon. L’un est plein. L’autre est creux : toute sa matière est au bord.", `Sur chacun, un fil enroulé porte la même charge de ${fr(ENI.m, 1)} kg. On lâche tout au même instant.`],
      pari: {
        label: "Arrive en bas la première…", tranche: "retour",
        reveal: [{ p: { av: 1 }, d: 2600, w: 300 }],
        ...BET([
          ["la charge du cylindre plein", "C’est bien elle. Reste à savoir pourquoi.", 1],
          ["la charge du cylindre creux", "Non : elle reste derrière. Tu l’expliqueras à la fin de la leçon."],
          ["aucune, elles arrivent ensemble", "Non. Même masse, même rayon, même charge, et pourtant un écart. Tu l’expliqueras à la fin de la leçon."],
        ]),
        apres: { html: "<p>La scène est au ralenti. Les deux mouvements sont calculés, et l’écart est à l’échelle.</p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-moment", beat: 1, scene: "mobile", set: R("cle", { tit: "Une clé et son écrou", sub: "vus de face" }), sujet: "le moment d’une force",
      text: ["Pour expliquer cet écart, il faut mesurer ce qui fait tourner. Une force appliquée loin d’un axe peut faire tourner. On mesure cet effet par son moment.", `Ici, la force est perpendiculaire à la clé : ${fr(SAV.F, 0)} N, à ${fr(SAV.d, 2)} m de l’axe.`],
      verifie: {
        label: "Son moment vaut…",
        ...VF([
          [`${fr(SAV_M, 0)} ${uM}`, true, `Oui : ${fr(SAV.F, 0)} × ${fr(SAV.d, 2)}.`],
          [`${fr(SAV_Q, 0)} ${uM}`, false, "Tu as divisé la force par la distance.", "L’unité est N·m : quelle opération fait-on entre des newtons et des mètres ?"],
          [`${fr(SAV.F, 0)} ${uM}`, false, "Tu as donné la force seule. La distance à l’axe compte aussi.", "Quelles sont les deux données de l’énoncé ?"],
        ]),
        apres: { tex: [[tx`M_\Delta=F\times d`, "M_Δ = F × d"]], html: "<p>*d* est la distance entre l’axe et la droite de la force. Un moment se compte en newtons-mètres.</p>" },
      } },

    /* ===== 2. Décrire la rotation ===== */
    { cle: "deux-points", beat: 2, scene: "mobile", set: R("point", { m2: 1, a2: 1.7, tps: "0;1", tit: "Deux points d’un disque", sub: "M au bord, M′ à mi-rayon" }), sujet: "ce que les points d’un solide en rotation ont en commun",
      text: ["Un disque tourne autour de son axe. On suit deux de ses points pendant une seconde."],
      pari: {
        label: "M et M′ ont en commun…",
        reveal: [{ p: { ar: 1 }, d: 300 }, { p: { av: 1 }, d: 2200 }],
        ...VF([
          ["l’angle balayé", true, "Oui : le disque est rigide, il tourne d’un bloc."],
          ["la distance parcourue", false, "M suit un cercle deux fois plus grand : son arc est plus long.", "Compare les deux cercles : ont-ils la même longueur ?"],
          ["la vitesse en m·s⁻¹", false, "Dans la même durée, M parcourt un arc plus long : il va plus vite.", "Lequel des deux points fait le plus de chemin ?"],
        ]),
        apres: { tex: [[tx`s=R\,\theta\qquad v=R\,\dot\theta`, "s = R·θ et v = R·θ̇"]], html: "<p>*R* est la distance du point à l’axe, *s* l’arc parcouru.</p><p>Un seul angle repère tout le solide : son [[abscisse]] *θ*, en radians. La vitesse angulaire θ̇ est la dérivée de *θ*.</p>" },
      } },
    { cle: "theta-pp", beat: 2, scene: "courbe", set: C("pente", { tit: "La vitesse angulaire augmente", sub: "de façon régulière" }), sujet: "calculer une accélération angulaire",
      text: ["L’accélération angulaire θ̈ dit de combien θ̇ change chaque seconde.", `Ici, θ̇ passe de ${fr(TPP.w1, 1)} à ${fr(TPP.w2, 1)} ${uw} en ${fr(TPP.t, 1)} s.`],
      pari: {
        label: ix("θ̈ = ?"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [`${fr(TPP_A, 1)} ${ua}`, true, `Oui : (${fr(TPP.w2, 1)} − ${fr(TPP.w1, 1)}) / ${fr(TPP.t, 1)}.`],
          [`${fr(TPP_0, 1)} ${ua}`, false, "Tu as compté comme si le disque partait de l’arrêt.", "De combien θ̇ a-t-elle augmenté, exactement ?"],
          [`${fr(TPP_I, 2)} ${ua}`, false, "Tu as divisé la durée par la variation : c’est l’inverse.", "Combien gagne-t-on en une seule seconde ?"],
        ]),
        apres: { html: `<p>L’unité se lit dans la phrase : des ${uw} gagnés chaque seconde, donc des ${ua}.</p>` },
      } },
    { cle: "acceleration", beat: 2, scene: "mobile", set: R("point", { v: 1, w0: 1, tps: "0.75", tit: "L’accélération du point M", sub: "M est sur le bord du disque" }), sujet: "les deux composantes de l’accélération d’un point",
      text: ["M décrit un cercle. Tu connais déjà les deux composantes de son accélération, dans la base de Freinet.", "On remplace *v* par *R*·θ̇."],
      deriv: [
        { tex: tx`a_T=\dfrac{dv}{dt}`, alt: "a_T = dv/dt", r: "le long du mouvement" },
        { tex: tx`a_N=\dfrac{v^2}{R}`, alt: "a_N = v²/R", r: "vers l’axe" },
        { tex: tx`v=R\,\dot\theta`, alt: "v = R·θ̇", r: "*R* est constant" },
      ],
      pari: {
        label: ix("*a*_{N} = ?"),
        reveal: [{ p: { an: 1 }, d: 800 }, { p: { at: 1 }, d: 800 }],
        ...VF([
          ["*R*·θ̇^{2}", true, "Oui : *R*²·θ̇^{2}, divisé par *R*."],
          ["θ̇^{2}/*R*", false, "Tu as remplacé *v* par θ̇. Il manque *R*.", "Que vaut (*R*·θ̇)² ? Écris les deux facteurs."],
          ["*R*²·θ̇^{2}", false, "C’est *v*². Il reste à diviser.", "Dans *a*_{N}, qu’y a-t-il sous *v*² ?"],
        ]),
        apres: { tex: [[tx`a_T=R\,\ddot\theta\qquad a_N=R\,\dot\theta^{\,2}`, "a_T = R·θ̈ et a_N = R·θ̇²"]], html: "<p>θ̇ et θ̈ sont les mêmes pour tout le solide. *a*_{T} et *a*_{N} changent avec la distance à l’axe.</p>" },
      } },
    { cle: "a-calc", beat: 2, scene: "mobile", set: R("point", { v: 1, w0: 1.4, tps: "0.55;1.6", tit: "Une rotation uniforme", sub: sc(`*R* = ${fr(ACC.R, 2)} m · *θ̇* = ${fr(ACC.w, 1)} ${uw}`) }), seq: [{ p: { av: 1 }, d: 2400, w: 300 }], sujet: "l’accélération d’un point quand la rotation est uniforme",
      text: [`Le disque tourne à vitesse angulaire constante : θ̇ = ${fr(ACC.w, 1)} ${uw}. Son rayon vaut ${fr(ACC.R, 2)} m.`],
      pari: {
        label: "L’accélération de M vaut…",
        reveal: [{ p: { an: 1 }, d: 900 }],
        ...VF([
          [`${fr(ACC_N, 1)} ${um}`, true, `Oui : *a*_{N} = ${fr(ACC.R, 2)} × ${fr(ACC.w, 1)}². Elle est dirigée vers l’axe.`],
          [`0 ${um}`, false, "La valeur de la vitesse ne change pas, mais sa direction change sans arrêt.", "La flèche de la vitesse garde-t-elle la même direction ?"],
          [`${fr(ACC_V, 2)} ${um}`, false, "C’est *R*·θ̇, la vitesse de M.", "Dans *a*_{N}, quelle grandeur est au carré ?"],
        ]),
        apres: { html: "<p>Ici θ̈ = 0, donc *a*_{T} = 0. Il ne reste que *a*_{N}.</p>" },
      } },

    /* ===== 3. Ce qui fait tourner ===== */
    { cle: "ou-pousser", beat: 3, scene: "mobile", set: R("deux", { a2: 1.1, tps: "0;1.5", tit: "Deux disques identiques", sub: "la même force *F⃗*, départ arrêté" }),
      text: ["On pousse deux disques identiques avec la même force. Elle agit à mi-rayon en A, et au bord en B."],
      pari: {
        label: "Le disque démarre le plus vite…",
        reveal: [{ p: { av: 1 }, d: 2400, w: 300 }],
        ...BET([
          ["avec A", "Tu penses peut-être qu’on fait tourner plus vite en poussant près de l’axe. Regarde la scène : c’est l’inverse."],
          ["avec B", "La même force, deux fois plus loin de l’axe : deux fois plus d’effet.", 1],
          ["avec A ou B, autant", "La force est la même, mais pas sa distance à l’axe. Pense à une porte : on la pousse loin des gonds."],
        ]),
        apres: { html: "<p>Ce qui fait tourner, ce n’est pas la force seule. C’est son [[moment]] : force × distance à l’axe.</p>" },
      } },
    { cle: "axe-pari", beat: 3, scene: "mobile", set: R("charge", { P: 0, Tp: 1, Po: 1, Ro: 1, kT: 0.6, tit: "Les forces sur la poulie", sub: "le poids *P⃗*, l’axe *R⃗*, le fil *T⃗*′" }), sujet: "les forces qui ont un moment par rapport à l’axe",
      text: ["Trois forces agissent sur la poulie : le poids *P⃗* de la poulie, la réaction *R⃗* de l’axe, et la force *T⃗*′ du fil, qui tire au bord."],
      pari: {
        label: "Ont un moment par rapport à l’axe…",
        reveal: [{ p: { br: 1 }, d: 800 }],
        ...VF([
          ["le fil seul", true, "Oui : c’est la seule force dont la droite passe à côté de l’axe."],
          ["le fil et le poids", false, "Le poids s’applique au centre : sa droite passe par l’axe.", "À quelle distance de l’axe passe la droite de *P⃗* ?"],
          ["les trois forces", false, "Une force existe, mais son moment peut être nul.", "Pour chaque force, prolonge la flèche. Passe-t-elle par l’axe ?"],
        ]),
        apres: { html: "<p>Une force dont la droite passe par l’axe, ou est parallèle à l’axe, ne fait pas tourner le solide.</p>" },
      } },

    /* ===== 4. Ce qui résiste ===== */
    { cle: "inertie-pari", beat: 4, scene: "mobile", set: R("plateaux", { a2: 1.1, tps: "0;1.8", tit: "Deux plateaux légers", sub: "le même moment, départ arrêté" }),
      text: ["Un plateau léger porte quatre masses, à la même distance de l’axe. Un moment le fait démarrer.", "On recommence avec le même moment. Une fois, on double les masses. L’autre fois, on double leurs distances à l’axe."],
      pari: {
        label: "Ce qui ralentit le plus le démarrage, c’est…",
        reveal: [{ p: { av: 1 }, d: 2800, w: 300 }],
        ...BET([
          ["doubler les masses", "La masse compte, mais moins que la distance. Le plateau de gauche est parti le plus vite."],
          ["doubler les distances", "Quand la distance double, chaque masse résiste quatre fois plus.", 1],
          ["l’un ou l’autre, autant", "Les deux ralentissent, mais pas autant : le plateau de droite est resté derrière."],
        ]),
        apres: { tex: [[tx`J_\Delta=m_1r_1^{\,2}+m_2r_2^{\,2}+\dots`, "J_Δ = m₁·r₁² + m₂·r₂² + …"]], html: "<p>Ce qui résiste s’appelle le [[inertie|moment d’inertie]] *J*_{Δ}. Chaque petite masse y compte avec le carré de sa distance à l’axe. Au bac, *J*_{Δ} est donné, ou on le cherche par la dynamique.</p>" },
      } },
    { cle: "rfd", beat: 4, scene: "mobile", set: R("moteur", { mo: 1, lmo: "un moment", a2: 1.4, tps: "0;1.4", tit: "Un solide sur son axe", sub: "il part de l’arrêt" }), seq: [{ p: { av: 1 }, d: 2200, w: 300 }], sujet: "la relation fondamentale de la dynamique pour la rotation",
      text: ["Tu connais la deuxième loi de Newton. Pour la rotation, il existe une loi de même forme.", "Remplace chaque grandeur par celle qui joue le même rôle."],
      deriv: [{ tex: tx`\sum\vec F=m\,\vec a_G`, alt: "ΣF⃗ = m·a⃗_G", r: "ce qui pousse = ce qui résiste × l’accélération" }],
      pari: {
        label: "On obtient…",
        ...VF([
          ["Σ*M*_{Δ} = *J*_{Δ}·θ̈", true, "Oui : la somme des moments, le moment d’inertie, l’accélération angulaire."],
          ["Σ*F* = *J*_{Δ}·θ̈", false, "Une force seule ne dit pas si le solide tourne : il manque sa distance à l’axe.", "Qu’est-ce qui fait tourner : la force, ou son moment ?"],
          ["Σ*M*_{Δ} = *m*·θ̈", false, "La masse seule ne suffit pas : sa place compte.", "Qu’est-ce qui résistait, avec les deux plateaux ?"],
          ["Σ*F* = *m*·θ̈", false, "Tu as seulement changé l’accélération. Les deux autres grandeurs changent aussi.", "Qu’est-ce qui fait tourner ? Qu’est-ce qui résiste ?"],
        ]),
        apres: { html: `<p>C’est la relation fondamentale de la dynamique pour la rotation. On prend en général le sens du mouvement comme sens positif. Un moment qui freine compte alors en négatif.</p><p>*J*_{Δ} se mesure en ${uJ}.</p>` },
      } },
    { cle: "rfd-calc", beat: 4, scene: "mobile", set: R("moteur", { F: 1, lF: `${fr(RFD.F, 1)} N`, fr: 1, lfr: "frottement", tit: "Un fil tire au bord", sub: `*R* = ${fr(RFD.R, 2)} m · *J*_{Δ} = ${fr(RFD.J, 3)} ${uJ}` }), sujet: "calculer θ̈ avec la relation fondamentale",
      text: [`Un fil tire au bord du disque avec ${fr(RFD.F, 1)} N. Le rayon vaut ${fr(RFD.R, 2)} m, et *J*_{Δ} = ${fr(RFD.J, 3)} ${uJ}.`, `Un frottement freine le disque : son moment vaut −${fr(RFD.f, 2)} ${uM}.`],
      pari: {
        label: ix("θ̈ = ?"),
        ...VF([
          [`${fr(RFD_A, 0)} ${ua}`, true, `Oui : (${fr(RFD.F, 1)} × ${fr(RFD.R, 2)} − ${fr(RFD.f, 2)}) / ${fr(RFD.J, 3)}.`],
          [`${fr(RFD_0, 0)} ${ua}`, false, "Tu as oublié le frottement.", "Combien de moments agissent sur le disque ?"],
          [`${fr(RFD_S, 0)} ${ua}`, false, "Tu as ajouté le frottement. Il freine : son moment est négatif.", "Le frottement aide-t-il le disque à tourner ?"],
        ]),
      } },

    /* ===== 5. La rotation uniformément variée ===== */
    { cle: "sans-moment", beat: 5, scene: "mobile", set: R("moteur", { F: 1, w0: 0.5, a2: 1.1, tc: 1.6, tps: "0;1.6", tit: "Un disque tiré par un fil", sub: "aucun frottement" }), seq: [{ p: { av: 1 }, d: 1500, w: 300 }], sujet: "le mouvement quand la somme des moments est nulle",
      text: ["Le disque tourne, tiré par un fil. Le fil casse. Il n’y a aucun frottement."],
      pari: {
        label: "Après la rupture, le disque…",
        reveal: [{ p: { av: 0, tps: "0;4.8", sub: "le fil casse en route" }, d: 1 }, { p: { av: 1 }, d: 4500 }],   // d’un seul trait : le fil casse disque en marche
        ...VF([
          ["garde sa vitesse angulaire", true, "Oui : plus aucun moment, donc θ̈ = 0."],
          ["garde son accélération angulaire", false, "Sans moment, rien ne change plus sa vitesse angulaire.", "Que vaut la somme des moments, une fois le fil cassé ?"],
          ["ralentit, puis s’arrête", false, "Pour ralentir, il faut un moment qui freine. Ici, il n’y en a aucun.", "Qu’est-ce qui pourrait le freiner ?"],
        ]),
        apres: { html: "<p>Il ne faut pas de moment pour continuer à tourner. Il en faut un pour changer θ̇.</p>" },
      } },
    { cle: "mruv", beat: 5, scene: "courbe", set: C("aire", { tit: "La vitesse angulaire au cours du temps", sub: "*θ̈* est constante" }), sujet: "l’équation horaire θ(t) quand θ̈ est constante",
      text: ["Si les moments sont constants, θ̈ est constante. La rotation est dite uniformément variée.", "On cherche l’angle *θ* à l’instant *t*."],
      deriv: [{ tex: tx`\dot\theta(t)=\ddot\theta\,t+\dot\theta_0`, alt: "θ̇(t) = θ̈·t + θ̇₀", r: "θ̇_{0} : la vitesse angulaire à *t* = 0" }],
      pari: {
        label: ix("*θ*(*t*) = ?"),
        reveal: [{ p: { rv: 1 }, d: 800 }, { p: { rw: 1 }, d: 800 }],
        ...VF([
          ["½·θ̈·*t*² + θ̇_{0}·*t* + *θ*_{0}", true, "Oui. L’aire sous la droite donne l’angle parcouru : un rectangle et un triangle."],
          ["θ̈·*t*² + θ̇_{0}·*t* + *θ*_{0}", false, "Dérive ton expression : elle commence par 2·θ̈·*t*, et non par θ̈·*t*.", "Quelle fonction a pour dérivée *t* ?"],
          ["θ̈·*t* + θ̇_{0}", false, "C’est θ̇(*t*), la ligne au-dessus. On cherche l’angle, pas la vitesse angulaire.", "Pour passer de θ̇ à *θ*, faut-il dériver ou intégrer ?"],
        ]),
        apres: { html: "<p>Ce sont les équations du mouvement rectiligne uniformément varié, écrites avec des angles.</p>" },
      } },
    { cle: "tours", beat: 5, scene: "mobile", set: R("moteur", { mo: 1, lmo: "un moment constant", a2: 1.5, tps: "0;2", tit: "Compter les tours", sub: sc(`départ arrêté · *θ̈* = ${fr(TRS.a, 1)} ${ua}`) }), seq: [{ p: { av: 1 }, d: 2600, w: 300 }], sujet: "passer d’un angle à un nombre de tours",
      text: [`Le disque part de l’arrêt. Son accélération angulaire est constante : θ̈ = ${fr(TRS.a, 1)} ${ua}.`],
      pari: {
        label: `Nombre de tours en ${fr(TRS.t, 0)} s…`,
        ...VF([
          [fr(TRS_N, 0), true, `Oui : *θ* = ½ × ${fr(TRS.a, 1)} × ${fr(TRS.t, 0)}² = ${fr(TRS_R, 0)} rad. On divise par 2π : environ ${fr(TRS_N, 1)} tours.`],
          [fr(TRS_R, 0), false, "C’est l’angle, en radians. Un tour en contient plus de six.", "Combien de radians y a-t-il dans un tour ?"],
          [fr(2 * TRS_N, 0), false, "Tu as oublié le facteur ½.", "Dans l’équation horaire, quel nombre est devant θ̈ ?"],
        ]),
      } },
    { cle: "rappel", beat: 5, scene: "mobile", set: R("moteur", { mo: 1, lmo: "moteur", fr: 1, lfr: "frottement", tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "la relation fondamentale, de mémoire",
      text: ["De mémoire, sans relire la leçon.", `Un disque a un moment d’inertie de ${fr(RAP.J, 3)} ${uJ}. Le moteur exerce un moment de +${fr(RAP.m, 2)} ${uM}, le frottement un moment de −${fr(RAP.f, 2)} ${uM}.`],
      verifie: {
        label: ix("θ̈ = ?"),
        ...VF([
          [`${fr(RAP_A, 1)} ${ua}`, true, `Oui : (${fr(RAP.m, 2)} − ${fr(RAP.f, 2)}) / ${fr(RAP.J, 3)}.`],
          [`${fr(RAP_0, 0)} ${ua}`, false, "Tu as compté le moteur seul.", "Quels sont les moments qui agissent ?"],
          [`${fr(RAP_I, 2)} ${ua}`, false, "Tu as divisé dans l’autre sens.", "Si le moment moteur grandit, θ̈ doit-elle grandir ou diminuer ?"],
        ]),
      } },

    /* ===== 6. Une charge et une poulie ===== */
    { cle: "tension-pari", beat: 6, scene: "mobile", set: R("charge", { P: 1, a2: 1.9, tps: "0;1", tit: "La charge descend de plus en plus vite", sub: "le fil la retient" }), seq: [{ p: { av: 1 }, d: 2200, w: 300 }],
      text: ["Une charge est accrochée à un fil enroulé sur une poulie. On la lâche : elle descend de plus en plus vite."],
      pari: {
        label: "Pendant la descente, la tension du fil est…",
        reveal: [{ p: { Ta: 1 }, d: 900 }],
        ...BET([
          ["égale au poids", "Alors les deux forces s’annuleraient, et la charge n’accélérerait pas."],
          ["plus petite que le poids", "La charge accélère vers le bas : la force du bas l’emporte.", 1],
          ["plus grande que le poids", "Alors la charge accélérerait vers le haut. Ce serait le cas d’une charge qu’on hisse de plus en plus vite."],
        ]),
        apres: { html: "<p>La poulie n’est pas un simple renvoi : il faut la faire tourner. C’est la tension qui s’en charge, et la charge le paie en accélération.</p>" },
      } },
    { cle: "deux-lois", beat: 6, scene: "mobile", set: R("charge", { kT: 0.42, P: 1, T: 1, Tp: 1, se: 1, tit: "Deux solides, deux lois", sub: "sens positif : celui de la descente" }), sujet: "la loi de la poulie, avec la tension",
      text: ["On étudie chaque solide à part. Le fil est sans masse : il tire autant à ses deux bouts, avec la même tension *T*. La poulie tourne sans frottement."],
      deriv: [{ tex: tx`m\,g-T=m\,a`, alt: "m·g − T = m·a", r: "la charge, deuxième loi de Newton" }],
      pari: {
        label: "Pour la poulie, on écrit…",
        ...VF([
          ["*T*·*R* = *J*_{Δ}·θ̈", true, "Oui : le fil est la seule force qui a un moment."],
          ["*m*·*g*·*R* = *J*_{Δ}·θ̈", false, "Le poids de la charge agit sur la charge, pas sur la poulie.", "Quelle force touche vraiment la poulie, à son bord ?"],
          ["(*m*·*g* − *T*)·*R* = *J*_{Δ}·θ̈", false, "*m*·*g* − *T*, c’est la somme des forces sur la charge. La poulie est un autre solide.", "Quelle force touche vraiment la poulie, à son bord ?"],
        ]),
        apres: { html: "<p>Il reste une troisième relation à trouver, entre *a* et θ̈.</p>" },
      } },
    { cle: "lien", beat: 6, scene: "mobile", set: R("charge", { a2: 2, tps: "0;1", tit: "Le fil se déroule", sub: "il est inextensible et ne glisse pas" }), sujet: "le lien entre l’accélération de la charge et θ̈",
      text: ["Le fil est inextensible, et il ne glisse pas sur la poulie. La charge et le bord de la poulie avancent donc de la même longueur."],
      pari: {
        label: "On en déduit…",
        reveal: [{ p: { li: 1 }, d: 100 }, { p: { av: 1 }, d: 2400 }],
        ...VF([
          ["*a* = *R*·θ̈", true, "Oui : le même chemin à chaque instant. *a* est donc l’accélération *a*_{T} du bord."],
          ["*a* = θ̈", false, "*a* est en m·s⁻², θ̈ en rad·s⁻². Il manque une longueur entre les deux.", "Quelle est la longueur de l’arc, pour un angle *θ* ?"],
          ["*a* = θ̈/*R*", false, "Pour le même angle, une grande poulie déroule plus de fil, pas moins.", "Double le rayon, pour le même angle : la charge descend-elle plus ou moins ?"],
        ]),
      } },
    { cle: "acc", beat: 6, scene: "mobile", set: R("charge", { kT: 0.42, P: 1, T: 1, Tp: 1, se: 1, tit: "Trois équations, trois inconnues", sub: "on cherche *a*" }), sujet: "l’accélération d’une charge pendue à une poulie",
      text: ["On remplace θ̈ par *a*/*R* dans la loi de la poulie, puis *T* dans celle de la charge.", "Rassemble les termes en *a* du même côté."],
      deriv: [
        { tex: tx`T=\dfrac{J_\Delta\,a}{R^2}`, alt: "T = J_Δ·a/R²", r: "la poulie" },
        { tex: tx`m\,g-\dfrac{J_\Delta\,a}{R^2}=m\,a`, alt: "m·g − J_Δ·a/R² = m·a", r: "la charge" },
      ],
      pari: {
        label: ix("*a* = ?"),
        ...VF([
          ["*m*·*g* / (*m* + *J*_{Δ}/*R*²)", true, "Oui : *m*·*g* = *m*·*a* + *J*_{Δ}·*a*/*R*², puis on met *a* en facteur."],
          ["*m*·*g* / (*m* − *J*_{Δ}/*R*²)", false, "En changeant de côté, le terme change de signe.", "Ajoute *J*_{Δ}·*a*/*R*² des deux côtés. Qu’obtiens-tu à droite ?"],
          ["(*m*·*g* − *J*_{Δ}/*R*²) / *m*", false, "Le facteur *a* a disparu du terme *J*_{Δ}·*a*/*R*².", "Combien de termes contiennent *a* ? Rassemble-les d’abord."],
        ]),
        apres: { html: "<p>Une poulie sans inertie donnerait *a* = *g* : une chute libre. Plus *J*_{Δ} est grand, plus *a* est petite.</p>" },
      } },
    { cle: "deux-reglages", beat: 6, scene: "mobile", set: R("charge", { ch: 6, ac: accCharge(REG.m[3], REG.J[0], REG.R), tit: "Une position tous les 0,05 s", sub: `*R* = ${fr(REG.R, 2)} m` }), ctl: "reglages",
      need: () => !!S.roCib, needLabel: `Obtiens a = ${fr(REG.cible, 1)} m·s⁻²`, sujet: "ce qui fixe l’accélération : m et J_Δ",
      text: [`Trouve un réglage qui donne *a* = ${fr(REG.cible, 1)} ${um}, la moitié de *g*.`, "Compare alors les deux masses affichées. Il y a plusieurs solutions."] },

    /* ===== 7. Au bac ===== */
    { cle: "pc24-a", beat: 7, scene: "mobile", tag: pcs, set: R("treuil", { x: 1, mo: 1, lmo: "moteur", a2: 1.5, tps: "0;1.6", tit: "PC 2024 N, figure 3", sub: "un cylindre moteur tire une charge" }), sujet: "tirer θ̈ d’une équation horaire",
      text: [`Un cylindre de rayon r = ${fr(100 * P24.r, 0)} cm enroule un câble. Le câble tire une charge (C) sur un plan incliné, sans frottement.`, "« L'équation horaire du mouvement d'un point du cylindre […] s'écrit : *θ*(*t*) = 20*t*² avec *θ* en rad et *t* en s. »"],
      pari: {
        label: ix("θ̈ = ?"),
        reveal: [{ p: { av: 1 }, d: 2600, w: 200 }],
        ...VF([
          [`${fr(P24.tpp, 0)} ${ua}`, true, "Oui : on dérive deux fois. θ̇ = 40·*t*, puis θ̈ = 40."],
          [`${fr(P24.k, 0)} ${ua}`, false, "20 est le nombre devant *t*², c’est-à-dire ½·θ̈.", "Compare avec ½·θ̈·*t*². Que vaut ½·θ̈ ?"],
          [`40·*t* ${ua}`, false, "C’est θ̇, la première dérivée. Il faut dériver encore une fois.", "Combien de fois dérive-t-on *θ* pour obtenir θ̈ ?"],
          [`20·*t* ${ua}`, false, "La dérivée de *t*² est 2·*t*, et il faut dériver deux fois.", "Que vaut la dérivée de *t*² ?"],
        ]),
        apres: { html: `<p>Question 1-1 (${pts(P24.bareme[0])} pt) : « Vérifier que l'accélération du mouvement de G est : a_{G} = 4 m.s⁻². » Le câble ne glisse pas : a_{G} = r·θ̈ = ${fr(P24.r, 2)} × ${fr(P24.tpp, 0)}.</p><p>Question 1-2 (${pts(P24.bareme[1])} pt) : la distance *d* parcourue en deux secondes vaut r·*θ*(2) = ${fr(P24.r, 2)} × ${fr(P24.k * 4, 0)} = ${fr(P24.d, 0)} m.</p>` },
      } },
    { cle: "pc24-geste", beat: 7, scene: "mobile", tag: pcs, set: R("treuil", { x: 1, mo: 1, lmo: "moteur", tit: "PC 2024 N, figure 3", sub: "le premier geste" }), sujet: "par où commencer quand deux solides sont liés",
      text: ["La question 2 demande le moment 𝓜 du couple moteur qui agit sur le cylindre.", "Avant de calculer, demande-toi ce qui te manque."],
      pari: {
        label: ix("La loi du cylindre donne 𝓜, à condition de connaître d’abord…"),
        ...VF([
          ["la tension du câble", true, "Oui : le câble retient le cylindre, avec un moment qui s’oppose à 𝓜."],
          ["la masse du cylindre", false, "Dans une rotation, c’est *J*_{Δ} qui résiste, et l’énoncé le donne.", "Quelle grandeur remplace la masse dans une rotation ?"],
          ["le poids de la charge", false, "Le poids de la charge agit sur la charge. Le cylindre, lui, est tiré par le câble.", "Qu’est-ce qui touche vraiment le cylindre ?"],
        ]),
        apres: { html: "<p>Cette tension agit aussi sur la charge. Le premier geste est donc d’écrire la loi de la charge.</p>" },
      } },
    { cle: "pc24-b", beat: 7, scene: "mobile", tag: pcs, set: R("treuil", { x: 1, tit: "PC 2024 N, figure 3", sub: `m = ${fr(P24.m, 0)} kg · α = ${fr(P24.al, 0)}° · g = ${fr(G, 0)} m.s^{−2}` }), seq: [{ p: { P: 1, RN: 1, T: 1 }, d: 900, w: 300 }], sujet: "la deuxième loi de Newton pour une charge tirée sur une pente",
      text: ["La charge monte de plus en plus vite. L’axe *x* suit la pente, vers le haut.", "On projette la deuxième loi de Newton sur cet axe."],
      pari: {
        label: "Pour la charge, on obtient…",
        ...VF([
          ["T − m·g·sin α = m·a_{G}", true, "Oui : le câble tire vers le haut de la pente, le poids tire vers le bas."],
          ["T + m·g·sin α = m·a_{G}", false, "Le poids n’aide pas la charge à monter.", "Vers où le poids entraîne-t-il la charge, le long de la pente ?"],
          ["T = m·a_{G}", false, "Il manque une force le long de la pente.", "Si on lâchait le câble, la charge resterait-elle en place ?"],
        ]),
        apres: {
          tex: [
            [tx`T=m\,a_G+m\,g\sin\alpha`, "T = m·a_G + m·g·sin α"],
            [tx`\mathcal M-T\,r=J_\Delta\,\dfrac{a_G}{r}`, "ℳ − T·r = J_Δ·a_G/r"],
            [tx`\mathcal M=\dfrac{a_G}{r}\left(J_\Delta+m\,r^2\right)+m\,g\,r\sin\alpha`, "ℳ = (a_G/r)·(J_Δ + m·r²) + m·g·r·sin α"],
          ],
          html: `<p>La charge, le cylindre, puis *T* remplacée : c’est l’expression que la question 2 (${pts(P24.bareme[2])} pt) demande de montrer. Avec J_{Δ} = 2.10⁻² kg.m², 𝓜 ≈ ${fr(P24.Mo, 0)} N.m.</p>`,
        },
      } },
    { cle: "sm24-a", beat: 7, scene: "courbe", tag: sms, set: C("sm24", { tit: "SM 2024 N, figure 2", sub: "la poulie d’une charge qui descend" }), sujet: "exploiter la droite θ̇(t)",
      text: ["Un fil enroulé sur une poulie porte un corps (S). La figure donne la vitesse angulaire de la poulie.", "La droite se prolonge jusqu’à *t*_{1} = 3 s."],
      pari: {
        label: ix(`À *t*_{1} = 3 s, θ̇ vaut…`),
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          [`${fr(S24.w1, 0)} ${uw}`, true, `Oui : la pente vaut 16/0,4 = ${fr(S24.tpp, 0)}, et θ̇ = ${fr(S24.tpp, 0)} × 3 + ${fr(S24.w0, 0)}.`],
          [`${fr(S24.f0, 0)} ${uw}`, false, "Tu as oublié que la droite ne part pas de zéro.", "Que vaut θ̇ à *t* = 0 ?"],
          [`${fr(S24.fz, 0)} ${uw}`, false, "Tu as divisé une valeur lue par la durée. La pente est une variation divisée par une durée.", "Entre 0 et 0,4 s, de combien θ̇ augmente-t-elle ?"],
        ]),
        apres: { html: `<p>Question 1-1 (${pts(S24.bareme[0])} pt) : « Déterminer, en justifiant votre réponse, la nature du mouvement de la poulie (P) et calculer son accélération angulaire θ̈ . »</p><p>θ̇ est une fonction affine de *t*, donc θ̈ est constante : la rotation est uniformément variée, et accélérée. θ̈ = ${fr(S24.tpp, 0)} ${ua}.</p>` },
      } },
    { cle: "sm24-b", beat: 7, scene: "mobile", tag: sms, set: R("charge", { cote: -1, mq: 1, a2: -1.9, tps: "1", tit: "SM 2024 N, figure 1", sub: `r = ${fr(100 * S24.r, 0)} cm` }), sujet: "l’accélération normale d’un point de la poulie",
      text: [`M est un point du bord de la poulie, de rayon r = ${fr(100 * S24.r, 0)} cm. À *t*_{1} = 3 s, θ̇ = ${fr(S24.w1, 0)} ${uw}.`, `Question 1-2 (${pts(S24.bareme[1])} pt) : « Calculer, à l'instant t_{1} = 3s , la valeur de l'accélération tangentielle a_{t} et celle de l'accélération normale a_{n} du mouvement de M. »`],
      pari: {
        label: ix("a_{n} = ?"),
        ...VF([
          [`${fr(S24.an, 0)} ${um}`, true, `Oui : r·θ̇^{2} = ${fr(S24.r, 2)} × ${fr(S24.w1, 0)}².`],
          [`${fr(S24.v, 1)} ${um}`, false, "C’est r·θ̇, la vitesse de M.", "a_{n} est notre *a*_{N}. Quelle grandeur y est au carré ?"],
          [`${fr(S24.at, 1)} ${um}`, false, "C’est a_{t} = r·θ̈, l’autre composante.", "Laquelle des deux composantes dépend de θ̇ ?"],
        ]),
        apres: { html: `<p>a_{t} = r·θ̈ = ${fr(S24.r, 2)} × ${fr(S24.tpp, 0)} = ${fr(S24.at, 1)} ${um}. Le fil ne glisse pas : c’est aussi l’accélération du corps (S).</p>` },
      } },
    { cle: "sm24-c", beat: 7, scene: "mobile", tag: sms, set: R("charge", { cote: -1, ax: 1, P: 1, a2: -1, tps: "0;1", tit: "SM 2024 N, figure 1", sub: `m = ${fr(1000 * S24.m, 0)} g · g = ${fr(G, 0)} m.s^{−2}` }), sujet: "la tension du fil, par la deuxième loi de Newton",
      text: [`Le corps (S) a une masse de ${fr(1000 * S24.m, 0)} g. Il descend, et son accélération vaut ${fr(S24.at, 1)} ${um}.`, "Pour trouver *J*_{Δ}, on cherche d’abord la tension du fil."],
      deriv: [{ tex: tx`m\,g-T=m\,a`, alt: "m·g − T = m·a", r: "à toi : isole *T*" }],
      pari: {
        label: ix("*T* = ?"),
        reveal: [{ p: { Ta: 1, kT: S24.T / S24.P }, d: 900 }],
        ...VF([
          [`${fr(S24.T, 2)} N`, true, `Oui : ${fr(S24.m, 2)} × (${fr(G, 0)} − ${fr(S24.at, 1)}).`],
          [`${fr(S24.P, 1)} N`, false, "C’est le poids. Avec *T* = *P*, le corps n’accélérerait pas.", "Vers où est l’accélération ? Quelle force doit l’emporter ?"],
          [`${fr(S24.Tf, 1)} N`, false, "Avec cette tension, le corps accélérerait vers le haut.", "Dans *m*·*g* − *T* = *m*·*a*, isole *T* pas à pas."],
        ]),
        apres: { tex: [[tx`J_\Delta=\dfrac{T\,r}{\ddot\theta}=\dfrac{${tn(S24.T, 2)}\times ${tn(S24.r, 2)}}{${fr(S24.tpp, 0)}}=10^{-3}\ \mathrm{kg\cdot m^2}`, "J_Δ = T·r/θ̈ = 10⁻³ kg·m²"]], html: `<p>C’est la question 1-3 (${pts(S24.bareme[2])} pt) : « Montrer par étude dynamique que J_{Δ} = 10⁻³ kg.m². »</p>` },
      } },
    { cle: "sm22-a", beat: 7, scene: "courbe", tag: sms, set: C("sm22", { tit: "SM 2022 R, figure 2", sub: "le cylindre part de l’arrêt" }), sujet: "un nombre de tours, à partir de la droite θ̇(t)",
      text: ["Un corps (S) descend et fait tourner un cylindre, sans frottement. La figure donne sa vitesse angulaire.", `Question 1-3 (${pts(S22.bareme[2])} pt) : « Trouver le nombre de tours effectués par le cylindre pendant les dix premières secondes (10 s) . »`],
      pari: {
        label: "Nombre de tours…",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          [fr(S22.n, 0), true, `Oui : θ̈ = ${fr(S22.tpp, 0)} ${ua}, donc *θ* = ½ × ${fr(S22.tpp, 0)} × 10² = ${fr(S22.th, 0)} rad, à diviser par 2π : environ ${fr(S22.n, 1)}.`],
          [fr(S22.th, 0), false, "C’est l’angle, en radians.", "Combien de radians dans un tour ?"],
          [fr(S22.n2, 0), false, "Tu as oublié le facteur ½.", "La vitesse angulaire est-elle la même pendant les dix secondes ?"],
        ]),
      } },
    { cle: "sm22-b", beat: 7, scene: "mobile", tag: smp, set: R("charge", { kT: 0.55, eP: 0.8, cote: -1, ax: 1, pq: 1, P: 1, T: 1, Tp: 1, se: 1, fr: 1, lfr: "air", tit: "SM 2022 R, deuxième cas", sub: "des plaques freinent le cylindre" }), sujet: "l’équation du mouvement avec la résistance de l’air",
      html: () => passer("pc11-a"),
      text: ["On fixe des plaques légères sur le cylindre. L’air exerce alors un moment −k·θ̇, qui grandit avec la vitesse angulaire.", "On remplace *T* dans la loi du cylindre."],
      deriv: [
        { tex: tx`T=m\,(g-R\,\ddot\theta)`, alt: "T = m·(g − R·θ̈)", r: "le corps (S)" },
        { tex: tx`T\,R-k\,\dot\theta=J_\Delta\,\ddot\theta`, alt: "T·R − k·θ̇ = J_Δ·θ̈", r: "le cylindre" },
      ],
      pari: {
        label: ix("m·g·R − k·θ̇ = ?"),
        ...VF([
          ["(J_{Δ} + m·R²)·θ̈", true, "Oui : le corps (S) ajoute son inertie, m·R²."],
          ["J_{Δ}·θ̈", false, "Tu as pris *T* = m·g. Le terme m·R·θ̈ a disparu.", "Développe m·(g − R·θ̈)·R. Combien de termes trouves-tu ?"],
          ["(J_{Δ} − m·R²)·θ̈", false, "Le terme −m·R²·θ̈ change de signe quand il change de côté.", "Ajoute m·R²·θ̈ des deux côtés."],
        ]),
        apres: { tex: [[tx`\dfrac{d\dot\theta}{dt}+\dfrac{1}{\tau}\,\dot\theta=A,\quad \tau=\dfrac{J_\Delta+m\,R^2}{k}`, "dθ̇/dt + (1/τ)·θ̇ = A, avec τ = (J_Δ + m·R²)/k"]], html: `<p>On divise par J_{Δ} + m·R² : c’est la forme demandée aux questions 2-1 et 2-2 (${pts(S22.bareme[3])} pt chacune). Ici, A = m·g·R/(J_{Δ} + m·R²).</p><p>θ̇/τ et dθ̇/dt ont la même dimension : τ est donc un temps.</p>` },
      } },
    { cle: "sm22-c", beat: 7, scene: "courbe", tag: smp, set: C("regime", { tr: 0, tit: "SM 2022 R, deuxième cas", sub: "la vitesse angulaire se stabilise" }), seq: [{ p: { tr: 1 }, d: 2600, w: 300 }], sujet: "la vitesse angulaire limite",
      html: () => passer("pc11-a"),
      text: ["Au bout d’un long moment, la vitesse angulaire devient constante. On la note ω.", "Sers-toi de l’équation que tu viens d’établir."],
      deriv: [{ tex: tx`m\,g\,R-k\,\dot\theta=(J_\Delta+m\,R^2)\,\ddot\theta`, alt: "m·g·R − k·θ̇ = (J_Δ + m·R²)·θ̈", r: "l’équation du mouvement" }],
      pari: {
        label: "ω = ?",
        ...VF([
          ["m·g·R / k", true, "Oui : θ̇ constante, donc θ̈ = 0. Il reste m·g·R = k·ω."],
          ["m·g·R / (J_{Δ} + m·R²)", false, "C’est θ̈ au départ, quand θ̇ = 0. On cherche la fin.", "Quand θ̇ ne change plus, que vaut θ̈ ?"],
          ["k / (J_{Δ} + m·R²)", false, "C’est 1/τ. L’intensité de la pesanteur n’y figure même pas.", "Quand θ̇ ne change plus, que vaut θ̈ ?"],
        ]),
        apres: { html: `<p>Question 2-3 (${pts(S22.bareme[5])} pt) : « Exprimer ω en fonction de m, g, R et k. » L’inertie n’y est pas : elle fixe la durée pour y arriver, pas la valeur finale.</p><p>La courbe a la forme de la tension d’un condensateur qu’on charge.</p>` },
      } },
    { cle: "pc11-a", beat: 7, scene: "mobile", tag: pcs, set: R("charge", { monte: 1, ax: 1, mo: 1, lmo: "moteur", a2: -1.7, tps: "0;1", lb: "(S_{1})", tit: "PC 2011 R, première situation", sub: "un moteur hisse un solide" }), sujet: "éliminer la tension entre les deux lois",
      text: ["Un moteur exerce sur une poulie de rayon r un moment 𝓜 constant. Un fil hisse le solide (S_{1}), de masse m_{1}. On néglige tous les frottements.", "On reporte *T* dans la loi de la poulie."],
      deriv: [
        { tex: tx`T=m_1(g+a)`, alt: "T = m₁·(g + a)", r: "le solide monte en accélérant" },
        { tex: tx`\mathcal M-T\,r=J_\Delta\,\ddot\theta`, alt: "ℳ − T·r = J_Δ·θ̈", r: "la poulie" },
      ],
      pari: {
        label: ix("𝓜 − m_{1}·(g + a)·r = ?"),
        reveal: [{ p: { av: 1 }, d: 2400, w: 200 }],
        ...VF([
          ["J_{Δ}·a/r", true, "Oui : le fil ne glisse pas, donc θ̈ = a/r."],
          ["J_{Δ}·a", false, "θ̈ et a ne sont pas la même grandeur : le rayon les relie.", "Quelle relation y a-t-il entre a, r et θ̈ ?"],
          ["J_{Δ}·a·r", false, "Tu as pris θ̈ = a·r. C’est a qui vaut r·θ̈.", "Dans a = r·θ̈, isole θ̈."],
        ]),
        apres: { tex: [[tx`a_{G_1}=\dfrac{\mathcal M\,r-m_1\,g\,r^2}{m_1\,r^2+J_\Delta}`, "a_G1 = (ℳ·r − m₁·g·r²)/(m₁·r² + J_Δ)"]], html: `<p>On multiplie par r, puis on met a en facteur : c’est l’expression que la question 1-1 (${pts(P11.bareme[0])} pt) demande de montrer.</p>` },
      } },
    { cle: "pc11-b", beat: 7, scene: "mobile", tag: pcs, set: R("charge", { monte: 1, ax: 1, mo: 1, lmo: `${fr(P11.Mo, 1)} N.m`, lb: "50 kg", P: 1, tit: "PC 2011 R, première situation", sub: `r = ${fr(100 * P11.r, 0)} cm · g = ${fr(G, 0)} m.s^{−2}` }), sujet: "trouver un moment d’inertie à partir du mouvement",
      text: [`Données : m_{1} = ${fr(P11.m, 0)} kg, r = ${fr(100 * P11.r, 0)} cm, 𝓜 = ${fr(P11.Mo, 1)} N.m, g = ${fr(G, 0)} m.s⁻².`, `Question 1-2 (${pts(P11.bareme[1])} pt) : « L'étude Expérimentale du mouvement de G_{1}, a permis d'établir l'équation horaire z = 0,2.t², avec z en mètre et t en seconde. Déterminer le moment d'inertie J_{Δ}. »`],
      deriv: [{ tex: tx`\mathcal M-m_1(g+a)\,r=J_\Delta\,\dfrac{a}{r}`, alt: "ℳ − m₁·(g + a)·r = J_Δ·a/r", r: "à toi : d’abord a, puis J_{Δ}" }],
      pari: {
        label: ix("J_{Δ} = ?"),
        reveal: [{ p: { T: 1, kT: P11.T / (P11.m * G) }, d: 900 }],
        ...VF([
          [`${fr(P11.J, 2)} ${uJ}`, true, `Oui : a = ${fr(P11.a, 1)} ${um}, T = ${fr(P11.T, 0)} N, et (104,2 − 104) × 0,2 / 0,4.`],
          [`${fr(P11.fa, 1)} ${uJ}`, false, "Tu as pris a = 0,2. C’est ½·a qui est devant t².", "Dérive z deux fois. Que vaut a ?"],
          [`${fr(P11.fo, 2)} ${uJ}`, false, "Tu as pris θ̈ = a. Il manque le rayon.", "Quelle relation y a-t-il entre a, r et θ̈ ?"],
        ]),
        apres: { html: "<p>Garde toutes les décimales : 104,2 et 104 sont presque égaux, et le résultat vient de leur différence.</p><p>Ici, la charge accélère vers le haut. La tension dépasse donc le poids.</p>" },
      } },
    { cle: "bac-redige", beat: 7, scene: "mobile", tag: sms, set: R("charge", { cote: -1, tit: "SM 2022 R, premier cas", sub: `*m* = ${fr(S22.m, 1)} kg · R = ${fr(100 * S22.R, 0)} cm` }), sujet: "rédiger le calcul d’un moment d’inertie",
      text: [`Le sujet SM de 2022, rattrapage, une question neuve. Un corps (S), de masse *m* = ${fr(S22.m, 1)} kg, descend et fait tourner un cylindre de rayon R = ${fr(100 * S22.R, 0)} cm. Le fil, inextensible et de masse négligeable, ne glisse pas. Aucun frottement ; g = ${fr(G, 0)} m.s⁻².`,
        "« La courbe de la figure 2 représente l’évolution temporelle de la vitesse angulaire θ̇(t) = dθ/dt du mouvement du cylindre. Trouver la valeur de J_{Δ} . »",
        `On a trouvé sur cette courbe θ̈ = ${fr(S22.tpp, 0)} ${ua}.`],
      redige: { sur: 0.5, consigne: "Prends une feuille. Écris ta réponse comme au bac : l’expression littérale d’abord, puis la valeur. Ensuite, on compare.",
        indices: ["Deux solides, deux lois : une pour le corps (S) qui descend, une pour le cylindre qui tourne.", "Le fil ne glisse pas : relie *a* à θ̈, puis élimine la tension *T* entre les deux lois."],
        lignes: [
          { t: "J’ai écrit la loi du corps (S), sur l’axe vers le bas : *m*·g − *T* = *m*·*a*.", p: 0.125 },
          { t: "J’ai écrit la loi du cylindre : *T*·R = J_{Δ}·θ̈, avec *a* = R·θ̈.", p: 0.125 },
          { t: "J’ai l’expression littérale : J_{Δ} = *m*·R·(g − R·θ̈)/θ̈.", p: 0.125 },
          { t: `J’ai la valeur avec son unité : J_{Δ} = ${sciF(S22.J, 2)} kg·m².`, p: 0.125 },
        ],
        note: "Le sujet compte 0,5 point pour cette question. Le partage ligne par ligne est le nôtre. Au bac, l’expression de θ̈ était la question d’avant : partir de θ̈ = *m*·g·R/(J_{Δ} + *m*·R²) vaut les deux premières lignes. Calculer d’abord *T*, puis J_{Δ} = *T*·R/θ̈, vaut la ligne 3." } },

    /* ===== 8. Retour et bilan ===== */
    { cle: "retour", beat: 8, scene: "mobile", set: R("cylindres", { J: 1, tps: `0;${T_ENI}`, tit: "Retour à l’énigme", sub: `cylindres : ${fr(ENI.M, 1)} kg, ${fr(100 * ENI.R, 0)} cm` }), sujet: "l’accélération de la charge selon la place de la matière",
      text: [`La charge a une masse *m* = ${fr(ENI.m, 1)} kg, et *R* = ${fr(ENI.R, 2)} m. Le moment d’inertie de chaque cylindre est écrit dessous. Aucun frottement.`, "Calcule l’accélération de la charge du cylindre creux."],
      deriv: [{ tex: tx`a=\dfrac{m\,g}{m+\dfrac{J_\Delta}{R^2}}`, alt: "a = m·g/(m + J_Δ/R²)", r: "avec *g* = 10 m·s⁻²" }],
      pari: {
        label: ix("Pour le creux, *a* = ?"),
        reveal: [{ p: { J: 2, av: 1 }, d: 2600, w: 200 }],
        ...VF([
          [`${fr(ENI.ac, 1)} ${um}`, true, `Oui : *J*_{Δ}/*R*² = ${fr(ENI.Jc / ENI.R ** 2, 1)} kg, donc *a* = 10 / 3.`],
          [`${fr(ENI.ap, 1)} ${um}`, false, "C’est l’accélération avec l’autre cylindre, le plein.", "Quel moment d’inertie faut-il prendre pour le creux ?"],
          [`${fr(G, 0)} ${um}`, false, "Ce serait une chute libre : le cylindre n’aurait aucune inertie.", "Que faut-il ajouter à *m* sous la barre de fraction ?"],
        ]),
        apres: { html: "<p>Dans le creux, toute la matière est loin de l’axe : *J*_{Δ} = *M*·*R*², au lieu de ½·*M*·*R*² pour le plein. Le creux résiste deux fois plus, et sa charge descend moins vite.</p><p class=\"say fort\">À masse égale, c’est la place de la matière qui décide.</p>" },
      } },
    { cle: "fin", beat: 8, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* la scène `mobile` saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene === "mobile" && st.d == null) st.d = 1; });

  /** une égalité courte ne se coupe pas ; une longue se coupe devant « = », ou devant une opération si le morceau reste long */
  const souder = (s) => s.replace(/(>|[^\s<]) ([=≈×÷+−/]) (?=\S)/g, "$1\u00a0$2\u00a0").split(/ (?![^<]*>)/).map((mot) => {
    const long = (x) => x.replace(/<[^>]*>/g, "").length;
    if (long(mot) <= 24) {      // une lettre posée en formule (θ̈) se détacherait de son « = » malgré l'espace insécable
      const o = (mot.match(/<(?!\/|wbr|br)[^>]*>/g) || []).length, f = (mot.match(/<\//g) || []).length;
      return /\u00a0[=≈×÷+−/]\u00a0/.test(mot) && o === f && !/<\/?(p|div)\b/.test(mot) ? `<span class="ro-nc">${mot}</span>` : mot;
    }
    return mot.split(/(?=\u00a0[=≈]\u00a0)/).map((m) => (long(m) <= 30 ? m : m.replace(/\u00a0([×÷+−])\u00a0/g, "\u00a0<wbr>$1\u00a0"))).join("").replace(/\u00a0([=≈])\u00a0/g, "\u00a0<wbr>$1\u00a0");
  }).join(" ");
  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? souder(s.replace(/<i>J<\/i>/g, "<i class=\"ro-j\">J</i>").replace(/<i>T<\/i> /g, "<i class=\"ro-t\">T</i> ").replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (rad·s⁻¹|rad·s⁻²|m·s⁻¹|m·s⁻²|kg·m²|N·m|m\.s⁻²|tours|rad|cm|kg|g|m|s|N|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2"))
    : s);
  const pctP = (p) => (typeof p === "string" ? pct(ix(p)) : p && typeof p === "object" ? { ...p, t: pct(ix(p.t)) } : p);
  const pctOpts = (P) => {
    if (!P) return;
    if (P.opts) P.opts.forEach((o) => { o.t = pct(o.t); o.fb = pct(o.fb); o.indice = pct(o.indice); });
    if (P.label) P.label = `<span>${pct(ix(P.label))}</span>`;
    if (P.apres) {
      const d = Object.getOwnPropertyDescriptor(P.apres, "html");
      if (d && !d.get && typeof P.apres.html === "string") P.apres.html = pct(ix(P.apres.html));
      else if (d && d.get) { const f = d.get; Object.defineProperty(P.apres, "html", { get: () => pct(ix(f())), enumerable: true, configurable: true }); }
    }
  };
  STEPS.forEach((st) => {
    if (typeof st.text === "function") {
      const f = st.text;
      st.text = () => { const v = f(); return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== "").map(pctP); };
    } else st.text = (Array.isArray(st.text) ? st.text : [st.text]).filter((x) => x != null && x !== "").map(pctP);
    if (st.deriv) st.deriv.forEach((x) => { x.r = pct(ix(x.r)); });
    pctOpts(st.pari); pctOpts(st.verifie);
    if (st.redige) { const R = st.redige; R.lignes.forEach((l) => { l.t = pct(ix(l.t)).replace(/~/g, "\u00a0"); }); R.indices = (R.indices || []).map((x) => pct(ix(x))); R.note = pct(ix(R.note)); }
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    moment: { t: "moment d’une force", d: "L’effet d’une force sur la rotation. Il vaut la force multipliée par la distance entre l’axe et la droite de la force. Unité : N·m." },
    abscisse: { t: "abscisse angulaire", d: "L’angle *θ* entre une direction fixe et un rayon du solide, compté dans le sens positif choisi. Unité : le radian. Un tour vaut 2π radians." },
    inertie: { t: "moment d’inertie", d: "Ce qui résiste à un changement de rotation. Il se note *J*_{Δ}. Il dépend de la masse et de la place de la matière autour de l’axe. Unité : kg·m²." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["a-calc", "l’accélération d’un point"], ["rfd-calc", "la relation fondamentale, avec les signes"], ["tours", "un nombre de tours"], ["acc", "la charge et la poulie, deux lois et un fil"], ["pc11-b", "un moment d’inertie à partir du mouvement"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["cylindres-pari", "tu avais prévu que la charge du plein gagne", "l’écart entre les deux cylindres t’avait surpris"], ["ou-pousser", "tu savais qu’une force agit plus au bord", "l’effet de la distance t’avait surpris"], ["inertie-pari", "tu avais vu que la distance compte plus que la masse", "le poids de la distance dans l’inertie t’avait surpris"], ["tension-pari", "tu avais vu que la tension est plus petite que le poids", "la tension plus petite que le poids t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/rotation/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Dériver, compter des tours : exercice 1.</li><li>Les deux composantes de l’accélération : exercice 2.</li><li>Quelles forces font tourner : exercice 3.</li><li>Exploiter un enregistrement : exercice 4.</li><li>Une charge qui descend : exercice 5.</li><li>Un moteur qui hisse : exercice 6.</li><li>La résistance de l’air, en SM : exercice 7.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : m et J_Δ ---------- */
  S.roCib = false;                                                     // cible atteinte
  const CTL = {
    reglages: {
      html: () => `<div class="ctl"><p class="ro-res" id="ro-res" aria-live="polite"></p>
<p class="small" id="ro-etat" aria-live="polite"></p>
<div class="nw-cur">
<label><span><i>m</i></span><input id="ro-m" type="range" min="0" max="${REG.m.length - 1}" step="1" value="${REG.m.length - 1}" aria-label="Masse de la charge, en kilogrammes"><output id="ro-mo" for="ro-m"></output></label>
<label><span><i>J</i><sub>Δ</sub></span><input id="ro-j" type="range" min="0" max="${REG.J.length - 1}" step="1" value="0" aria-label="Moment d’inertie de la poulie, en kilogrammes mètres carrés"><output id="ro-jo" for="ro-j"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn" id="ro-plus">Prends une poulie plus difficile à lancer</button></div>
<p class="ro-cmp" id="ro-cmp"></p>
<p class="say fort" id="ro-fort" hidden><i>a</i> vaut la moitié de <i>g</i> quand <i>J</i><sub>Δ</sub>/<i>R</i>² = <i>m</i> : la poulie compte alors autant que la charge.</p></div>`,
      init() {
        const s = scenes.mobile, im = $("#ro-m"), ij = $("#ro-j"), plus = $("#ro-plus"), et = $("#ro-etat"), fort = $("#ro-fort");
        if (!im || !ij) return;
        const maj = () => {
          const m = REG.m[Number(im.value)], J = REG.J[Number(ij.value)], a = accCharge(m, J, REG.R), ok = reussi(m, J);
          $("#ro-mo").textContent = `${fr(m, 1)} kg`; $("#ro-jo").textContent = `${fr(J, 3)} kg·m²`;
          $("#ro-res").innerHTML = `<span class="ro-nc"><i>a</i> = ${fr(a, 1)} m·s<sup>−2</sup></span>`;
          $("#ro-cmp").innerHTML = `<span class="ro-nc">la charge : <i>m</i> = ${fr(m, 1)} kg</span><br><span class="ro-nc">la poulie : <i>J</i><sub>Δ</sub>/<i>R</i>² = ${fr(J / REG.R ** 2, 1)} kg</span>`;
          Object.assign(s.p, { ac: a }); s.render();
          if (ok) S.roCib = true;
          et.textContent = ok ? "" : a > REG.cible ? "La charge descend trop vite." : "La charge descend trop lentement.";
          fort.hidden = !ok; plus.disabled = Number(ij.value) >= REG.J.length - 1; ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        for (const i of [im, ij]) i.addEventListener("input", geste);
        plus.addEventListener("click", () => { ij.value = String(Number(ij.value) + 1); geste(); });
        maj();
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
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    reset() { S.roCib = false; },
    plain: (s) => s.replace(/⃗/g, "").replace(/θ\u0308/g, "thêta seconde").replace(/θ\u0307/g, "thêta point").replace(/θ/g, "thêta").replace(/ℳ|𝓜/g, "M").replace(/_Δ/g, " delta").replace(/→/g, " vers ").replace(/rad·s⁻²/g, " radians par seconde carrée ").replace(/rad·s⁻¹/g, " radians par seconde ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/kg·m²/g, " kilogrammes mètres carrés ").replace(/N·m/g, " newtons mètres "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
