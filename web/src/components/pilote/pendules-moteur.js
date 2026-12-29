/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les pendules : torsion, pesant et simple » (plan : docs/refonte/specs/pendules.md).
 *
 * Neuf parties, 37 écrans et le bilan : l'énigme (une barre et trois fils), ce qu'il faut savoir, le fil qui se tord, la barre qui
 * pèse, la masse au bout du fil, régler et reconnaître, deux moments ensemble, cinq sujets du bac (PC 2013 R, PC 2014 R, PC 2025 R,
 * SM 2012 R, SM 2012 N), le bilan. Filières SM et PC.
 *
 * Suite de `oscillateur-elastique` (même équation) et de `rotation` (même loi). Les scènes vivent dans pendules-scenes-{a,b}.js, les
 * données sourcées et les calculs dans pendules-outils.js : AUCUN nombre calculé n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur, θ̇ et θ̈ (rendus par KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./pendules-autrement";
import { outilsDessin } from "./lois-de-newton-dessin";
import { lireNombre, proche } from "./exercices/nombre";
import {
  fr, sciF, outilsMvt, G, G_LUNE, simple, SAV, SAV_T, SAV_R, SAV_I, TOR, TOR_T, TOR_T4, LIRE, BAR, BAR_L, BAR_T, PETIT, GRAND, ecart, RAP, RAP_T, RAP_I, RAP_2,
  REG, reussi, CR_SOL, CR_FLU, FLU, SOL, COM, COM_T, COM_TL, P13, P14, P25, S12, N12, RET,
} from "./pendules-outils";
import { scenesA } from "./pendules-scenes-a";
import { scenesB } from "./pendules-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const um = "m·s⁻²", uJ = "kg·m²", uC = "N·m·rad⁻¹", uw = "rad·s⁻¹", ua = "rad·s⁻²";
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const cm = (l) => `${fr(100 * l, 0)} cm`;

  const FIN = [
    ["Torsion : *θ̈* + (*C*/*J*_{Δ})·*θ* = 0", "le fil ramène ; vrai pour toute amplitude"],
    ["Pesant : *θ̈* + (*m*·*g*·*d*/*J*_{Δ})·*θ* = 0", "le poids ramène ; seulement pour les petits angles"],
    ["Le nombre devant *θ* vaut (2π/*T*_{0})²", "on le lit, puis on en tire la période"],
    ["Pendule simple : *T*_{0} = 2π·√(*L*/*g*)", "petits angles : ni la masse, ni l’amplitude"],
    ["Synchrone : *L* = *J*_{Δ}/(*m*·*d*)", "le fil qui bat avec le pendule pesant"],
    ["Deux corps liés : une loi pour chacun", "l’inertie de la poulie s’ajoute à la masse"],
    ["Deux moments : on les ajoute", "avec leur signe"],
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

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const R = (dec, o) => ({ dec, tit: "", sub: "", cfg: "enigme", av: 0, tps: "0", X: 0.5, T: 2, phi: 0, tau: 0, ac: 0, rv: 0, cp: 0, ml: 0, f2: 0, gx: 0, tmax: 4, chrono: 0, forme: "barre", P: 0, R: 0, br: 0, dd: 0, ab: 0, pl: 0, lL: "", lourd: 0, T1: 0, T2: 0, L: 1, m: 0.1, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", rv: 0, ...o });
  const pcs = "Sujet PC", sms = "Tombé en SM";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;
  const calcul = (o) => ({ ctl: "calc", need: () => !!(S.calc[o.cle] && S.calc[o.cle].ok), needLabel: "Calcule d’abord", ...o });
  const T3 = (3 * BAR_T).toFixed(4);                                  // trois aller-retours de la barre

  /* ---------- les 9 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Le fil qui se tord", court: "Torsion" },
    { name: "La barre qui pèse", court: "Pesant" },
    { name: "La masse au bout du fil", court: "Simple" },
    { name: "Régler, vérifier, reconnaître", court: "Régler" },
    { name: "Deux moments ensemble", court: "Ensemble" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "barre-pari", beat: 0, scene: "mobile", set: R("rang", { cfg: "enigme", tps: `0;${T3}`, tit: "Une barre et trois fils", sub: `la barre mesure ${cm(BAR.l)}` }),
      text: [`Une barre de ${cm(BAR.l)} pend par son bout. À côté, trois billes pendent à trois fils.`, "On écarte tout du même petit angle, puis on lâche au même instant."],
      pari: {
        label: "Le fil qui bat avec la barre mesure…", tranche: "synchrone",
        reveal: [{ p: { av: 1 }, d: 3800, w: 300 }],
        ...BET([
          ["30 cm", "Non : ce fil prend de l’avance. Il est trop court."],
          ["40 cm", "C’est bien lui. Reste à savoir pourquoi.", 1],
          ["60 cm", "Non : ce fil prend du retard. Et pourtant, il a la longueur de la barre."],
        ]),
        apres: { html: "<p>Regarde où en est chacun quand la barre a fait trois allers-retours. Un seul fil est revenu avec elle.</p>" },
      } },

    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-equation", beat: 1, scene: "courbe", set: C("eq", { tit: "Une grandeur *x* qui oscille", sub: "sans frottement" }), sujet: "lire une période dans une équation",
      text: ["Avant d’expliquer cette barre, il faut savoir tirer une période d’une équation. Tu l’as fait avec le ressort.", `Voici une équation, en unités SI : *ẍ* + ${fr(SAV.a, 0)}·*x* = 0.`],
      verifie: {
        label: "*T*_{0} = ?",
        ...VF([
          [`${fr(SAV_T, 2)} s`, true, `Oui : 2π/√${fr(SAV.a, 0)}.`],
          [`${fr(SAV_R, 3)} s`, false, "Tu as oublié la racine.", "Le nombre devant *x* vaut (2π/*T*_{0})². Que faut-il faire du carré ?"],
          [`${fr(SAV_I, 0)} s`, false, "Tu as multiplié 2π par la racine. *T*_{0} est au dénominateur.", "Dans 2π/*T*_{0} = √100, où est *T*_{0} ?"],
        ]),
        apres: { tex: [[tx`\ddot x+\left(\dfrac{2\pi}{T_0}\right)^{2}x=0`, "ẍ + (2π/T₀)²·x = 0"]], html: "<p>Le nombre devant *x* vaut (2π/*T*_{0})². Toute la leçon tient dans cette lecture : trouver l’équation, puis lire ce nombre.</p>" },
      } },

    /* ===== 2. Le fil qui se tord ===== */
    { cle: "couple", beat: 2, scene: "mobile", set: R("torsion", { X: 0.6, tit: "Une barre pendue par son centre", sub: "vue de trois quarts ; le + donne le sens positif" }), sujet: "le sens du rappel d’un fil tordu",
      text: ["Une barre pend par son centre à un fil d’acier. On la fait tourner à plat, d’un angle *θ* positif : le fil se tord.", "On lâche."],
      pari: {
        label: "Le fil fait tourner la barre…",
        reveal: [{ p: { cp: 1 }, d: 900 }],
        ...VF([
          ["dans le sens négatif", true, "Oui : il la ramène là où il n’est plus tordu."],
          ["dans le sens positif", false, "Il se tordrait alors de plus en plus.", "Un fil tordu cherche-t-il à se tordre davantage ?"],
          ["dans aucun sens", false, "Un fil tordu agit : essaie avec un élastique que tu tords entre tes doigts.", "Que fait un élastique tordu quand tu le lâches ?"],
        ]),
        apres: { tex: [[tx`\mathcal M=-C\,\theta`, "ℳ = −C·θ"]], html: "<p>𝓜 est le moment exercé par le fil, son [[couple]]. Deux fois plus tordu, il ramène deux fois plus fort. *C* est la constante de torsion du fil : elle est grande si le fil est dur à tordre.</p>" },
      } },
    { cle: "unite-c", beat: 2, scene: "mobile", set: R("torsion", { X: 0.6, cp: 1, tit: "Le couple de rappel", sub: "plus le fil est tordu, plus il ramène" }), sujet: "l’unité de la constante de torsion",
      text: ["Un moment se mesure en N·m. Un angle se mesure en radians."],
      pari: {
        label: "*C* s’exprime en…",
        ...VF([
          ["N·m·rad⁻¹", true, "Oui : *C* est un moment divisé par un angle."],
          ["N·m·rad", false, "Tu as multiplié par l’angle.", "Dans 𝓜 = −*C*·*θ*, isole *C* : quelle opération fais-tu ?"],
          ["N·m⁻¹", false, "C’est l’unité de la raideur *K* d’un ressort : une force divisée par une longueur.", "Ici, divise-t-on une force par une longueur ?"],
        ]),
        apres: { html: "<p>*C* joue pour le fil le rôle de *K* pour le ressort : ce que le fil exerce pour chaque radian de torsion.</p>" },
      } },
    { cle: "ed-torsion", beat: 2, scene: "mobile", set: R("torsion", { X: 0.6, cp: 1, tit: "Établir l’équation" }), sujet: "l’équation du pendule de torsion",
      text: ["On applique la relation fondamentale de la rotation. Le poids et la tension du fil sont portés par l’axe : leurs moments sont nuls."],
      deriv: [
        { tex: tx`\sum\mathcal M_\Delta=J_\Delta\,\ddot\theta`, alt: "Σℳ_Δ = J_Δ·θ̈", r: "la loi de la rotation" },
        { tex: tx`-C\,\theta=J_\Delta\,\ddot\theta`, alt: "−C·θ = J_Δ·θ̈", r: "un seul moment : celui du fil tordu" },
      ],
      pari: {
        label: "L’équation devient…",
        ...VF([
          ["θ̈ + (*C*/*J*_{Δ})·*θ* = 0", true, "Oui : on divise par *J*_{Δ}, et tout passe du même côté."],
          ["θ̈ + (*J*_{Δ}/*C*)·*θ* = 0", false, "Tu as retourné la fraction.", "Par quoi divises-tu les deux côtés pour isoler θ̈ ?"],
          ["θ̈ − (*C*/*J*_{Δ})·*θ* = 0", false, "Un signe est perdu : *θ* s’éloignerait de zéro sans revenir.", "Le terme −*C*·*θ* change de côté. Que devient son signe ?"],
        ]),
        apres: { html: "<p>C’est l’équation du ressort. *θ* a remplacé *x*, *C* a remplacé *K*, et *J*_{Δ} a remplacé *m*.</p>" },
      } },
    { cle: "t0-torsion", beat: 2, scene: "mobile", set: R("torsion", { gx: 1, T: TOR_T, tps: "0;4", tit: "Établir la période" }), sujet: "établir la période propre du pendule de torsion",
      text: ["On essaie une solution, on la dérive deux fois, puis on compare avec l’équation."],
      deriv: [
        { tex: tx`\theta=\theta_m\cos\left(\dfrac{2\pi}{T_0}t+\varphi\right)`, alt: "θ = θ_m·cos(2πt/T₀ + φ)", r: "la solution essayée" },
        { tex: tx`\ddot\theta=-\left(\dfrac{2\pi}{T_0}\right)^{2}\theta`, alt: "θ̈ = −(2π/T₀)²·θ", r: "dérivée deux fois" },
        { tex: tx`\ddot\theta=-\dfrac{C}{J_\Delta}\,\theta`, alt: "θ̈ = −(C/J_Δ)·θ", r: "l’équation du pendule" },
      ],
      pari: {
        label: "Donc *T*_{0} = ?",
        reveal: [{ p: { av: 1 }, d: 4000, w: 200 }],
        ...VF([
          ["2π·√(*J*_{Δ}/*C*)", true, "Oui : 2π/*T*_{0} = √(*C*/*J*_{Δ}), puis on retourne la fraction."],
          ["2π·√(*C*/*J*_{Δ})", false, "Tu as oublié de retourner la fraction.", "Un fil plus dur à tordre donne-t-il une période plus grande ou plus petite ?"],
          ["2π·√(*m*/*C*)", false, "C’est une rotation : la masse seule ne suffit pas.", "Dans la relation fondamentale de la rotation, quelle grandeur est devant θ̈ ?"],
        ]),
        apres: { tex: [[tx`T_0=2\pi\sqrt{\dfrac{J_\Delta}{C}}\qquad f_0=\dfrac{1}{T_0}`, "T₀ = 2π√(J_Δ/C) et f₀ = 1/T₀"]], html: "<p>Au bac, « établir » demande ces trois lignes. *θ*_{m} n’est pas dans le résultat : grande ou petite [[amplitude]], même période, tant que le fil n’est pas abîmé.</p>" },
      } },
    { cle: "inertie", beat: 2, scene: "mobile", set: R("torsion", { gx: 1, ml: 1, T: TOR_T4, tps: "0;4", tit: "Deux masselottes au bout de la barre", sub: "le même fil" }), sujet: "l’effet du moment d’inertie sur la période",
      text: ["On fixe deux petites masses aux bouts de la barre. Le moment d’inertie *J*_{Δ} est multiplié par 4. Le fil ne change pas."],
      pari: {
        label: "*T*_{0} devient…",
        reveal: [{ p: { av: 1 }, d: 4000, w: 200 }],
        ...VF([
          ["deux fois plus grande", true, "Oui : √4 = 2."],
          ["quatre fois plus grande", false, "Tu as oublié la racine.", "Que devient √(*J*_{Δ}/*C*) quand *J*_{Δ} est multiplié par 4 ?"],
          ["deux fois plus petite", false, "C’est l’effet inverse : une barre plus difficile à lancer va plus lentement.", "Dans *T*_{0}, *J*_{Δ} est-il en haut ou en bas ?"],
        ]),
        apres: { html: `<p>En 4 s, la barre seule faisait deux allers-retours. Avec les masselottes, elle n’en fait qu’un.</p>` },
      } },
    { cle: "lire-theta", beat: 2, scene: "courbe", set: C("lire", { tit: "L’enregistrement d’un pendule", sub: "*θ* = *θ*_{m}·cos(2π*t*/*T*_{0} + *φ*)" }), sujet: "trouver la phase à l’origine",
      text: [`On lit *θ*_{m} = ${fr(LIRE.X, 2)} rad et *T*_{0} = ${fr(LIRE.T, 1)} s. Il reste la phase *φ*.`],
      pari: {
        label: "*φ* = ?",
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          ["−π/2", true, "Oui : cos *φ* = 0, et la courbe monte au départ."],
          ["+π/2", false, "cos(π/2) = 0 convient. Mais avec ce signe, la courbe descendrait au départ.", "Au départ, la vitesse vaut −(2π/*T*_{0})·*θ*_{m}·sin *φ*. Quel est son signe ici ?"],
          ["0", false, "Avec *φ* = 0, la courbe partirait de son maximum.", "Combien vaut *θ* à *t* = 0 sur la courbe ? Donc combien vaut cos *φ* ?"],
        ]),
        apres: { html: "<p>*θ*(0) donne cos *φ*. Le sens du départ donne le signe. Il faut toujours les deux.</p>" },
      } },

    /* ===== 3. La barre qui pèse ===== */
    { cle: "bras", beat: 3, scene: "mobile", set: R("pesant", { X: 0.6, P: 1, dd: 1, pl: 1, tit: "Une barre pendue par son bout", sub: "l’axe (Δ) est horizontal, G à la distance *d*" }), sujet: "le bras de levier du poids",
      text: ["Cette fois, plus de fil à tordre. C’est le poids qui ramène la barre vers la verticale : on l’appelle un pendule [[pesant]].", "Pour son moment, il faut la distance entre l’axe et la droite du poids."],
      pari: {
        label: "Cette distance vaut…",
        reveal: [{ p: { br: 1 }, d: 900 }],
        ...VF([
          ["*d*·sin *θ*", true, "Oui : c’est l’écart horizontal entre l’axe et la verticale de G."],
          ["*d*", false, "*d* va de l’axe jusqu’à G. La distance à une droite se prend perpendiculairement.", "Prolonge *P⃗* vers le haut. À quelle distance passe-t-elle de l’axe ?"],
          ["*d*·cos *θ*", false, "C’est la hauteur entre l’axe et G.", "Quand la barre est verticale, *θ* = 0. Le poids la fait-il encore tourner ?"],
        ]),
        apres: { tex: [[tx`\mathcal M(\vec P)=-m\,g\,d\,\sin\theta`, "ℳ(P⃗) = −m·g·d·sin θ"]], html: "<p>Le signe moins dit la même chose que pour le fil : le poids ramène.</p>" },
      } },
    { cle: "ed-pesant", beat: 3, scene: "mobile", set: R("pesant", { X: 0.6, P: 1, R: 1, br: 1, tit: "Les forces sur la barre" }), sujet: "la loi de la rotation pour un pendule pesant",
      text: ["Deux forces agissent sur la barre : le poids et la réaction de l’axe."],
      deriv: [
        { tex: tx`\sum\mathcal M_\Delta=J_\Delta\,\ddot\theta`, alt: "Σℳ_Δ = J_Δ·θ̈", r: "la loi de la rotation" },
        { tex: tx`\mathcal M(\vec R)=0`, alt: "ℳ(R⃗) = 0", r: "*R⃗* passe par l’axe" },
      ],
      pari: {
        label: "On obtient…",
        ...VF([
          ["*J*_{Δ}·θ̈ = −*m*·*g*·*d*·sin *θ*", true, "Oui : le moment d’inertie d’un côté, le moment du poids de l’autre."],
          ["*m*·θ̈ = −*m*·*g*·sin *θ*", false, "Tu as écrit la loi d’un corps qui avance. Ici, il tourne.", "Pour une rotation, quelle grandeur remplace la masse ?"],
          ["*J*_{Δ}·θ̈ = *m*·*g*·*d*·sin *θ*", false, "Avec ce signe, le poids écarterait la barre de la verticale.", "Quand *θ* est positif, dans quel sens le poids fait-il tourner la barre ?"],
        ]),
        apres: { html: "<p>Cette équation contient sin *θ*, pas *θ*. Ce n’est pas encore la nôtre. Peut-on remplacer sin *θ* par *θ* ?</p>" },
      } },
    { cle: "petit-angle", beat: 3, scene: "mobile", set: R("arc", { X: GRAND, tit: "L’arc et la hauteur", sub: "un cercle de rayon 1" }),
      text: ["Sur ce cercle, l’arc mesure *θ* et la hauteur mesure sin *θ*.", `À ${fr(GRAND, 0)} rad, l’arc dépasse nettement la hauteur. On referme l’angle jusqu’à ${fr(PETIT, 2)} rad, soit environ 11°.`],
      pari: {
        label: `À ${fr(PETIT, 2)} rad, l’arc dépasse la hauteur…`,
        reveal: [{ p: { X: PETIT }, d: 2600, w: 200 }],
        ...BET([
          ["de moins de 1 %", "Oui, et c’est ce qui va nous sauver.", 1],
          ["d’environ 10 %", "L’écart fond bien plus vite que l’angle."],
          [`d’environ ${fr(100 * ecart(GRAND), 0)} %, comme à ${fr(GRAND, 0)} rad`, "L’écart n’est pas le même à tous les angles : il fond quand l’angle se referme."],
        ]),
        apres: { html: `<p>sin ${fr(PETIT, 2)} = ${fr(Math.sin(PETIT), 3)}. Pour un petit angle, en radians, on écrit sin *θ* ≈ *θ*.</p>` },
      } },
    { cle: "ed-petit", beat: 3, scene: "mobile", set: R("pesant", { X: PETIT, P: 1, tit: "Les petites oscillations" }), sujet: "l’équation du pendule pesant aux petits angles",
      text: ["On garde de petits angles, et on remplace sin *θ* par *θ*."],
      deriv: [
        { tex: tx`J_\Delta\,\ddot\theta=-m\,g\,d\,\sin\theta`, alt: "J_Δ·θ̈ = −m·g·d·sin θ", r: "la loi de la rotation" },
        { tex: tx`J_\Delta\,\ddot\theta\approx-m\,g\,d\,\theta`, alt: "J_Δ·θ̈ ≈ −m·g·d·θ", r: "petits angles" },
      ],
      pari: {
        label: "L’équation devient…",
        ...VF([
          ["θ̈ + (*m*·*g*·*d*/*J*_{Δ})·*θ* = 0", true, "Oui : on divise par *J*_{Δ}."],
          ["θ̈ + (*g*/*d*)·*θ* = 0", false, "Ce serait vrai si toute la masse était en G. Une barre a sa matière répartie : *J*_{Δ} doit rester.", "Quelle grandeur, devant θ̈, a disparu de ton équation ?"],
          ["θ̈ + (*J*_{Δ}/(*m*·*g*·*d*))·*θ* = 0", false, "Tu as retourné la fraction.", "Par quoi divises-tu les deux côtés pour isoler θ̈ ?"],
        ]),
        apres: { html: "<p>Le mouvement est sinusoïdal, mais seulement pour les petits angles. Au bac, l’énoncé donne sin *θ* ≈ *θ* : dis à quelle ligne tu t’en sers.</p>" },
      } },
    { cle: "t0-pesant", beat: 3, scene: "mobile", set: R("pesant", { X: PETIT, T: BAR_T, tps: `0;${(2 * BAR_T).toFixed(4)}`, dd: 1, tit: "La période du pendule pesant", sub: "petites oscillations" }), sujet: "la période propre du pendule pesant",
      text: ["Tu as lu *C*/*J*_{Δ} dans l’équation du fil. Lis de la même façon celle-ci."],
      deriv: [{ tex: tx`\ddot\theta+\dfrac{m\,g\,d}{J_\Delta}\,\theta=0`, alt: "θ̈ + (m·g·d/J_Δ)·θ = 0", r: "petits angles" }],
      pari: {
        label: "*T*_{0} = ?",
        reveal: [{ p: { av: 1 }, d: 2540, w: 200 }],
        ...VF([
          ["2π·√(*J*_{Δ}/(*m*·*g*·*d*))", true, "Oui : *m*·*g*·*d* a pris la place de *C*."],
          ["2π·√(*d*/*g*)", false, "C’est la période d’une masse placée tout entière en G. La barre, elle, a sa matière répartie.", "Quel est le nombre devant *θ* ? *J*_{Δ} y est-il ?"],
          ["2π·√(*m*·*g*·*d*/*J*_{Δ})", false, "Tu as oublié de retourner la fraction.", "Dans (2π/*T*_{0})² = *m*·*g*·*d*/*J*_{Δ}, où est *T*_{0} ?"],
        ]),
        apres: { tex: [[tx`T_0=2\pi\sqrt{\dfrac{J_\Delta}{m\,g\,d}}`, "T₀ = 2π√(J_Δ/(m·g·d))"]], html: "<p>En haut, ce qui résiste. En bas, ce qui ramène. La fréquence propre est toujours *f*_{0} = 1/*T*_{0}.</p>" },
      } },
    { cle: "grand-angle", beat: 3, scene: "mobile", set: R("rang", { cfg: "angles", tps: `0;${(4 * BAR_T).toFixed(4)}`, tit: "La même barre, deux départs", sub: "calcul fait avec sin *θ*, sans approximation" }), sujet: "la période aux grands angles",
      text: [`On lâche la même barre de ${fr(GRAND, 0)} rad. Le vrai rappel suit sin *θ*, qui est plus petit que *θ*.`],
      pari: {
        label: "Comparée à notre *T*_{0}, la vraie période est…",
        reveal: [{ p: { av: 1 }, d: 5080, w: 300 }],
        ...VF([
          ["plus longue", true, "Oui : le rappel est plus faible que dans notre calcul, donc le retour est plus lent."],
          ["la même", false, "C’est vrai pour les petits angles. Ici, sin *θ* et *θ* ne se confondent plus.", "Le vrai rappel est-il plus fort ou plus faible que celui de notre calcul ?"],
          ["plus courte", false, "Il faudrait un rappel plus fort. Il est plus faible.", "Moins de rappel : la barre revient-elle plus vite ?"],
        ]),
        apres: { html: "<p>Après quatre allers-retours, la barre lâchée de loin a pris du retard. Notre formule vaut pour les petites oscillations : la condition fait partie de la réponse.</p>" },
      } },
    { cle: "barre-t0", beat: 3, scene: "mobile", set: R("pesant", { X: PETIT, dd: 1, lL: "*ℓ*", tit: "La barre de l’énigme" }), sujet: "la période d’une barre pendue par son bout",
      text: ["Pour une barre homogène pendue par son bout, l’énoncé donne *J*_{Δ}. Le centre G est au milieu : *d* = *ℓ*/2."],
      deriv: [
        { tex: tx`J_\Delta=\tfrac13\,m\,\ell^2`, alt: "J_Δ = m·ℓ²/3", r: "donné par l’énoncé" },
        { tex: tx`\dfrac{J_\Delta}{m\,g\,d}=\dfrac{\frac13\,m\,\ell^2}{m\,g\,\frac{\ell}{2}}`, alt: "J_Δ/(m·g·d) = (m·ℓ²/3)/(m·g·ℓ/2)", r: "à simplifier" },
      ],
      pari: {
        label: "*T*_{0} = ?",
        ...VF([
          ["2π·√(2*ℓ*/(3*g*))", true, "Oui : un tiers divisé par un demi donne deux tiers. La masse disparaît."],
          ["2π·√(*ℓ*/*g*)", false, "Tu as fait comme si toute la barre était à son bout.", "Que vaut 1/3 divisé par 1/2 ?"],
          ["2π·√(*ℓ*/(2*g*))", false, "Tu as fait comme si toute la barre était en son milieu.", "Que vaut 1/3 divisé par 1/2 ?"],
        ]),
        apres: { html: `<p>Pour *ℓ* = ${cm(BAR.l)}, on trouve *T*_{0} = ${fr(BAR_T, 1)} s.</p>` },
      } },

    /* ===== 4. La masse au bout du fil ===== */
    { cle: "masse-pari", beat: 4, scene: "mobile", set: R("rang", { cfg: "masses", tps: `0;${(3 * simple(0.4)).toFixed(4)}`, tit: "Deux billes, le même fil", sub: "lâchées ensemble, du même petit angle" }),
      text: ["Deux billes pendent à deux fils de même longueur. L’une a une masse de 100 g, l’autre de 400 g."],
      pari: {
        label: "La plus lourde bat…",
        reveal: [{ p: { av: 1 }, d: 3800, w: 300 }],
        ...BET([
          ["plus vite", "Son poids la tire plus fort, c’est vrai. Mais elle résiste aussi davantage."],
          ["plus lentement", "Avec un ressort, oui. Ici, le rappel vient du poids : il grandit avec la masse."],
          ["au même rythme", "Oui. Les deux effets se compensent exactement.", 1],
        ]),
        apres: { html: "<p>La bille de 400 g est tirée quatre fois plus fort, et elle résiste quatre fois plus.</p>" },
      } },
    { cle: "simple", beat: 4, scene: "mobile", set: R("pesant", { forme: "fil", X: 0.35, lL: "*L*", P: 1, tit: "Le pendule simple", sub: "une bille ponctuelle, un fil sans masse" }), sujet: "la période du pendule simple",
      text: ["Le pendule [[simple]] est un pendule pesant particulier : toute la masse est au bout du fil. Donc *d* = *L* et *J*_{Δ} = *m*·*L*²."],
      deriv: [{ tex: tx`T_0=2\pi\sqrt{\dfrac{J_\Delta}{m\,g\,d}}=2\pi\sqrt{\dfrac{m\,L^2}{m\,g\,L}}`, alt: "T₀ = 2π√(J_Δ/(m·g·d)) = 2π√(m·L²/(m·g·L))", r: "à simplifier" }],
      pari: {
        label: "*T*_{0} = ?",
        ...VF([
          ["2π·√(*L*/*g*)", true, "Oui : *m* et un facteur *L* disparaissent."],
          ["2π·√(*g*/*L*)", false, "La fraction est retournée.", "Après simplification, *L* reste-t-il en haut ou en bas ?"],
          ["2π·√(1/*g*)", false, "Tu as simplifié *L*² avec *L* comme s’ils étaient égaux.", "Que reste-t-il de *L*²/*L* ?"],
        ]),
        apres: { html: "<p>*m* a disparu du calcul : voilà pourquoi les deux billes battaient ensemble.</p>" },
      } },
    { cle: "synchrone", beat: 4, scene: "mobile", set: R("rang", { cfg: "enigme", tps: `0;${T3}`, tit: "Retour à l’énigme", sub: "quel fil bat comme un pendule pesant ?" }), sujet: "la longueur du pendule simple synchrone",
      text: ["Le pendule simple qui a la même période qu’un pendule pesant s’appelle son pendule simple [[synchrone]]. On cherche sa longueur *L*."],
      deriv: [{ tex: tx`2\pi\sqrt{\dfrac{L}{g}}=2\pi\sqrt{\dfrac{J_\Delta}{m\,g\,d}}`, alt: "2π√(L/g) = 2π√(J_Δ/(m·g·d))", r: "les deux périodes sont égales" }],
      pari: {
        label: "*L* = ?",
        reveal: [{ p: { ac: 1 }, d: 500 }, { p: { av: 1 }, d: 3800, w: 200 }],
        ...VF([
          ["*J*_{Δ}/(*m*·*d*)", true, "Oui : *g* disparaît."],
          ["*m*·*d*/*J*_{Δ}", false, "Ta fraction est retournée : elle s’exprimerait en m⁻¹.", "*J*_{Δ} est en kg·m², *m*·*d* en kg·m. Quel quotient donne des mètres ?"],
          ["*J*_{Δ}/(*m*·*g*·*d*)", false, "Il reste un *g* en trop : *L* est aussi divisé par *g*.", "Multiplie les deux côtés par *g*."],
        ]),
        apres: { html: `<p>Pour la barre : *L* = (*m*·*ℓ*²/3)/(*m*·*ℓ*/2) = 2*ℓ*/3. Avec *ℓ* = ${cm(BAR.l)}, *L* = ${cm(BAR_L)}. L’énigme est résolue.</p>` },
      } },
    { cle: "rappel", beat: 4, scene: "mobile", set: R("torsion", { X: 0.6, tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "calculer la période d’un pendule de torsion",
      text: ["De mémoire, sans relire la leçon.", `Un pendule de torsion a un moment d’inertie *J*_{Δ} = ${sciF(RAP.J, 2)} ${uJ}. Son fil a pour constante *C* = ${fr(RAP.C, 3)} ${uC}.`],
      verifie: {
        label: "*T*_{0} = ?",
        ...VF([
          [`${fr(RAP_T, 2)} s`, true, "Oui : 2π·√(*J*_{Δ}/*C*)."],
          [`${fr(RAP_I, 0)} s`, false, "Tu as retourné la fraction.", "Plus d’inertie, plus lent : où va *J*_{Δ}, en haut ou en bas ?"],
          [`${fr(RAP_2, 2)} s`, false, "Tu as oublié 2π.", "Quel facteur est devant la racine ?"],
        ]),
      } },

    /* ===== 5. Régler, vérifier, reconnaître ===== */
    { cle: "trois-reglages", beat: 5, scene: "mobile", set: R("regle", { X: 0.1, L: 1, T: simple(1), tps: "0;4", chrono: 1, tit: "Un pendule simple à régler" }), ctl: "reglages",
      need: () => !!S.peCib, needLabel: `Obtiens T₀ = ${fr(REG.cible, 1)}\u00a0s sur la Lune`, sujet: "ce qui change la période d’un pendule simple",
      text: [`Sur la Lune, *g* ne vaut que ${fr(G_LUNE, 1)} ${um}. Règle le pendule pour qu’il batte ${fr(REG.cible, 1)} s là-haut.`] },
    { cle: "homogene", beat: 5, scene: "mobile", set: R("pesant", { forme: "fil", X: 0.35, lL: "*L*", tit: "Vérifier une formule", sub: "par les unités" }), sujet: "vérifier une formule par ses dimensions",
      text: ["Tu hésites entre √(*L*/*g*) et √(*g*/*L*) ? Les unités tranchent. On teste la deuxième."],
      deriv: [{ tex: tx`\left[\dfrac{g}{L}\right]=\dfrac{\mathrm{m\cdot s^{-2}}}{\mathrm{m}}`, alt: "[g/L] = (m·s⁻²)/m", r: "*g* en m·s⁻², *L* en m" }],
      pari: {
        label: "√(*g*/*L*) s’exprime en…",
        ...VF([
          ["s⁻¹", true, "Oui : [*g*/*L*] = s⁻², et la racine donne s⁻¹."],
          ["s", false, "Ce serait le cas de √(*L*/*g*).", "Les mètres se simplifient. Que reste-t-il, et avec quel exposant ?"],
          ["m·s⁻¹", false, "Il y a des mètres en haut et en bas.", "Que devient m divisé par m ?"],
        ]),
        apres: { html: `<p>Une période se mesure en secondes : cette formule est fausse. PC 2014 R, question 2 (${pts(P14.bareme[1])} pt), le demande : « Choisir, par analyse dimensionnelle, l’expression juste ».</p><p>Les unités écartent une formule fausse. Elles ne donnent pas le 2π.</p>` },
      } },
    { cle: "types", beat: 5, scene: "courbe", set: C("types", { tit: "Deux pendules amortis", sub: "la valeur de chaque crête est écrite" }), sujet: "reconnaître le type de frottement",
      text: ["Avec un frottement, les crêtes baissent. Un frottement solide enlève la même hauteur à chaque oscillation. Un frottement fluide enlève la même fraction."],
      pari: {
        label: "Le frottement solide est sur…",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["la courbe I", true, `Oui : ${CR_SOL.map((c) => fr(c, 2)).join(" ; ")}. Chaque crête perd ${fr(SOL.d, 2)} rad.`],
          ["la courbe II", false, "Ici, les pertes diminuent d’une crête à la suivante.", "Calcule la différence entre deux crêtes qui se suivent. Est-elle toujours la même ?"],
          ["les deux courbes", false, "Les deux premières crêtes sont les mêmes, pas les suivantes.", "Compare la troisième crête à la deuxième, sur chaque courbe."],
        ]),
        apres: { html: `<p>Sur II, chaque crête vaut ${fr(100 * FLU.q, 0)} % de la précédente. L’enveloppe d’un frottement solide est une droite ; celle d’un frottement fluide est une courbe qui s’aplatit.</p>` },
      } },

    /* ===== 6. Deux moments ensemble ===== */
    { cle: "compose-pari", beat: 6, scene: "mobile", set: R("compose", { X: COM.X, T: COM_T, tps: `0;${(2 * COM_T).toFixed(4)};${(2 * COM_T + 2 * COM_TL).toFixed(4)}`, tit: "Un ressort, une poulie, une charge", sub: "le fil ne glisse pas" }), seq: [{ p: { av: 1 }, d: 1990, w: 300 }],
      text: ["Un fil passe sur une poulie. Il relie un ressort et une charge, qui oscille.", "On remplace la poulie légère par une poulie lourde. Le reste ne change pas."],
      pari: {
        label: "La charge oscille…",
        reveal: [{ p: { lourd: 1, T: COM_TL }, d: 1 }, { p: { av: 2 }, d: 3970, w: 500 }],
        ...BET([
          ["plus lentement", "Oui : à chaque oscillation, il faut aussi lancer et arrêter la poulie.", 1],
          ["au même rythme", "La poulie ne fait pas que changer la direction du fil. Elle tourne avec lui, et elle résiste."],
          ["plus vite", "La poulie n’ajoute aucun rappel. Elle ajoute seulement de l’inertie."],
        ]),
        apres: { html: `<p>Ici, la période passe de ${fr(COM_T, 1)} s à ${fr(COM_TL, 1)} s.</p>` },
      } },
    { cle: "compose", beat: 6, scene: "mobile", set: R("compose", { X: COM.X, lourd: 1, P: 1, T1: 1, T2: 1, tit: "Deux corps, deux lois" }), sujet: "la loi de la poulie dans un système composé",
      text: ["La charge est descendue de *z* sous l’équilibre. Comme le fil ne glisse pas, la poulie a tourné de *z*/*R*, et θ̈ = *z̈*/*R*.", "Sens positif : celui où la charge descend."],
      deriv: [
        { tex: tx`K\,\Delta\ell_0=m\,g`, alt: "K·Δℓ₀ = m·g", r: "à l’équilibre : le ressort, allongé de Δℓ₀, porte la charge" },
        { tex: tx`T_1=K(\Delta\ell_0+z)=m\,g+K\,z`, alt: "T₁ = K·(Δℓ₀ + z) = m·g + K·z", r: "le ressort, allongé de *z* en plus" },
        { tex: tx`m\,g-T_2=m\,\ddot z`, alt: "m·g − T₂ = m·z̈", r: "la charge" },
      ],
      pari: {
        label: "Pour la poulie…",
        ...VF([
          ["(*T*_{2} − *T*_{1})·*R* = *J*_{Δ}·*z̈*/*R*", true, "Oui : *T*_{2} fait descendre la charge, *T*_{1} retient."],
          ["(*T*_{1} − *T*_{2})·*R* = *J*_{Δ}·*z̈*/*R*", false, "Les signes sont inversés.", "Dans le sens positif, la charge descend. Laquelle des deux tensions tire de ce côté ?"],
          ["(*T*_{2} − *T*_{1})·*R* = *m*·*z̈*/*R*", false, "La poulie tourne : ce n’est pas une masse qu’il faut devant l’accélération angulaire.", "Quelle grandeur mesure la résistance d’une poulie à la rotation ?"],
        ]),
        apres: { tex: [[tx`-(m\,\ddot z+K\,z)=\dfrac{J_\Delta}{R^2}\,\ddot z`, "−(m·z̈ + K·z) = (J_Δ/R²)·z̈"], [tx`\ddot z+\dfrac{K}{m+\frac{J_\Delta}{R^2}}\,z=0`, "z̈ + (K/(m + J_Δ/R²))·z = 0"]], html: `<p>On remplace *T*_{2} par *m*·*g* − *m*·*z̈*, et *T*_{1} par sa valeur : *m*·*g* s’en va. La poulie s’ajoute à la masse. Avec *K* = ${fr(COM.K, 0)} N·m⁻¹, *m* = ${fr(COM.m, 0)} kg et *J*_{Δ}/*R*² = ${fr(COM.jr2, 0)} kg, on retrouve ${fr(COM_TL, 1)} s.</p>` },
      } },
    { cle: "spirale", beat: 6, scene: "mobile", set: R("spirale", { X: 0.3, P: 1, cp: 1, tit: "Une masse au-dessus de l’axe" }), sujet: "la condition pour osciller quand le poids écarte",
      text: ["Une tige sans masse, de longueur *L*, porte une masse *m* au-dessus de l’axe. Le poids l’écarte de la verticale. Un ressort spiral la ramène.", "Les angles restent petits."],
      deriv: [
        { tex: tx`\mathcal M(\vec P)=+\,m\,g\,L\,\theta`, alt: "ℳ(P⃗) = +m·g·L·θ", r: "il écarte" },
        { tex: tx`\mathcal M_C=-\,C\,\theta`, alt: "ℳ_C = −C·θ", r: "il ramène" },
      ],
      pari: {
        label: "La tige oscille…",
        ...VF([
          ["si *C* > *m*·*g*·*L*", true, "Oui : le rappel doit l’emporter."],
          ["si *C* < *m*·*g*·*L*", false, "Le poids gagnerait, et la tige tomberait.", "Quel moment doit être le plus grand pour que la tige revienne ?"],
          ["si *C* > 0", false, "Un ressort très faible ne suffit pas à redresser la masse.", "Le ressort ramène. Contre quel autre moment doit-il gagner ?"],
        ]),
        apres: { tex: [[tx`\ddot\theta+\dfrac{C-m\,g\,L}{J_\Delta}\,\theta=0`, "θ̈ + ((C − m·g·L)/J_Δ)·θ = 0"]], html: "<p>Pour osciller, le nombre devant *θ* doit être positif. C’est le montage de PC 2016 R, qui demande la valeur minimale de *C*.</p>" },
      } },

    /* ===== 7. Au bac ===== */
    { cle: "pc13-a", beat: 7, scene: "mobile", tag: pcs, set: R("pesant", { X: 0.35, ab: 1, pl: 1, tit: "PC 2013 R, le balancier d’une horloge", sub: "une barre homogène AB, axe (Δ) en A" }), sujet: "commencer un « établir l’équation »",
      text: [`Question 1-1 (${pts(P13.bareme[0])} pt) : « Par application de la relation fondamentale de la dynamique de rotation, établir l’équation différentielle du mouvement du pendule. »`, "Avant la relation, tu fais le bilan des forces."],
      pari: {
        label: "Ensuite, tu écris…",
        reveal: [{ p: { P: 1 }, d: 600 }, { p: { R: 1 }, d: 600 }],
        ...VF([
          ["les moments du poids et de l’axe", true, "Oui : la relation porte sur les moments."],
          ["la formule de *T*_{0} pour un fil", false, "Ce pendule n’est pas une bille au bout d’un fil, et la période n’est pas encore demandée.", "Relis le début de la question : quelle relation faut-il appliquer ?"],
          ["la deuxième loi, Σ*F⃗* = *m*·*a⃗*", false, "Elle décrit le mouvement du centre. Ici, on veut l’équation de l’angle.", "Relis le début de la question : quelle relation faut-il appliquer ?"],
        ]),
        apres: { tex: [
          [tx`\mathcal M(\vec R)=0,\quad\mathcal M(\vec P)=-m\,g\,\tfrac{\ell}{2}\sin\theta`, "ℳ(R⃗) = 0 et ℳ(P⃗) = −m·g·(ℓ/2)·sin θ"],
          [tx`-m\,g\,\tfrac{\ell}{2}\,\theta=\tfrac13\,m\,\ell^2\,\ddot\theta`, "−m·g·(ℓ/2)·θ = (1/3)·m·ℓ²·θ̈"],
          [tx`\ddot\theta+\dfrac{3g}{2\ell}\,\theta=0`, "θ̈ + (3g/(2ℓ))·θ = 0"],
        ], html: "<p>Voilà la copie. La deuxième ligne se sert de sin *θ* ≈ *θ* : écris-le.</p>" },
      } },
    { cle: "pc13-b", beat: 7, scene: "mobile", tag: pcs, set: R("pesant", { X: PETIT, T: simple(P13.L), tps: `0;${(2 * simple(P13.L)).toFixed(4)}`, ab: 1, pl: 1, tit: "PC 2013 R, le balancier d’une horloge", sub: "lâché sans vitesse, *θ*_{m} dans le sens positif" }), sujet: "écrire l’équation horaire",
      text: [`Question 1-2 (${pts(P13.bareme[1])} pt) : « Préciser la nature du mouvement du pendule pesant, et écrire son équation horaire θ(t) en fonction de t, θ_{m} et la periode propre T_{0}. »`, "On lâche la barre sans vitesse à *t* = 0."],
      pari: {
        label: "*θ*(*t*) = ?",
        reveal: [{ p: { av: 1 }, d: 4000, w: 200 }],
        ...VF([
          ["*θ*_{m}·cos(2π*t*/*T*_{0})", true, "Oui : à *t* = 0, *θ* = *θ*_{m}. Donc *φ* = 0."],
          ["*θ*_{m}·sin(2π*t*/*T*_{0})", false, "À *t* = 0, ta formule donne 0. La barre est pourtant écartée.", "Remplace *t* par 0. Trouves-tu l’angle de départ ?"],
          ["−*θ*_{m}·cos(2π*t*/*T*_{0})", false, "À *t* = 0, ta formule donne −*θ*_{m}. L’écart est dans le sens positif.", "Remplace *t* par 0. Trouves-tu l’angle de départ ?"],
        ]),
        apres: { html: `<p>La nature du mouvement : une rotation sinusoïdale. La question 1-3 (${pts(P13.bareme[2])} pt) fait montrer *T*_{0} = 2π·√(2*ℓ*/(3*g*)) : c’est le calcul de la barre de l’énigme.</p>` },
      } },
    calcul({ cle: "pc13-c", beat: 7, scene: "mobile", tag: pcs, set: R("pesant", { X: PETIT, ab: 1, lL: "*ℓ*", tit: "PC 2013 R, le balancier d’une horloge", sub: `*ℓ* = ${fr(P13.l, 1)} m` }), sujet: "calculer la longueur du pendule synchrone",
      text: [`Question 1-4 (${pts(P13.bareme[3])} pt) : « Calculer la valeur de la longueur L du pendule simple synchrone au pendule pesant étudié. »`, `La barre a une longueur *ℓ* = ${fr(P13.l, 1)} m, et *T*_{0} = 2π·√(2*ℓ*/(3*g*)).`] }),
    { cle: "pc14-a", beat: 7, scene: "courbe", tag: pcs, set: C("pc14", { tit: "PC 2014 R, la figure 3", sub: "la courbe *θ*(*t*) d’un pendule simple" }), sujet: "lire une période sur une courbe",
      text: [`Question 1 (${pts(P14.bareme[0])} pt) : « Déterminer graphiquement, la valeur de l’angle maximal θ_{m} et celle la période T_{0} de l’oscillateur. »`],
      pari: {
        label: "*T*_{0} = ?",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          [`${fr(P14.T, 0)} s`, true, "Oui : de crête à crête."],
          [`${fr(P14.T / 2, 0)} s`, false, "C’est le temps entre une crête et un creux : une demi-oscillation.", "Où la courbe reprend-elle exactement la même allure ?"],
          [`${fr(2 * P14.T, 0)} s`, false, "Tu as compté deux oscillations.", "Cherche la première crête après celle du départ."],
        ]),
        apres: { html: "<p>L’autre lecture est la hauteur d’une crête : *θ*_{m} = π/15, soit environ 0,21 rad.</p>" },
      } },
    calcul({ cle: "pc14-b", beat: 7, scene: "courbe", tag: pcs, set: C("pc14", { rv: 1, tit: "PC 2014 R, la figure 3", sub: "la courbe *θ*(t) d’un pendule simple" }), sujet: "calculer la longueur d’un pendule simple",
      text: [`Question 3 (${pts(P14.bareme[2])} pt) : « Calculer la longueur ℓ du pendule simple étudié. »`, `On prend g = ${fr(P14.g, 0)} m.s⁻² et π² = ${fr(P14.p2, 0)}.`] }),
    { cle: "pc25-a", beat: 7, scene: "mobile", tag: pcs, set: R("torsion", { X: 0.6, tit: "PC 2025 R, un pendule de torsion" }), sujet: "écrire la relation fondamentale pour un fil tordu",
      text: [`Question 1 (${pts(P25.bareme[0])} pt) : établir l’équation différentielle vérifiée par θ(t). Voici le début de la copie.`],
      deriv: [
        { tex: tx`\sum\mathcal M_\Delta=J_\Delta\,\ddot\theta`, alt: "Σℳ_Δ = J_Δ·θ̈", r: "la loi de la rotation" },
        { tex: tx`\mathcal M(\vec P)=\mathcal M(\vec R)=0`, alt: "ℳ(P⃗) = ℳ(R⃗) = 0", r: "poids et tension du fil : portés par l’axe" },
      ],
      pari: {
        label: "La ligne suivante est…",
        reveal: [{ p: { cp: 1 }, d: 900 }],
        ...VF([
          ["−C·*θ* = *J*_{Δ}·θ̈", true, "Oui : le couple de rappel, avec son signe."],
          ["C·*θ* = *J*_{Δ}·θ̈", false, "Il manque le signe du rappel.", "Le fil ramène. Quand *θ* est positif, quel est le signe de son moment ?"],
          ["−C·*θ* = *m*·θ̈", false, "Une rotation ne se décrit pas avec la masse seule.", "Relis la première ligne de la copie. Quelle grandeur est devant θ̈ ?"],
        ]),
        apres: { html: `<p>On finit par θ̈ + (C/*J*_{Δ})·*θ* = 0. La question 2-1 (${pts(P25.bareme[1])} pt) fait établir *T*_{0} = 2π·√(*J*_{Δ}/C) : tu connais les trois lignes.</p>` },
      } },
    { cle: "pc25-b", beat: 7, scene: "courbe", tag: pcs, set: C("pc25", { tit: "PC 2025 R, la figure 3", sub: "la vitesse angulaire du pendule" }), sujet: "trouver l’amplitude à partir de la vitesse angulaire",
      text: [`Question 2-2 (${pts(P25.bareme[2])} pt) : « La courbe de la figure 3 représente l’évolution temporelle de la vitesse angulaire θ̇(t). Déterminer T_{0} et θ_{m}. »`, `On lit *T*_{0} = ${fr(P25.T, 1)} s.`],
      pari: {
        label: "*θ*_{m} = ?",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          [`${fr(P25.X, 2)} rad`, true, `Oui : ${fr(P25.V, 2)} × ${fr(P25.T, 1)}/(2π).`],
          [`${fr(P25.V, 2)} rad`, false, "Tu as lu la crête. Mais cette courbe n’est pas celle de l’angle.", "Regarde l’unité écrite sur l’axe vertical. Est-ce celle d’un angle ?"],
          [`${fr(P25.Xf, 2)} rad`, false, "Tu as multiplié par 2π/*T*_{0} au lieu de diviser.", "La vitesse la plus grande vaut (2π/*T*_{0})·*θ*_{m}. Isole *θ*_{m}."],
        ]),
        apres: { tex: [[tx`\dot\theta_{max}=\dfrac{2\pi}{T_0}\,\theta_m`, "θ̇_max = (2π/T₀)·θ_m"]], html: "<p>En dérivant *θ*_{m}·cos(2π*t*/*T*_{0} + *φ*), le facteur 2π/*T*_{0} sort devant.</p>" },
      } },
    calcul({ cle: "pc25-c", beat: 7, scene: "courbe", tag: pcs, set: C("pc25", { rv: 1, tit: "PC 2025 R, la figure 3", sub: `*J*_{Δ} = 6,67.10^{−3} kg.m²` }), sujet: "calculer une constante de torsion",
      text: [`Question 2-3 (${pts(P25.bareme[3])} pt) : « Calculer C (on prend π² = 10 ). »`, `Le sujet donne J_{Δ} = 6,67.10⁻³ kg.m². Tu as T_{0} = ${fr(P25.T, 1)} s.`] }),
    { cle: "sm12-a", beat: 7, scene: "mobile", tag: sms, set: R("torsion", { X: 0.6, f2: 1, tit: "SM 2012 R, la tige et le fil", sub: "le fil est tenu en haut et en bas" }), sujet: "ajouter les couples de deux fils",
      html: () => passer("sm12-b"),
      text: ["Une tige est fixée à un fil vertical, tendu en haut et en bas. La partie du haut a pour constante C_{1}, celle du bas C_{2}.", "On tourne la tige d’un angle *θ* : les deux parties se tordent.", "En PC, un pendule à deux fils va plus loin que ton programme : tu peux passer cette étape."],
      pari: {
        label: "Le moment total des deux parties est…",
        reveal: [{ p: { cp: 1 }, d: 900 }],
        ...VF([
          ["−(C_{1} + C_{2})·*θ*", true, "Oui : les deux ramènent dans le même sens."],
          ["−(C_{1} − C_{2})·*θ*", false, "Ce serait vrai si la partie du bas aidait la tige à s’écarter.", "Dans quel sens la partie du bas fait-elle tourner la tige ?"],
          ["−C_{1}·C_{2}·*θ*", false, "Deux moments s’ajoutent, ils ne se multiplient pas.", "La relation fondamentale contient Σ𝓜. Que veut dire Σ ?"],
        ]),
        apres: { html: `<p>Le sujet écrit C = k/L : une partie plus courte est plus dure à tordre. Le fil entier a une longueur ℓ et une constante C_{0}. La partie du haut mesure z, celle du bas ℓ − z. Donc C_{1} = C_{0}·ℓ/z et C_{2} = C_{0}·ℓ/(ℓ − z).</p><p>Leur somme, C_{0}·ℓ²/(z·(ℓ − z)), donne l’équation à montrer à la question 1 (${pts(S12.bareme[0])} pt).</p>` },
      } },
    calcul({ cle: "sm12-b", beat: 7, scene: "courbe", tag: sms, set: C("sm12", { tit: "SM 2012 R, la figure 2", sub: "l’accélération angulaire en fonction de l’angle" }), sujet: "tirer une période de l’accélération",
      text: ["« La courbe de la figure 2 représente la variation de l’accélération angulaire de la tige en fonction de l’abscisse angulaire θ dans le cas où z = ℓ/2. »", `Question 3.1 (${pts(S12.bareme[2])} pt) : « Déterminer la valeur de T_{0} dans ce cas. »`] }),
    { cle: "bac-redige", beat: 7, scene: "mobile", tag: sms, set: R("pesant", { forme: "disque", X: 0.35, dd: 1, pl: 1, tit: "SM 2012 N, un pendule pesant", sub: "une tige, un disque à son bout" }), sujet: "rédiger l’équation et la période d’un pendule pesant",
      text: [`SM 2012, session normale. Une tige (masse m_{2}) porte un disque (masse m_{1}) : m_{1} + m_{2} = ${fr(1000 * N12.m, 0)} g. d = ${fr(100 * N12.d, 0)} cm ; J_{Δ} = 9,8.10⁻² kg.m² ; g_{0} = ${fr(N12.g, 1)} m.s⁻² ; π² = 10.`,
        "« En appliquant la relation fondamentale de la dynamique […], déterminer l’équation différentielle que vérifie l’angle θ dans le cas de faibles oscillations. »",
        "« Trouver, en fonction de J_{Δ}, d, m_{1}, m_{2} et g_{0} l’expression de la période propre T_{0} du pendule […]. Calculer T_{0}. »"],
      redige: { sur: 0.75, consigne: "Prends une feuille. Écris les deux réponses comme au bac. Ensuite, on compare.",
        indices: ["Commence par les forces, puis leurs moments par rapport à l’axe. La masse du pendule est m_{1} + m_{2}.", "Compare ton équation avec θ̈ = −(2π/T_{0})²·θ, puis remplace par les valeurs."],
        lignes: [
          { t: "J’ai écrit les moments : 0 pour l’axe, et −(m_{1} + m_{2})·g_{0}·d·sin θ pour le poids.", p: 0.125 },
          { t: "J’ai l’équation : θ̈ + ((m_{1} + m_{2})·g_{0}·d/J_{Δ})·θ = 0, avec sin θ ≈ θ.", p: 0.125 },
          { t: "J’ai comparé avec la solution, et j’ai l’expression : T_{0} = 2π·√(J_{Δ}/((m_{1} + m_{2})·g_{0}·d)).", p: 0.25 },
          { t: `J’ai la valeur avec son unité : T_{0} = ${fr(N12.T, 1)} s.`, p: 0.25 },
        ],
        note: `Le sujet compte ${pts(N12.bareme[0])} point pour l’équation et ${pts(N12.bareme[1])} pour la période. Le partage ligne par ligne est le nôtre. Le calcul : J_{Δ}/((m_{1} + m_{2})·g_{0}·d) = 0,098/(${fr(N12.m, 1)} × ${fr(N12.g, 1)} × ${fr(N12.d, 1)}) = ${fr(N12.r, 1)} s², en kilogrammes et en mètres. Si tu as trouvé 0,063 s, la masse était en grammes.` } },

    /* ===== 8. Retour et bilan ===== */
    { cle: "retour", beat: 8, scene: "mobile", set: R("rang", { cfg: "retour", tps: `0;${(3 * RET.T).toFixed(4)}`, tit: `La barre de ${cm(BAR.l)} et sa bille` }), sujet: "le fil synchrone de la barre et de sa bille",
      text: ["On colle au bout de la barre une petite bille de même masse *m*. Quel fil bat maintenant avec elle ?"],
      deriv: [
        { tex: tx`J_\Delta=\tfrac13\,m\,\ell^2+m\,\ell^2=\tfrac43\,m\,\ell^2`, alt: "J_Δ = m·ℓ²/3 + m·ℓ² = (4/3)·m·ℓ²", r: "la barre, plus la bille, ponctuelle" },
        { tex: tx`M=2m\ ;\quad d=\tfrac34\,\ell`, alt: "M = 2m ; d = 3ℓ/4", r: "G est entre le milieu et le bout" },
        { tex: tx`L=\dfrac{J_\Delta}{M\,d}`, alt: "L = J_Δ/(M·d)", r: "le pendule simple synchrone" },
      ],
      pari: {
        label: "Le fil synchrone mesure…",
        reveal: [{ p: { rv: 1, ac: 1 }, d: 500 }, { p: { av: 1 }, d: 4400, w: 200 }],
        ...VF([
          [cm(RET.L), true, "Oui : *L* = (4/3)/(2 × 3/4)·*ℓ* = 8*ℓ*/9."],
          [cm(BAR_L), false, "C’est le fil de la barre seule. La bille change *J*_{Δ}, la masse et *d*.", "Remplace *J*_{Δ}, *M* et *d* par leurs nouvelles valeurs."],
          [cm(BAR.l), false, "Ce serait la bille seule, au bout d’une barre sans masse.", "Calcule (4/3) divisé par (2 × 3/4)."],
        ]),
        apres: { html: "<p>La bille tire vers sa propre longueur, la barre vers la sienne. Le résultat est entre les deux.</p><p class=\"say fort\">Torsion, pesanteur ou ressort : toujours la même équation.</p>" },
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
      return /\u00a0[=≈×÷+−/]\u00a0/.test(mot) && o === f && !/<\/?(p|div)\b/.test(mot) ? `<span class="pe-nc">${mot}</span>` : mot;
    }
    return mot.split(/(?=\u00a0[=≈]\u00a0)/).map((m) => (long(m) <= 30 ? m : m.replace(/\u00a0([×÷+−])\u00a0/g, "\u00a0<wbr>$1\u00a0"))).join("").replace(/\u00a0([=≈])\u00a0/g, "\u00a0<wbr>$1\u00a0");
  }).join(" ");
  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? souder(s.replace(/<i>J<\/i>/g, "<i class=\"pe-j\">J</i>").replace(/<i>T<\/i> /g, "<i class=\"pe-t\">T</i> ").replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (rad·s⁻¹|rad·s⁻²|m·s⁻¹|m·s⁻²|m\.s⁻²|kg·m²|kg\.m²|N·m·rad⁻¹|N\.m\.rad⁻¹|N·m⁻¹|N·m|rad|cm|mg|kg|g|m|s⁻¹|s|N|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2"))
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
    couple: { t: "couple de rappel", d: "Le moment qu’exerce un fil tordu. Il ramène toujours vers la position où le fil n’est pas tordu. Il vaut −*C*·*θ*." },
    amplitude: { t: "amplitude", d: "Le plus grand angle atteint, compté depuis la position d’équilibre. Elle se note *θ*_{m}, en radians. Elle est toujours positive." },
    pesant: { t: "pendule pesant", d: "Un solide qui oscille autour d’un axe horizontal, ramené par son poids." },
    simple: { t: "pendule simple", d: "Une masse ponctuelle au bout d’un fil inextensible et sans masse. C’est un pendule pesant dont toute la masse est au même endroit." },
    synchrone: { t: "synchrone", d: "Qui bat au même rythme : de même période. Le pendule simple synchrone d’un pendule pesant a la même période que lui." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- les calculs à taper : la valeur, ce qui s'affiche une fois trouvée, les erreurs qu'on reconnaît à leur résultat ---------- */
  S.calc = {};
  const CALC = {
    "pc13-c": { nom: "*L*", unite: "m", ex: "2,4", val: P13.L, p: {},
      bon: `Les deux périodes sont égales : *L*/*g* = 2*ℓ*/(3*g*), donc *L* = 2*ℓ*/3 = <b>${fr(P13.L, 1)} m</b>.`,
      pieges: [[P13.l, "C’est la longueur de la barre. Sa matière est répartie, pas rassemblée au bout."], [P13.l / 2, "C’est la distance de l’axe à G. Le pendule synchrone n’a pas toute sa masse en G."], [1.5 * P13.l, "Tu as retourné la fraction : c’est 2/3, pas 3/2."]],
      sinon: "Écris que 2π·√(*L*/*g*) est égal à la période de la barre, puis simplifie." },
    "pc14-b": { nom: "*ℓ*", unite: "m", ex: "2,4", val: P14.L, p: { rv: 1 },
      bon: `On élève *T*_{0} = 2π·√(*ℓ*/*g*) au carré : *ℓ* = *g*·*T*_{0}²/(4π²) = 10 × 4/40 = <b>${fr(P14.L, 1)} m</b>.`,
      pieges: [[(P14.T * P14.g) / (2 * Math.PI), "Tu as oublié d’élever au carré. Mets *T*_{0} = 2π·√(*ℓ*/*g*) au carré, des deux côtés."], [(P14.T * P14.g) / 40, "*T*_{0} doit être au carré, comme 2π."], [P14.g * P14.T ** 2, "Il manque la division par 4π²."]],
      sinon: "Élève *T*_{0} = 2π·√(*ℓ*/*g*) au carré, isole *ℓ*, puis remplace." },
    "pc25-c": { nom: "C", unite: uC, ex: "3,2 × 10^-4", val: P25.C, p: { rv: 1 },
      bon: `On élève *T*_{0} = 2π·√(*J*_{Δ}/C) au carré : C = 4π²·*J*_{Δ}/*T*_{0}² = 40 × 6,67·10⁻³/16 = <b>${sciF(P25.C, 2)} ${uC}</b>.`,
      pieges: [[(40 * P25.J) / P25.T, "Tu as oublié le carré de *T*_{0}."], [(2 * Math.PI * P25.J) / P25.T, "Tu as oublié d’élever au carré : 2π et *T*_{0} le sont tous les deux."], [(2 * Math.PI * P25.J) / P25.T ** 2, "2π doit être au carré, comme *T*_{0}."], [P25.J / P25.T ** 2, "Il manque 4π²."], [40 * P25.J * P25.T ** 2, "On divise par *T*_{0}², on ne multiplie pas."], [P25.T ** 2 / (40 * P25.J), "Tu as retourné la fraction."]],
      sinon: "Élève *T*_{0} = 2π·√(*J*_{Δ}/C) au carré, isole C, puis remplace." },
    "sm12-b": { nom: "*T*_{0}", unite: "s", ex: "2,4", val: S12.T, p: { rv: 1 },
      bon: `Une division vaut 8 rad.s⁻² en hauteur et π/16 rad en largeur. Au bout de la droite, *θ* = π/4 et θ̈ = −${fr(S12.A, 0)}. Donc (2π/*T*_{0})² = −θ̈/*θ* = ${fr(S12.w2, 0)} s⁻², et *T*_{0} = <b>${fr(S12.T, 2)} s</b>.`,
      pieges: [[(2 * Math.PI) / S12.w2, "Tu as oublié la racine : −θ̈/*θ* vaut (2π/*T*_{0})²."], [2 * Math.PI * Math.sqrt(S12.w2), "Tu as retourné la fraction : *T*_{0} = 2π/√(−θ̈/*θ*)."], [S12.T * Math.SQRT2, "Relis les deux échelles : chaque flèche couvre deux divisions."], [S12.w2, "C’est (2π/*T*_{0})². Il reste à en tirer *T*_{0}."], [S12.T / Math.SQRT2, "Relis les deux échelles : chaque flèche couvre deux divisions."], [1 / Math.sqrt(S12.w2), "Il manque 2π."]],
      sinon: "Prends un bout de la droite : lis *θ* et θ̈ avec les deux échelles. Puis (2π/*T*_{0})² = −θ̈/*θ*." },
  };

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["t0-torsion", "la période du pendule de torsion"], ["bras", "le bras de levier du poids"], ["ed-petit", "l’équation du pendule pesant"], ["synchrone", "le pendule simple synchrone"], ["compose", "un ressort et une poulie"], ["pc25-b", "l’amplitude tirée de la vitesse angulaire"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["barre-pari", "tu avais choisi le bon fil", "le fil de 40 cm t’avait surpris"], ["petit-angle", "tu savais que l’écart est minuscule aux petits angles", "l’écart minuscule entre l’angle et son sinus t’avait surpris"], ["masse-pari", "tu avais vu que la masse ne change rien au pendule simple", "les deux billes battant ensemble t’avaient surpris"], ["compose-pari", "tu avais vu que la poulie lourde ralentit tout", "l’effet de la poulie lourde t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/pendules/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Le pendule de torsion : exercice 1.</li><li>Le pendule simple, sur Terre et ailleurs : exercice 2.</li><li>Un tableau de mesures : exercice 3.</li><li>Lire une courbe : exercice 4.</li><li>Le pendule simple synchrone : exercice 5.</li><li>Une masse au-dessus de l’axe : exercice 6.</li><li>Un ressort et une poulie : exercice 7.</li><li>Établir l’équation d’un pendule pesant : exercice 8.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : L, m, θ_m et la pesanteur ---------- */
  S.peCib = false;                                                     // défi réussi
  const CTL = {
    reglages: {
      html: () => `<div class="ctl"><p class="pe-res" id="pe-res" aria-live="polite"></p>
<p class="small" id="pe-etat" aria-live="polite"></p>
<div class="ctl-btns"><button type="button" class="ctl-btn" id="pe-lune">Va sur la Lune</button><button type="button" class="ctl-btn" id="pe-long">Change la longueur</button><button type="button" class="ctl-btn alt" id="pe-terre">Reviens sur Terre</button><button type="button" class="ctl-btn alt" id="pe-go">Lâcher</button></div>
<div class="nw-cur">
<label><span><i>L</i></span><input id="pe-l" type="range" min="0" max="${REG.L.length - 1}" step="1" value="${REG.L.length - 1}" aria-label="Longueur du fil, en mètres"><output id="pe-lo" for="pe-l"></output></label>
<label><span><i>m</i></span><input id="pe-m" type="range" min="0" max="${REG.m.length - 1}" step="1" value="1" aria-label="Masse de la bille, en grammes"><output id="pe-mo" for="pe-m"></output></label>
<label><span><i>θ</i><sub>m</sub></span><input id="pe-x" type="range" min="0" max="${REG.X.length - 1}" step="1" value="1" aria-label="Amplitude, en radians"><output id="pe-xo" for="pe-x"></output></label></div>
<p class="say fort" id="pe-fort" hidden>Aux petits angles, ni la masse ni l’amplitude ne changent la période : seulement la longueur et la pesanteur.</p></div>`,
      init() {
        const s = scenes.mobile, il = $("#pe-l"), im = $("#pe-m"), xi = $("#pe-x"), lune = $("#pe-lune"), terre = $("#pe-terre"), et = $("#pe-etat"), fort = $("#pe-fort");
        if (!il || !im || !xi) return;
        let g = G, bm = false, bx = false;                                // après la réussite : la masse et l’amplitude ont-elles bougé ?
        const maj = () => {
          const L = REG.L[Number(il.value)], m = REG.m[Number(im.value)], X = REG.X[Number(xi.value)], T = simple(L, g), ok = reussi(L, g);
          $("#pe-lo").textContent = `${fr(L, 2)} m`; $("#pe-mo").textContent = `${fr(1000 * m, 0)} g`; $("#pe-xo").textContent = `${fr(X, 2)} rad`;
          $("#pe-res").innerHTML = `<span class="pe-nc"><i class="pe-t">T</i><sub>0</sub> = ${fr(T, 1)} s</span> <span class="pe-nc">· ${g === G ? "sur Terre" : "sur la Lune"}</span>`;
          Object.assign(s.p, { L, m, X, T, av: 0 }); s.render();
          if (ok) S.peCib = true;
          et.textContent = ok ? (bm && bx ? "La période n’a pas bougé." : bm ? "Change maintenant l’amplitude." : "Réussi. Change maintenant la masse, puis l’amplitude.") : g === G ? "Tu es encore sur Terre." : T > REG.cible ? "Trop lent." : "Trop rapide.";
          lune.disabled = g === G_LUNE; terre.disabled = g === G; fort.hidden = !(bm && bx); ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        for (const i of [il, im, xi]) i.addEventListener("input", () => { if (S.peCib) { bm = bm || i === im; bx = bx || i === xi; } geste(); });
        lune.addEventListener("click", () => { g = G_LUNE; geste(); });
        terre.addEventListener("click", () => { g = G; geste(); });
        $("#pe-long").addEventListener("click", () => { il.value = String((Number(il.value) + 1) % REG.L.length); geste(); });
        $("#pe-go").addEventListener("click", () => { ctx.stop(); s.p.av = 0; s.render(); ctx.tween(s, { av: 1 }, 4000); });
        maj();
      },
    },
    // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
    calc: {
      html: (st) => { const c = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${ix(c.nom)} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${c.ex}"><span class="unite">${c.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
      init(st) {
        const c = CALC[st.cle], e = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 });
        const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (t) => { fb.innerHTML = ctx.html(pct(ix(t))); ctx.renderMath(fb); };
        const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, c.p); sc.render(); ctx.majNav(); };
        if (e.ok) { inp.value = e.val; dire(c.bon); fini(); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const v = lireNombre(inp.value.replace(/\s*(m|s|N[·.\s]?m.*)\s*$/i, ""));
          if (!Number.isFinite(v)) { fb.innerHTML = ctx.html(pct(ix(`Écris seulement un nombre, en ${c.unite}. Par exemple ${c.ex}.`))); return; }
          if (proche(v, c.val, { rel: 0.03 })) { e.ok = true; e.val = inp.value; ctx.memoriser(); dire(`Oui. ${c.bon}`); fini(); $("#next").focus(); }
          else { e.essais++; ctx.memoriser(); const dix = Math.log10(Math.abs(v / c.val)), n10 = Math.round(dix), p = v > 0 && n10 && Math.abs(dix - n10) < 0.013 ? [0, "Tes chiffres sont bons, pas la puissance de dix. Reprends les exposants et les unités."] : c.pieges.filter(([x]) => proche(v, x, { rel: 0.03 })).sort((a, b) => Math.abs(v - a[0]) - Math.abs(v - b[0]))[0]; dire(`<b>Pas tout à fait.</b> ${p ? p[1] : c.sinon}`); }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (k) => { if (k.key === "Enter" && inp.value.trim()) { k.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { e.ok = e.vu = true; ctx.memoriser(); dire(c.bon); fini(); ctx.voir(fb); $("#next").focus(); });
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
    // ce que l'élève a calculé : gardé avec ses réponses, sur son appareil
    etat: () => ({ calc: S.calc, cib: S.peCib }),
    retablir(o) { S.calc = (o && o.calc) || {}; S.peCib = !!(o && o.cib); },
    reset() { S.peCib = false; S.calc = {}; },
    plain: (s) => s.replace(/⃗/g, "").replace(/θ\u0308/g, "thêta seconde").replace(/θ\u0307/g, "thêta point").replace(/[xz]\u0308|ẍ/g, (m) => `${m === "ẍ" ? "x" : m[0]} seconde`).replace(/θ/g, "thêta").replace(/ℳ|𝓜/g, "M").replace(/_Δ/g, " delta").replace(/→/g, " vers ").replace(/N·m·rad⁻¹/g, " newtons mètres par radian ").replace(/rad·s⁻²/g, " radians par seconde carrée ").replace(/rad·s⁻¹/g, " radians par seconde ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/kg·m²/g, " kilogrammes mètres carrés ").replace(/N·m/g, " newtons mètres "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
