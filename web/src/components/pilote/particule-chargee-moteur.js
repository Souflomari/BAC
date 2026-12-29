/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La particule chargée dans un champ uniforme », V3 (plan : docs/refonte/specs/particule-chargee.md).
 *
 * Dix parties, 40 étapes : l'énigme (deux couloirs, une même force, une seule vitesse qui change), ce qu'il faut savoir,
 * entre les plaques et jusqu'à l'écran (programme SM), la force magnétique, le cercle, la déflexion magnétique, le retour à
 * l'énigme, trois sujets du bac (PC 2016 N ; SM 2016 R et 2021 N), le bilan. Les parties électriques sont hors examen PC :
 * elles le disent et se sautent d'un bouton.
 *
 * Les scènes vivent dans particule-chargee-scenes-{a,b}.js, les données sourcées et les calculs dans
 * particule-chargee-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./particule-chargee-autrement";
import {
  fr, TN, TS, sciF, outilsMvt, G, ME, QE, UMA,
  SAV, SAV_AN, SAV_F1, ENI, ENI_E, ENI_B, ENI_GAIN, P_E, PL, PLQ, E_FAUX_PROD, E_FAUX_CM, PL50, PL50L, CE, CER, CER2, DB, DBR,
  ION, rIon, R_CIBLE, N16, R18, R16, N21, COPIE3,
} from "./particule-chargee-outils";
import { scenesA } from "./particule-chargee-scenes-a";
import { scenesB } from "./particule-chargee-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uv = "m·s⁻¹", ua = "m·s⁻²", ue = "V·m⁻¹";
  const cm = (x, d = 1) => fr(100 * x, d), mT = (x, d = 1) => fr(1000 * x, d);
  const v0E = sciF(ENI.v0, 1), lE = cm(ENI.l), FE = sciF(ENI_E.F, 1), vS = sciF(ENI_E.v, 2), vSb = sciF(ENI.v0, 2), gain = fr(ENI_GAIN, 0);
  const v0P = sciF(PL.v0, 1), UP = fr(PL.U, 0), dP = cm(PL.d), lP = cm(PL.l), LP = cm(PL.L, 0), yP = fr(1000 * PLQ.y, 1), dP2 = fr(1000 * PL.d / 2, 0), DP = cm(PLQ.D);
  const milliers = (x) => fr(x, 0).replace(/(\d)(?=(\d{3})+$)/g, "$1\u202f");
  const EP = milliers(PLQ.E), D50 = cm(PL50.D), D50L = cm(PL50L.D);
  const BC = mT(CE.B), BC2 = mT(2 * CE.B), RC = cm(CER.R), RC2 = cm(CER2.R);
  const thB = fr(ENI_B.th, 0), RB = cm(ENI_B.R), RD = cm(DBR.R), thD = fr(DBR.th, 0), DD = cm(DBR.Dap);
  const b16 = N16.bareme.map((b) => fr(b, b * 4 % 2 ? 2 : b % 1 ? 1 : 0)), bR = R16.bareme.map((b) => fr(b, b * 4 % 2 ? 2 : 1)), b21 = N21.bareme.map((b) => fr(b, b * 4 % 2 ? 2 : 1));
  const puisF = Math.round(Math.log10(ENI_E.F / P_E));

  /* ---------- les pièges du bilan (scène `quiz`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "", big: "Électron, *B⃗* vers l’arrière :", sub: "« *F⃗* a le sens de *v⃗* ∧ *B⃗* »", r1: "*F⃗* = *q*·*v⃗* ∧ *B⃗*, avec *q* < 0", r2: "*F⃗* est opposée à *v⃗* ∧ *B⃗*" },
    { titre: "Une copie", tag: "", big: "« *R* = *m*·*V*/(*e*·*B*),", sub: "donc le mouvement est circulaire uniforme »", r1: "sur la tangente : *m*·d*V*/d*t* = 0, donc *V* est constante", r2: "alors ρ est constant : c’est un cercle" },
    { titre: "Une copie", tag: "", big: `« *y*(ℓ) = ${fr(COPIE3.y, 1)} cm < *d* = ${fr(COPIE3.d, 1)} cm,`, sub: "donc l’électron sort des plaques »", r1: `entrée au milieu : la plaque est à *d*/2 = ${fr(COPIE3.d / 2, 1)} cm`, r2: `${fr(COPIE3.y, 1)} > ${fr(COPIE3.d / 2, 1)} : il heurte la plaque` },
  ];
  const FIN = [
    ["*F⃗* = *q*·*v⃗* ∧ *B⃗* : perpendiculaire à *v⃗* et à *B⃗*", "au repos : pas de force ; *q* < 0 : sens opposé à *v⃗* ∧ *B⃗*"],
    ["*v⃗*_{0} ⊥ *B⃗* : mouvement circulaire uniforme", "tangente : *v* = *v*_{0} ; normale : *R* = *m*·*v*_{0}/(|*q*|·*B*)"],
    ["Hors du champ : une droite", "plus de force : la direction de sortie est gardée"],
    ["Déflexion magnétique : sin θ = ℓ/*R*", "sur l’écran, θ petit : *D* ≈ *L*·ℓ/*R*"],
    ["SM : *F⃗* = *q*·*E⃗* et *E* = *U*/*d*", "*E⃗* va de la plaque + vers la plaque −"],
    ["SM : une parabole, *y* = |*q*|·*E*·*x*²/(2·*m*·*v*_{0}²)", "force constante, comme un projectile"],
    ["SM : *D* = *L*·tan θ, en 1/*v*_{0}²", "l’électron sort si *y*(ℓ) < *d*/2"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau : *x* italique, *a⃗* vecteur (KaTeX), _{…} indice, ^{…} exposant ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const subTex = (s) => (/^[A-Za-z0-9]$/.test(s) ? s : /^[A-Za-z]{2,}$/.test(s) ? `\\mathrm{${s}}` : s.replace(/→/g, "\\to "));
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vec = [];
    return p
      .replace(/_(?!\{)([A-Za-z0-9]+)/g, "_{$1}")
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
  const saut = (cle, vers, oui, non) => ({
    get html() {
      return ctx.juste(cle)
        ? `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`
        : `<p class="small">${non}</p>`;
    },
  });
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const C = (decor, o) => ({ jeu: "couloirs", decor, tit: "", sub: "", lect: "", tr: 0, dep: 0, dr: 0, fl: 0, sg: 0, fe: 0, lg: 0, vit: 0, chp: "e", U: PL.U, v0: PL.v0, gh: 0, rep: 0, cy: 0, cd: 0, pr: 0, cD: 0, q: -1, va: 0, fo: 0, f: 0, fk: 1, B: CE.B, ctr: 0, tri: 0, f0: 0, tr2: 0, rv: 0, ...o });
  const SM = "Programme SM · hors examen PC";
  const horsPC = "Programme SM seulement, hors examen PC (pour aller plus loin).";
  const passer = (cle) => () => `<button type="button" class="ctl-btn alt saut" data-aller="${cle}">Passer à la suite →</button>`;
  const subP = sv(`*U* = ${UP} V · *d* = ${dP} cm · *v*_{0} = ${v0P} ${uv}`);
  const lireTrace = "<p>1. *F⃗* est du côté où la trace se courbe.</p><p>2. On cherche le sens de *v⃗* ∧ *B⃗*.</p><p>3. Même sens : *q* > 0. Sens opposés : *q* &lt; 0.</p>";

  /* ---------- les 10 parties (40 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Entre les plaques", court: "Plaques" },
    { name: "Jusqu’à l’écran", court: "Écran" },
    { name: "La force magnétique", court: "Force" },
    { name: "Le cercle", court: "Cercle" },
    { name: "La déflexion magnétique", court: "Déflexion" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (2 étapes) ===== */
    { cle: "couloirs-pari", beat: 0, scene: "mobile", set: C("double", { tit: "Deux couloirs", sub: sv(`*v*_{0} = ${v0E} ${uv} · à l’entrée, *F* = ${FE} N`) }),
      text: [`Voici deux couloirs de ${lE} cm. Un électron entre dans chacun. Le premier est électrique : la force y est constante, comme un poids. Le second est magnétique.`, "À l’entrée, la force a la même valeur dans les deux. (Le couloir électrique est hors examen PC.)"],
      pari: {
        label: "L’électron sort plus vite…",
        reveal: [{ p: { tr: 1 }, d: 2600 }, { p: { vit: 1 }, d: 700 }],
        ...BET([
          ["des deux couloirs", "Tu penses qu’une force fait toujours gagner de la vitesse. Dans le couloir magnétique, la vitesse n’a pas changé."],
          ["d’un seul couloir", "Dans le couloir électrique, la vitesse augmente. Dans l’autre, elle garde sa valeur.", 1],
          ["d’aucun des deux", "Tu penses qu’une force de côté ne fait que tourner. Dans le couloir électrique, la vitesse a pourtant augmenté."],
        ]),
        apres: { html: `<p>Couloir électrique : ${gain} % de vitesse en plus. Couloir magnétique : rien. Une force agit pourtant tout du long. Pourquoi la vitesse n’y gagne-t-elle rien ?</p>` },
      } },
    { cle: "poids", beat: 0, scene: "mobile", set: C("double", { tr: 1, vit: 1, tit: "Et le poids ?", sub: "l’électron, dans les deux couloirs" }), sujet: "le poids d’une particule chargée est négligeable",
      text: ["Une autre force agit sur l’électron : son poids. Compte-t-elle ?", `Masse de l’électron : *m* = ${sciF(ME, 2)} kg. Force à l’entrée : *F* = ${FE} N. On prend *g* = ${fr(G, 0)} ${ua}.`],
      pari: {
        label: "Le poids, comparé à *F*, est…",
        ...VF([
          [`environ 10^{${puisF}} fois plus petit`, true, `Oui : *P* = *m*·*g* ≈ ${sciF(P_E, 1)} N.`],
          [`environ 10^{${puisF}} fois plus grand`, false, "Tu as inversé le rapport. L’exposant le plus négatif donne le nombre le plus petit.", "Calcule *P* = *m*·*g*, puis compare les deux exposants."],
          ["du même ordre de grandeur", false, "Tu supposes que le poids compte toujours. Calcule-le : la masse de l’électron est minuscule.", "Combien vaut *m*·*g* ?"],
        ]),
        apres: { html: "<p>On néglige le poids. Dans une copie, on l’écrit : « le poids est négligeable devant la force électrique ou magnétique ».</p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "mobile", set: C("virage", { tit: "Un virage", sub: "à vitesse constante" }), sujet: "l’accélération normale v²/ρ",
      text: ["Dans le couloir magnétique, l’électron tourne sans aller plus vite. Pour le comprendre, un rappel sur les virages.", `Un mobile prend un virage de rayon ${fr(SAV.r, 1)} m, à la vitesse constante de ${fr(SAV.v, 1)} ${uv}.`],
      verifie: {
        label: "L’accélération normale *a*_{N} vaut…",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          [`${fr(SAV_AN, 1)} ${ua}`, true, `Oui : *a*_{N} = *v*²/ρ = ${fr(SAV.v, 1)}²/${fr(SAV.r, 1)} = ${fr(SAV_AN, 1)} ${ua}.`],
          [`${fr(SAV_F1, 1)} ${ua}`, false, "Tu as divisé *v* par ρ. La vitesse est au carré dans *a*_{N}.", "Quelle est l’unité de *v*/ρ ? Est-ce celle d’une accélération ?"],
          [`0 ${ua}`, false, "Tu penses que vitesse constante veut dire accélération nulle. Dans un virage, la direction de *v⃗* change : il y a une accélération.", "Le vecteur *v⃗* garde-t-il sa direction ?"],
        ]),
        apres: {
          tex: [[tx`a_N=\dfrac{v^2}{\rho}\ ;\ a_T=\dfrac{\mathrm{d}v}{\mathrm{d}t}`, "a_N = v²/ρ ; a_T = dv/dt"]],
          get html() { return ctx.juste("sav-test") ? `<button type="button" class="ctl-btn alt saut" data-aller="thomson-pari">Je le sais : passer à la suite →</button>` : `<p>*a⃗* pointe vers le centre du virage.</p>`; },
        },
      } },

    /* ===== 2. Entre les plaques (5 étapes, SM) ===== */
    { cle: "thomson-pari", beat: 2, scene: "mobile", tag: SM, set: C("plaques", { sg: 1, tit: "L’expérience de Thomson, 1897", sub: "les rayons cathodiques" }), html: passer("immobile-pari"),
      text: [horsPC, "En 1897, Thomson fait passer des rayons entre deux plaques chargées. Il pense qu’ils sont faits de charges négatives."],
      pari: {
        label: "Entre les plaques, la force est dirigée…",
        reveal: [{ p: { tr: 1 }, d: 1800 }, { p: { fe: 1 }, d: 700 }, { p: { fl: 1 }, d: 1200 }],
        ...BET([
          ["vers la plaque +", "Une charge négative est attirée par la plaque + : les rayons se courbent de ce côté.", 1],
          ["vers la plaque −", "Tu penses qu’une charge négative va vers le −. Deux charges de même signe se repoussent."],
          ["vers la sortie, le long de *v⃗*_{0}", "Tu penses que la force suit la vitesse. La force électrique suit le champ, pas le mouvement."],
        ]),
        apres: { tex: [[tx`\vec{F}=q\,\vec{E}`, "F⃗ = q·E⃗"]], html: "<p>*E⃗* va de la plaque + vers la plaque −. Ici *q* &lt; 0 : *F⃗* est opposée à *E⃗*.</p>" },
      } },
    { cle: "e-u-d", beat: 2, scene: "mobile", tag: SM, set: C("plaques", { sg: 1, cd: 1, tit: "La valeur du champ", sub: `*U* = ${UP} V · *d* = ${dP} cm` }), sujet: "E = U/d, avec d en mètres",
      text: ["Entre les plaques, le champ est uniforme : partout la même direction, le même sens, la même valeur.", `Sa valeur se mesure en volts par mètre. La tension est de ${UP} V, l’écart entre les plaques de ${dP} cm.`],
      pari: {
        label: ix("*E* = ?"),
        ...VF([
          [`${EP} ${ue}`, true, `Oui : *E* = *U*/*d* = ${UP}/${fr(PL.d, 3)} = ${EP} ${ue}.`],
          [`${fr(E_FAUX_PROD, 0)} ${ue}`, false, "Tu as multiplié *U* par *d*. Des volts par mètre viennent d’une division.", "Quelle opération donne des volts par mètre ?"],
          [`${fr(E_FAUX_CM, 0)} ${ue}`, false, `Tu as gardé *d* en centimètres. ${dP} cm = ${fr(PL.d, 3)} m.`, "Dans quelle unité faut-il mettre *d* ?"],
        ]),
        apres: { tex: [[tx`E=\dfrac{U}{d}`, "E = U/d"]] },
      } },
    { cle: "analogie", beat: 2, scene: "mobile", tag: SM, set: C("plaques", { sg: 1, fe: 1, rep: 1, tit: "Une seule force", sub: subP }), sujet: "les équations différentielles entre les plaques",
      text: ["On écrit la deuxième loi, comme pour un projectile.", "On choisit *j⃗* dans le sens de *F⃗* : vers la plaque +."],
      deriv: [
        { tex: tx`\text{système : l'électron}`, alt: "système : l’électron", r: "référentiel terrestre supposé galiléen" },
        { tex: tx`q\,\vec{E}=m\,\vec{a}`, alt: "q·E⃗ = m·a⃗", r: "le poids est négligé : une seule force" },
      ],
      pari: {
        label: "Les équations différentielles :",
        reveal: [{ p: { fl: 1, tr: 1 }, d: 1800 }],
        ...VF([
          ["d*v*_{x}/d*t* = 0 ; d*v*_{y}/d*t* = |*q*|·*E*/*m*", true, "Oui : la force est tout entière sur l’axe O*y*."],
          ["d*v*_{x}/d*t* = |*q*|·*E*/*m* ; d*v*_{y}/d*t* = 0", false, "Tu as permuté les axes. *F⃗* est perpendiculaire aux plaques, donc portée par *j⃗*.", "Quel vecteur du repère a la direction de *F⃗* ?"],
          ["d*v*_{x}/d*t* = 0 ; d*v*_{y}/d*t* = |*q*|·*E*", false, "Tu as oublié la masse : |*q*|·*E* est une force, pas une accélération.", "|*q*|·*E* s’exprime en newtons. Et d*v*_{y}/d*t* ?"],
        ]),
        apres: { html: "<p>La force est constante : même direction, même valeur partout. C’est un projectile, avec |*q*|·*E*/*m* à la place de *g*. Mais cette accélération dépend de la particule.</p>" },
      } },
    { cle: "trajectoire-e", beat: 2, scene: "mobile", tag: SM, set: C("plaques", { sg: 1, fe: 1, rep: 1, tit: "La trajectoire", sub: subP }), sujet: "y = |q|·E·x²/(2·m·v₀²)",
      text: ["L’électron entre en O, avec *v⃗*_{0} parallèle aux plaques."],
      deriv: [
        { tex: tx`x=v_0\,t\ ;\ y=\dfrac{1}{2}\dfrac{|q|E}{m}\,t^2`, alt: "x = v₀·t ; y = ½·(|q|·E/m)·t²", r: "les équations horaires : deux primitives" },
        { tex: tx`t=\dfrac{x}{v_0}`, alt: "t = x/v₀", r: "on tire *t* de la plus simple" },
      ],
      pari: {
        label: "On remplace *t* dans *y* :",
        reveal: [{ p: { tr: 1 }, d: 1600 }],
        ...VF([
          ["*y* = |*q*|·*E*·*x*²/(2·*m*·*v*_{0}²)", true, "Oui : *t*² = *x*²/*v*_{0}²."],
          ["*y* = |*q*|·*E*·*x*²/(2·*m*·*v*_{0})", false, "Tu as mis *x* au carré, pas *v*_{0}. Le carré porte sur tout le quotient.", "(*x*/*v*_{0})² = ?"],
          ["*y* = |*q*|·*E*·*x*²/(*m*·*v*_{0}²)", false, "Tu as perdu le ½ de la primitive de *t*.", "Que devient le ½ de la première ligne ?"],
        ]),
        apres: { html: "<p>C’est une parabole. Si *v⃗*_{0} est nulle, ou le long de *E⃗*, l’équation *q*·*E⃗* = *m*·*a⃗* reste la même, mais la trajectoire est une droite.</p>" },
      } },
    { cle: "sortie", beat: 2, scene: "mobile", tag: SM, set: C("plaques", { sg: 1, tr: 1, cy: 1, cd: 1, tit: "Sort-il des plaques ?", sub: `ℓ = ${lP} cm · *d* = ${dP} cm · *y*(ℓ) = ${yP} mm` }), sujet: "la condition de sortie : y(ℓ) < d/2",
      text: ["L’électron est entré au milieu, à égale distance des deux plaques. Au bout des plaques, *x* = ℓ."],
      pari: {
        label: "L’électron sort des plaques si…",
        reveal: [{ p: { lect: `${yP} mm < *d*/2 = ${dP2} mm` }, d: 1 }],
        ...VF([
          ["*y*(ℓ) < *d*/2", true, "Oui : du milieu à une plaque, il y a *d*/2."],
          ["*y*(ℓ) < *d*", false, "Tu as pris l’écart entier. L’électron part du milieu : il n’a que la moitié de *d* devant lui.", "Quelle distance sépare O de la plaque du haut ?"],
          ["*y*(ℓ) < ℓ/2", false, "Tu as pris la moitié de la longueur des plaques. *y* se mesure dans l’autre direction, vers une plaque.", "Qu’est-ce que l’électron risque de toucher ?"],
        ]),
        apres: { html: `<p>${yP} mm < ${dP2} mm : il sort.</p>` },
      } },

    /* ===== 3. Jusqu'à l'écran (3 étapes, SM) ===== */
    { cle: "apres-plaques", beat: 3, scene: "mobile", tag: SM, set: C("loin", { tr: 1, tit: "Au bord des plaques", sub: "la même expérience, vue de plus loin" }), html: passer("immobile-pari"),
      text: [horsPC, "L’électron arrive au bord. Après les plaques, il n’y a plus de champ, jusqu’à l’écran."],
      pari: {
        label: "Ensuite, l’électron…",
        reveal: [{ p: { dr: 1 }, d: 1800 }],
        ...BET([
          ["va tout droit, dans la direction de sortie", "Plus aucune force : le vecteur vitesse ne change plus.", 1],
          ["continue de se courber, sur la parabole", "Tu prolonges la courbe. Sans force, plus rien ne change la direction."],
          ["reprend la direction d’entrée, à l’horizontale", "Tu penses que, la force partie, la vitesse revient comme avant. Elle garde ce que la force lui a donné."],
        ]),
        apres: { html: "<p>C’est le principe d’inertie : hors du champ, le mouvement est rectiligne uniforme.</p>" },
      } },
    { cle: "deflexion", beat: 3, scene: "mobile", tag: SM, set: C("loin", { tr: 1, dr: 1, pr: 1, cD: 1, tit: "La déflexion", sub: `ℓ = ${lP} cm · *L* = ${LP} cm` }), sujet: "la déflexion électrostatique D = L·tan θ",
      text: ["*D* est la [[deflexion|déflexion]] : la distance, sur l’écran, entre le point touché sans champ et le point touché avec le champ.", "*L* va du milieu des plaques à l’écran."],
      deriv: [
        { tex: tx`\tan\theta=\dfrac{v_y}{v_0}=\dfrac{|q|E\,\ell}{m\,v_0^2}`, alt: "tan θ = v_y/v₀ = |q|·E·ℓ/(m·v₀²)", r: "à la sortie, *t* = ℓ/*v*_{0}" },
        { tex: tx`\dfrac{y(\ell)}{\tan\theta}=\dfrac{\ell}{2}`, alt: "y(ℓ)/tan θ = ℓ/2", r: "la droite de sortie, prolongée, passe par le milieu des plaques" },
      ],
      pari: {
        label: ix("*D* = ?"),
        ...VF([
          ["*L*·tan θ", true, "Oui : dans le triangle, *D* est le côté opposé à θ, *L* le côté adjacent."],
          ["ℓ·tan θ", false, "Tu as pris la longueur des plaques. Le triangle va jusqu’à l’écran.", "Quel est le côté horizontal du grand triangle ?"],
          ["*L*/tan θ", false, "Tu as inversé la tangente : tan θ = opposé/adjacent.", "Si θ devient presque nul, que doit devenir *D* ?"],
        ]),
        apres: { tex: [[tx`D=\dfrac{|q|\,U\,\ell\,L}{m\,d\,v_0^2}\approx${TN(100 * PLQ.D, 1)}\ \mathrm{cm}`, `D = |q|·U·ℓ·L/(m·d·v₀²) ≈ ${DP} cm`]] },
      } },
    { cle: "double-vitesse", beat: 3, scene: "mobile", tag: SM, set: C("loin", { U: PL50.E * PL.d, tr: 1, dr: 1, cD: 1, tit: "Un électron plus lent", sub: sv(`*U* = ${fr(PL50.E * PL.d, 0)} V · *v*_{0} = ${v0P} ${uv} · *D* = ${D50} cm`) }), sujet: "la déflexion électrostatique est en 1/v₀²",
      text: [`On baisse la tension à ${fr(PL50.E * PL.d, 0)} V. La déflexion vaut alors ${D50} cm.`, "On divise maintenant *v*_{0} par deux, sans rien changer d’autre."],
      pari: {
        label: "La déflexion devient…",
        reveal: [{ p: { gh: PL.v0, v0: PL.v0 / 2, tr: 0, dr: 0, cD: 0, sub: sv(`*U* = ${fr(PL50.E * PL.d, 0)} V · *v*_{0} = ${sciF(PL.v0 / 2, 1)} ${uv} · en pointillé : l’électron d’avant`) }, d: 1 }, { p: { tr: 1 }, d: 600 }, { p: { dr: 1 }, d: 1950 }, { p: { cD: 1 }, d: 500 }],
        ...VF([
          ["quatre fois plus grande", true, "Oui : *v*_{0} est au carré, au dénominateur de *D*."],
          ["deux fois plus grande", false, "Tu as oublié le carré : *D* varie comme 1/*v*_{0}².", "Dans *D*, à quelle puissance est *v*_{0} ?"],
          ["quatre fois plus petite", false, "Tu as inversé le sens. Un électron plus lent reste plus longtemps dans le champ.", "*v*_{0} est-elle au numérateur ou au dénominateur ?"],
        ]),
        apres: { html: `<p>*D* passe d’environ ${D50} cm à ${D50L} cm. La tension, elle, n’est pas au carré : *U* doublée, *D* doublée.</p>` },
      } },

    /* ===== 4. La force magnétique (4 étapes) ===== */
    { cle: "immobile-pari", beat: 4, scene: "mobile", set: C("champ", { tit: "Une charge posée", sub: "sans vitesse" }),
      text: ["Reste la question : dans le couloir magnétique, pourquoi la vitesse ne gagne-t-elle rien ?", "Un aimant pousse un fil parcouru par un courant. Un courant, ce sont des charges en mouvement.", "On pose maintenant un électron, sans vitesse, dans un champ magnétique uniforme."],
      pari: {
        label: "L’électron…",
        reveal: [{ p: { lect: "*v* = 0 : aucune force magnétique" }, d: 1 }],
        ...BET([
          ["reste immobile", "Sans vitesse, une charge ne subit aucune force magnétique.", 1],
          ["part en ligne droite", "Tu penses au champ électrique, qui met une charge au repos en mouvement. Le champ magnétique ne le fait pas."],
          ["se met à tourner", "Tu penses que le champ magnétique fait tourner tout ce qu’il contient. Il n’agit que sur une charge déjà en mouvement."],
        ]),
        apres: { html: "<p>La force magnétique n’existe que si la charge bouge.</p>" },
      } },
    { cle: "lorentz", beat: 4, scene: "mobile", set: C("biais", { tit: "La charge avance", sub: "vue de biais" }),
      text: ["La charge entre maintenant avec une vitesse *v⃗*, perpendiculaire à *B⃗*. Une force apparaît."],
      pari: {
        label: "Cette force est…",
        reveal: [{ p: { rv: 1 }, d: 1500 }],
        ...BET([
          ["perpendiculaire à *v⃗* et à *B⃗*", "Elle sort du plan formé par *v⃗* et *B⃗*, à angle droit.", 1],
          ["dans la direction de *B⃗*", "Tu penses au champ électrique, qui pousse le long du champ. La force magnétique est perpendiculaire à *B⃗*."],
          ["dans la direction de *v⃗*", "Tu penses que la force pousse la charge vers l’avant. Elle agit de côté."],
        ]),
        apres: { tex: [[tx`\vec{F}=q\,\vec{v}\wedge\vec{B}`, "F⃗ = q·v⃗ ∧ B⃗"]], html: "<p>C’est la force de Lorentz. Le signe ∧ est celui du [[vectoriel|produit vectoriel]].</p>" },
      } },
    { cle: "sens-main", beat: 4, scene: "mobile", set: C("champ", { q: 1, va: 1, tit: "Le sens de la force", sub: "une charge positive" }), sujet: "le sens de v⃗ ∧ B⃗, avec la main droite",
      text: ["Main droite tendue : les doigts suivent *v⃗*, la paume se tourne vers où va *B⃗*. Le pouce donne le sens de *v⃗* ∧ *B⃗*.", "Fais-le devant la figure. Ici *q* > 0."],
      pari: {
        label: ix("*F⃗* est dirigée…"),
        reveal: [{ p: { f: 1 }, d: 1100 }],
        ...VF([
          ["vers le haut", true, "Oui : la paume regarde vers l’arrière, le pouce monte."],
          ["vers le bas", false, "Ta paume regarde sans doute vers toi. *B⃗* va vers l’arrière : retourne la main.", "⊗ : *B⃗* vient-il vers toi, ou s’éloigne-t-il ?"],
          ["vers l’arrière", false, "Tu as pris la direction de *B⃗*. La force lui est perpendiculaire.", "Quel angle y a-t-il entre *F⃗* et *B⃗* ?"],
        ]),
        apres: { tex: [[tx`F=|q|\,v\,B`, "F = |q|·v·B"]], html: "<p>C’est l’**intensité** de la force quand *v⃗* est perpendiculaire à *B⃗*. *B* est en teslas (T).</p>".replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>") },
      } },
    { cle: "sens-electron", beat: 4, scene: "mobile", set: C("champ", { q: -1, va: 1, tit: "La même figure", sub: "un électron" }), sujet: "q < 0 : F⃗ est opposée à v⃗ ∧ B⃗",
      text: ["On remplace la charge positive par un électron. *v⃗* et *B⃗* ne changent pas."],
      pari: {
        label: ix("*F⃗* est dirigée…"),
        reveal: [{ p: { fo: 1 }, d: 600 }, { p: { f: 1 }, d: 1100 }],
        ...VF([
          ["vers le bas", true, "Oui : *q* < 0 retourne la force."],
          ["vers le haut", false, "C’est le sens de *v⃗* ∧ *B⃗*. Il reste à multiplier par *q*, qui est négative.", "Que fait un nombre négatif au sens d’un vecteur ?"],
          ["vers la gauche", false, "Tu penses qu’une charge négative est freinée. La force magnétique est toujours perpendiculaire à *v⃗*.", "Une force vers la gauche serait-elle perpendiculaire à *v⃗* ?"],
        ]),
        apres: { html: "<p>*v⃗* ∧ *B⃗* n’a pas changé : il est en pointillé. C’est le signe de *q* qui retourne *F⃗*.</p>" },
      } },

    /* ===== 5. Le cercle (8 étapes) ===== */
    { cle: "tourne-pari", beat: 5, scene: "mobile", set: C("cercle", { tr: 0.25, dep: 0.25, va: 1, f0: 1, tit: "Un quart de tour plus loin", sub: "un électron" }),
      text: ["L’électron se courbe. Le voici un quart de tour plus loin.", "La force à l’entrée est en pointillé."],
      pari: {
        label: "À cet endroit, la force…",
        reveal: [{ p: { fl: 1 }, d: 2400 }],
        ...BET([
          ["a tourné, elle aussi", "La force reste perpendiculaire à *v⃗* : quand *v⃗* tourne, elle tourne avec.", 1],
          ["a gardé sa direction", "Tu penses au projectile, où la force est fixe. Ici elle dépend de *v⃗*, qui a tourné."],
          ["s’est annulée", "Tu penses que la force n’agit qu’à l’entrée. Tant que la charge bouge dans le champ, elle agit."],
        ]),
        apres: { html: "<p>Quatre points, quatre directions. En chaque point, *F⃗* est perpendiculaire à *v⃗*.</p>" },
      } },
    { cle: "tangente", beat: 5, scene: "mobile", set: C("cercle", { tr: 0.25, dep: 0.25, fl: 1, tit: "La base de Freinet", sub: "*F⃗* (rouge) et *v⃗* (noir) en quatre points" }), sujet: "a_T = 0 : le mouvement est uniforme",
      text: ["Le poids est négligé : la force de Lorentz agit seule. On projette dans la [[freinet|base de Freinet]]."],
      deriv: [
        { tex: tx`q\,\vec{v}\wedge\vec{B}=m\,\vec{a}`, alt: "q·v⃗ ∧ B⃗ = m·a⃗", r: "deuxième loi de Newton" },
        { tex: tx`\vec{F}\perp\vec{v}`, alt: "F⃗ ⊥ v⃗", r: "propriété du produit vectoriel" },
      ],
      pari: {
        label: "Sur la tangente :",
        reveal: [{ p: { tr: 1 }, d: 2400 }],
        ...VF([
          ["*m*·d*v*/d*t* = 0", true, "Oui : *F⃗* est perpendiculaire à la tangente."],
          ["*m*·d*v*/d*t* = |*q*|·*v*·*B*", false, "Tu as mis toute la force sur la tangente. Elle est perpendiculaire à *v⃗* : sa projection sur la tangente est nulle.", "Quel angle *F⃗* fait-elle avec *v⃗* ?"],
          ["*m*·*v*²/ρ = 0", false, "Tu as annulé l’accélération normale. C’est elle qui porte la force ; l’accélération tangentielle est d*v*/d*t*.", "Laquelle des deux composantes contient d*v*/d*t* ?"],
        ]),
        apres: { tex: [[tx`\dfrac{\mathrm{d}v}{\mathrm{d}t}=0\ \Rightarrow\ v=v_0`, "dv/dt = 0, donc v = v₀"]], html: "<p>Le mouvement est **uniforme**. Voilà pourquoi, dans le couloir magnétique, la vitesse ne gagne rien. On écrit aussi : *a⃗*·*v⃗* = 0.</p>".replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>") },
      } },
    { cle: "champ-double", beat: 5, scene: "mobile", set: C("cercle", { gh: CE.B, rep: 1, tit: "Un champ plus fort", sub: `en pointillé : *B* = ${BC} mT, rayon ${RC} cm` }),
      text: [`On double le champ : ${BC2} mT. La force est deux fois plus grande, *v⃗*_{0} est la même.`],
      pari: {
        label: "Le nouveau cercle est…",
        reveal: [{ p: { B: 2 * CE.B }, d: 1 }, { p: { tr: 1 }, d: 2200 }, { p: { lect: `rayon ${RC2} cm` }, d: 1 }],
        ...BET([
          ["deux fois plus grand", "Tu penses qu’une force plus grande agrandit la trajectoire. Elle courbe davantage : le cercle se resserre."],
          ["deux fois plus petit", "Une force plus grande courbe davantage la trajectoire.", 1],
          ["de même rayon", "Tu penses que la vitesse seule fixe le rayon. La force aussi compte : c’est elle qui fait tourner."],
        ]),
        apres: { html: "<p>*B* doublé, rayon divisé par deux. Reste à trouver la formule.</p>" },
      } },
    { cle: "rayon", beat: 5, scene: "mobile", set: C("cercle", { tr: 1, ctr: 1, tit: "Le rayon", sub: "ρ : le rayon de courbure" }), sujet: "R = m·v₀/(|q|·B)",
      text: ["*F⃗* est perpendiculaire à *B⃗*, et *v⃗*_{0} aussi : la particule reste dans le plan perpendiculaire à *B⃗*.", "On projette maintenant sur la normale, vers le centre."],
      deriv: [
        { tex: tx`m\,\dfrac{v_0^2}{\rho}=|q|\,v_0\,B`, alt: "m·v₀²/ρ = |q|·v₀·B", r: "sur la normale, avec *v* = *v*_{0}" },
      ],
      pari: {
        label: "ρ = ?",
        ...VF([
          ["*m*·*v*_{0}/(|*q*|·*B*)", true, "Oui : *v*_{0} se simplifie une fois, ρ passe de l’autre côté."],
          ["|*q*|·*B*/(*m*·*v*_{0})", false, "Tu as écrit l’inverse. Quand *B* double, ce ρ doublerait : tu as vu le contraire.", "Si *B* augmente, ρ augmente-t-il ou diminue-t-il ?"],
          ["*m*·*v*_{0}²/(|*q*|·*B*)", false, "Tu as oublié de simplifier par *v*_{0}, présente aussi à droite.", "Combien de fois *v*_{0} est-elle écrite à gauche ? Et à droite ?"],
        ]),
        apres: { tex: [[tx`\rho=R=\dfrac{m\,v_0}{|q|\,B}`, "ρ = R = m·v₀/(|q|·B)"]], html: "<p>*m*, *v*_{0}, |*q*| et *B* sont constants, donc ρ aussi : la trajectoire est un cercle. Le mouvement est <b>circulaire uniforme</b>.</p>" },
      } },
    { cle: "cercle", beat: 5, scene: "mobile", set: C("cible", { q: 1, B: ION.B[4], v0: ION.v[2], tit: "Vise la cible", sub: "un ion entre dans le champ" }), ctl: "cible",
      need: () => S.pchCib.size > 1, needLabel: "Touche les 2 cibles", sujet: "R = m·v₀/(|q|·B), et le signe de q",
      text: [`Un ion de masse ${sciF(ION.m, 1)} kg et de charge ± *e* entre dans le champ. Il y fait un demi-cercle.`, "Fais-le arriver sur une cible. Ensuite, tu pourras changer le signe de sa charge."] },
    { cle: "rappel", beat: 5, scene: "mobile", set: C("champ", { q: 1, va: 1, fk: 2, tit: "Un proton", sub: "deux fois plus rapide que l’électron" }), sujet: "le sens et l’intensité de la force de Lorentz",
      text: ["Mi-parcours : une pause, puis un rappel.", "Un proton remplace l’électron. Sa charge est + *e*. Il entre deux fois plus vite, dans le même champ."],
      verifie: {
        label: "Comparée à celle de l’électron, la force sur le proton est…",
        reveal: [{ p: { fo: 1 }, d: 600 }, { p: { f: 1 }, d: 1100 }],
        ...VF([
          ["de sens opposé, deux fois plus grande", true, "Oui : *q* change de signe, et *F* = |*q*|·*v*·*B* double avec *v*."],
          ["de même sens, deux fois plus grande", false, "Tu as oublié le signe de la charge. *v⃗* ∧ *B⃗* n’a pas changé de sens, mais *q*, si.", "Le proton et l’électron ont-ils des charges de même signe ?"],
          ["de sens opposé, de même valeur", false, "Tu as oublié la vitesse : *F* = |*q*|·*v*·*B*.", "De quelles grandeurs dépend l’intensité de la force ?"],
        ]),
        apres: { html: "<p>En pointillé : la force sur l’électron.</p>" },
      } },
    { cle: "deux-ions", beat: 5, scene: "mobile", set: C("cercle", { q: 1, tr: 1, rep: 1, tit: "Deux ions", sub: "le premier : masse *m*, charge *e*" }), sujet: "le rayon dépend de m/|q|",
      text: ["Un second ion entre avec la même *v⃗*_{0}, dans le même champ.", "Sa masse est 2*m*, sa charge 2*e*."],
      pari: {
        label: "Le rayon du second cercle est…",
        reveal: [{ p: { tr2: 1 }, d: 2200 }, { p: { lect: "les deux cercles se superposent" }, d: 1 }],
        ...VF([
          ["le même", true, "Oui : 2*m*/(2*e*) = *m*/*e*."],
          ["le double", false, "Tu n’as compté que la masse. La charge a doublé aussi.", "Dans *R*, où est la masse ? Où est la charge ?"],
          ["le quadruple", false, "Tu as multiplié les deux effets. La charge est au dénominateur de *R*.", "La charge est-elle au numérateur de *R* ?"],
        ]),
        apres: { html: "<p>Seul le rapport *m*/|*q*| compte. Une trace ne donne pas la masse seule.</p>" },
      } },
    { cle: "lire-trace", beat: 5, scene: "mobile", set: C("trace", { tit: "Une trace inconnue", sub: "elle entre par la gauche" }), sujet: "lire le signe de q sur une trace",
      text: ["Une particule a laissé cette trace. On connaît le sens de *B⃗* : il vient vers toi."],
      pari: {
        label: "La charge de la particule est…",
        reveal: [{ p: { rv: 1 }, d: 2200 }],
        ...VF([
          ["négative", true, "Oui : *F⃗* et *v⃗* ∧ *B⃗* ont des sens opposés."],
          ["positive", false, "Tu as trouvé *F⃗* du côté du virage. Compare-la au sens de *v⃗* ∧ *B⃗*, avec *B⃗* vers toi.", "Avec ⊙, la paume se tourne vers toi. Où va le pouce ?"],
          ["nulle", false, "Une charge nulle ne subit aucune force magnétique : sa trace serait droite.", "Que vaut *q*·*v⃗* ∧ *B⃗* si *q* = 0 ?"],
        ]),
        apres: { html: `${lireTrace}<p>La même méthode donne le sens de *B⃗* quand on connaît le signe de *q*.</p>` },
      } },

    /* ===== 6. La déflexion magnétique (3 étapes) ===== */
    { cle: "sortie-b", beat: 6, scene: "mobile", set: C("couloir", { tr: 1, tit: "Au bord du champ", sub: "l’électron du couloir magnétique" }),
      text: ["Le champ n’existe que dans un couloir de largeur ℓ. L’électron arrive au bord."],
      pari: {
        label: "Après le bord, l’électron…",
        reveal: [{ p: { dr: 1 }, d: 1500 }],
        ...BET([
          ["continue sur le cercle", "Tu prolonges le cercle. Sans champ, plus de force : rien ne le fait tourner."],
          ["va tout droit, dévié", "Sans force, il garde la direction qu’il a au bord.", 1],
          ["reprend la direction d’entrée", "Tu penses que la vitesse revient comme avant. Elle garde sa dernière direction."],
        ]),
        apres: { html: "<p>Hors du champ, le mouvement est rectiligne uniforme.</p>" },
      } },
    { cle: "deflexion-b", beat: 6, scene: "mobile", set: C("couloir", { tr: 1, dr: 1, ctr: 1, tri: 1, tit: "L’angle de déviation", sub: `ℓ = ${lE} cm · *R* = ${RB} cm` }), sujet: "sin θ = ℓ/R",
      text: ["C est le centre du cercle. Le trait rouge a la longueur ℓ du couloir."],
      deriv: [
        { tex: tx`\vec{v}\perp\text{rayon}`, alt: "v⃗ ⊥ rayon", r: "vrai à l’entrée et à la sortie : quand *v⃗* tourne de θ, le rayon tourne aussi de θ" },
      ],
      pari: {
        label: "Dans le triangle rectangle :",
        ...VF([
          ["sin θ = ℓ/*R*", true, "Oui : ℓ est le côté opposé à θ, *R* l’hypoténuse."],
          ["cos θ = ℓ/*R*", false, "ℓ est en face de θ, pas à côté.", "ℓ est-il le côté opposé ou le côté adjacent à θ ?"],
          ["sin θ = *R*/ℓ", false, "Tu as inversé : l’hypoténuse *R* est au dénominateur.", "Un sinus peut-il dépasser 1 ? Ici *R* est plus grand que ℓ."],
        ]),
        apres: { html: `<p>sin θ = ${lE}/${RB}, donc θ ≈ ${thB}°.</p>` },
      } },
    { cle: "ecran-b", beat: 6, scene: "mobile", set: C("loin", { chp: "b", tr: 1, dr: 1, pr: 1, cD: 1, tit: "Jusqu’à l’écran", sub: `ℓ = ${cm(DB.l)} cm · *R* = ${RD} cm · *L* = ${cm(DB.L, 0)} cm` }), sujet: "la déflexion magnétique",
      text: [`Un champ plus faible, un électron plus rapide : θ n’est que de ${thD}°.`, "Pour un petit angle, la droite de sortie passe presque par le milieu du couloir. *L* va de ce milieu à l’écran."],
      pari: {
        label: "La distance *D* sur l’écran vaut :",
        ...VF([
          ["*L*·tan θ", true, "Oui : *D* est le côté opposé à θ, *L* le côté adjacent."],
          ["ℓ·tan θ", false, "Tu as pris la largeur du couloir. Le triangle va jusqu’à l’écran.", "Quel est le côté horizontal du grand triangle ?"],
          ["*L*/tan θ", false, "Tu as inversé la tangente : tan θ = opposé/adjacent.", "Si θ devient presque nul, que doit devenir *D* ?"],
        ]),
        apres: { tex: [[tx`\tan\theta\approx\sin\theta=\dfrac{\ell}{R}`, "tan θ ≈ sin θ = ℓ/R"], [tx`D\approx\dfrac{L\,\ell}{R}=\dfrac{|q|\,B\,\ell\,L}{m\,v_0}\approx${TN(100 * DBR.Dap, 1)}\ \mathrm{cm}`, `D ≈ L·ℓ/R = |q|·B·ℓ·L/(m·v₀) ≈ ${DD} cm`]], html: "<p>*D* est la [[deflexion|déflexion magnétique]].</p>" },
      } },

    /* ===== 7. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 7, scene: "mobile", set: C("double", { lg: 1, tit: "Les couloirs, allongés", sub: "" }),
      text: ["Voici l’électron de l’énigme. On allonge les deux couloirs, et on les élargit, sans changer les champs.", "(Le couloir électrique est hors examen PC.)"],
      pari: {
        label: "Lequel ramène l’électron vers l’entrée ?",
        reveal: [{ p: { tr: 1 }, d: 2600 }, { p: { dr: 1 }, d: 600 }, { p: { sg: 1, fl: 1 }, d: 1600 }],
        ...BET([
          ["l’électrique", "Tu penses que la parabole finit par revenir. La force garde sa direction : l’électron s’éloigne toujours plus."],
          ["le magnétique", "La force tourne avec la vitesse : l’électron fait un demi-tour.", 1],
          ["les deux", "Tu penses qu’une force de côté finit toujours par faire demi-tour. Il faut pour cela que la force tourne aussi."],
        ]),
        apres: { html: "<p>À gauche, la force garde sa direction. Dès que l’électron est dévié, elle le pousse aussi vers l’avant : *a⃗*·*v⃗* > 0.</p><p><b>La force magnétique fait tourner la vitesse ; elle n’en change pas la valeur.</b></p><p>Thomson a mesuré les deux déviations. À elles deux, elles donnent *v*_{0} et *m*/|*q*| pour un [[electron|électron]].</p>" },
      } },

    /* ===== 8. Au bac (8 étapes) ===== */
    { cle: "bac", beat: 8, scene: "mobile", set: C("16n", { tit: "Sujet PC 2016 N, Ex. IV, partie I", sub: sv(`*V* = ${sciF(N16.V, 0).replace(/^1 × /, "")} ${uv} · *B* = ${fr(N16.B, 1)} T`) }), sujet: "trouver le sens de F⃗ sur une trajectoire",
      text: ["Deux ions, Li⁺ et X²⁺, entrent en O avec la même vitesse *V⃗*, perpendiculaire à *B⃗*. Leurs trajectoires sont dessinées.", `Question 1 (${b16[0]} pt) : « Déterminer la direction, le sens et l’intensité du vecteur force de Lorentz exercée sur la particule Li⁺ au point O. »`],
      pari: {
        label: ix("Pour trouver le sens de *F⃗* en O, on part…"),
        reveal: [{ p: { f: 1 }, d: 1200 }],
        ...VF([
          ["du côté où la trajectoire se courbe", true, "Oui : *F⃗* pointe vers le centre du cercle."],
          ["du sens de *B⃗*, avec la main droite", false, "Le sens de *B⃗* n’est pas donné : c’est la question 2. Regarde ce qui est dessiné.", "Le cercle à côté de *B⃗* est vide. Que montre la figure à la place ?"],
          ["du sens de *V⃗*, que la force suit", false, "La force de Lorentz est perpendiculaire à *V⃗* : elle ne la suit jamais.", "Quel angle y a-t-il entre *F⃗* et *V⃗* ?"],
        ]),
      } },
    { cle: "bac-ed", beat: 8, scene: "mobile", set: C("16n", { tit: "PC 2016 N, questions 1 et 2", sub: `rédaction · ${b16[0]} pt et ${b16[1]} pt` }),
      text: ["La rédaction des questions 1 et 2, ligne par ligne.", `Question 2 (${b16[1]} pt) : « Préciser le sens du vecteur B⃗ en le représentant par ⊙ s’il est vers l’avant ou par ⊗ s’il est vers l’arrière. »`],
      deriv: [
        { tex: tx`\vec{F}=e\,\vec{V}\wedge\vec{B}`, alt: "F⃗ = e·V⃗ ∧ B⃗", r: "la charge de Li⁺ est + *e*" },
        { tex: tx`\text{direction : l'axe gradué}`, alt: "direction : l’axe gradué", r: "perpendiculaire à *V⃗* et à *B⃗*" },
        { tex: tx`\text{sens : vers la droite}`, alt: "sens : vers la droite", r: "vers le centre du demi-cercle", p: { f: 1 }, d: 900 },
        { tex: tx`F=e\,V\,B=${TS(N16.F, 1)}\ \mathrm{N}`, alt: `F = e·V·B = ${sciF(N16.F, 1)} N`, r: "l’intensité, car *V⃗* ⊥ *B⃗*" },
        { tex: tx`\vec{B}\ \text{vers l'avant : }\odot`, alt: "B⃗ vers l’avant : ⊙", r: "question 2 : *e* > 0, donc *V⃗* ∧ *B⃗* va vers la droite", p: { rv: 1 }, d: 700 },
      ] },
    { cle: "bac-a", beat: 8, scene: "mobile", set: C("16n", { f: 1, rv: 1, tit: "PC 2016 N, question 3", sub: "l’ion Li⁺" }), sujet: "la projection sur la normale",
      text: [`Question 3 (${b16[2]} pt) : « En appliquant la deuxième loi de Newton dans un référentiel galiléen, montrer que le mouvement de l’ion Li⁺ est uniforme et de trajectoire circulaire […] »`],
      deriv: [
        { tex: tx`\text{système : l'ion }\mathrm{Li^+}`, alt: "système : l’ion Li⁺", r: "référentiel terrestre supposé galiléen" },
        { tex: tx`e\,\vec{V}\wedge\vec{B}=m_{Li}\,\vec{a}`, alt: "e·V⃗ ∧ B⃗ = m_Li·a⃗", r: "seule la force de Lorentz agit" },
        { tex: tx`\dfrac{\mathrm{d}V}{\mathrm{d}t}=0`, alt: "dV/dt = 0", r: "tangente : *F⃗* ⊥ *V⃗*, le mouvement est uniforme" },
      ],
      pari: {
        label: "Ligne suivante, sur la normale :",
        ...VF([
          ["*m*_{Li}·*V* ²/ρ = *e*·*V*·*B*", true, "Oui : *m*·*a*_{N} = *F*."],
          ["*m*_{Li}·*V*/ρ = *e*·*V*·*B*", false, "L’accélération normale est *V*²/ρ : le carré manque.", "Quelle est l’expression de *a*_{N} ?"],
          ["*m*_{Li}·*V* ²/ρ = *e*·*B*", false, "La vitesse manque dans la force : *F* = *e*·*V*·*B*.", "De quelles trois grandeurs dépend l’intensité de la force ?"],
        ]),
        apres: { tex: [[tx`\rho=\dfrac{m_{Li}\,V}{e\,B}=R_{Li}`, "ρ = m_Li·V/(e·B) = R_Li"]], html: "<p>ρ est constant : la trajectoire est circulaire. C’est la formule demandée : « R_Li = m_Li.V/(e.B) ».</p>" },
      } },
    { cle: "bac-b", beat: 8, scene: "mobile", set: C("16n", { f: 1, rv: 1, tit: "PC 2016 N, questions 4 et 5", sub: "deux rayons, une même vitesse" }), sujet: "le rapport des rayons de deux ions",
      text: [`Question 4 (${b16[3]} pt) : déterminer « le rapport R_X/R_Li » avec la figure. Question 5 (${b16[4]} pt) : « identifier X²⁺ en justifiant la réponse », parmi trois ions.`, "On a besoin de l’expression littérale."],
      pari: {
        label: ix("*R*_{X}/*R*_{Li} = ?"),
        ...VF([
          ["*m*_{X}/(2·*m*_{Li})", true, "Oui : *R*_{X} = *m*_{X}·*V*/(2·*e*·*B*). *V*, *e* et *B* se simplifient."],
          ["*m*_{X}/*m*_{Li}", false, "Tu as pris la même charge pour les deux ions. X²⁺ porte 2*e*.", "Combien de charges élémentaires porte X²⁺ ?"],
          ["2·*m*_{X}/*m*_{Li}", false, "Le 2 vient de la charge 2*e*, qui est au dénominateur de *R*_{X}.", "La charge est-elle au numérateur ou au dénominateur de *R* ?"],
        ]),
        apres: {
          tex: [[tx`\dfrac{R_X}{R_{Li}}=\dfrac{${N16.dX}/2}{${N16.dLi}/2}=${N16.rap}`, `R_X/R_Li = (${N16.dX}/2)/(${N16.dLi}/2) = ${N16.rap}`], [tx`m_X=${2 * N16.rap}\,m_{Li}=${TN(N16.mX, 2)}\ \mathrm{u}`, `m_X = ${2 * N16.rap}·m_Li = ${fr(N16.mX, 2)} u`]],
          html: `<p>Le tableau du sujet donne : ${N16.ions.map(([a, z, s, m]) => `<sup>${a}</sup>${s}²⁺ ${fr(m, 3)} u`).join(" ; ")}. X²⁺ est donc <sup>${N16.ions[0][0]}</sup>${N16.ions[0][2]}²⁺.</p>`,
        },
      } },
    { cle: "bac-redige", beat: 8, scene: "mobile", set: C("18r", { tit: "Sujet PC 2018 R, question 4", sub: "*m*(He²⁺) = " + sciF(R18.mHe, 2) + " kg" }), sujet: "rédiger la masse d’un ion à partir de deux rayons",
      text: ["Bac PC 2018, rattrapage, une question neuve. Deux particules, He²⁺ et O²⁻, entrent en A avec la même vitesse *V⃗*, perpendiculaire à *B⃗* ; seule la force de Lorentz agit.",
        `On a trouvé *R*_{He} = *m*(He²⁺)·*V*/(2·*e*·*B*), puis, sur la figure, *R*_{O}/*R*_{He} = ${R18.rap}. On donne *m*(He²⁺) = ${sciF(R18.mHe, 2)} kg.`,
        `« Montrer que la masse de la particule O²⁻ est : m(O²⁻) = ${sciF(R18.mO, 2).replace(" × ", ".")} kg . »`],
      redige: { sur: 1, consigne: "Prends une feuille. Le résultat est donné : ce sont les étapes qui comptent. Ensuite, on compare.",
        indices: ["Écris le rayon de la trajectoire de O²⁻ comme celui de He²⁺. Quelle est la valeur absolue de sa charge ?", "Fais le rapport des deux rayons, et simplifie tout ce qui est commun."],
        lignes: [
          { t: "J’ai écrit le rayon de O²⁻, dont la charge vaut 2·*e* en valeur absolue : *R*_{O}~=~*m*(O²⁻)·*V*/(2·*e*·*B*).", p: 0.25 },
          { t: "J’ai fait le rapport, où *V*, *e* et *B* se simplifient : *R*_{O}/*R*_{He}~=~*m*(O²⁻)/*m*(He²⁺).", p: 0.25 },
          { t: `J’ai l’expression littérale : *m*(O²⁻) = (*R*_{O}/*R*_{He})·*m*(He²⁺) = ${R18.rap}·*m*(He²⁺).`, p: 0.25 },
          { t: `J’ai fait le calcul : ${R18.rap}~×~${sciF(R18.mHe, 2).replace(/ /g, "~")} ≈~${sciF(R18.mO, 2).replace(/ /g, "~")}~kg, la valeur annoncée.`, p: 0.25 },
        ],
        note: "Le sujet compte 1 point pour cette question. Le partage ligne par ligne est le nôtre. Écrire *R*_{O} = 4·*R*_{He}, remplacer les deux rayons, puis simplifier vaut la ligne 2." } },
    { cle: "sm16-a", beat: 8, scene: "mobile", tag: SM, set: C("16r", { tr: 1, tit: "Sujet SM 2016 R, partie I", sub: "schéma, pas à l’échelle" }), html: passer("q1"), sujet: "O'M = D·tan θ",
      text: [horsPC, "Dans ce sujet, *d* est la longueur des plaques et ℓ leur écart. *D* va de I à l’écran.", `Question 1-2 (${bR[1]} pt) : « Montrer que la déviation électrique O'M d’un électron s’écrit : […] »`],
      deriv: [
        { tex: tx`y=\dfrac{e\,U}{2\,\ell\,m\,V_0^2}\,x^2`, alt: "y = e·U·x²/(2·ℓ·m·V₀²)", r: `question 1-1 (${bR[0]} pt) : la parabole, avec *E* = *U*/ℓ` },
        { tex: tx`\tan\theta=\dfrac{e\,U\,d}{\ell\,m\,V_0^2}`, alt: "tan θ = e·U·d/(ℓ·m·V₀²)", r: "la pente de la tangente (T) en S, où *x* = *d*" },
      ],
      pari: {
        label: "Ligne suivante :",
        ...VF([
          ["O′M = *D*·tan θ", true, "Oui : (T) passe par I, à la distance *D* de l’écran."],
          ["O′M = *d*·tan θ", false, "*d* est ici la longueur des plaques. La tangente part de I et va jusqu’à l’écran.", "Quelle lettre donne la distance de I à l’écran ?"],
          ["O′M = *y*_{S}", false, "Tu gardes la hauteur de S. Après S, l’électron continue de monter, tout droit.", "Sur la figure, M est-il à la même hauteur que S ?"],
        ]),
        apres: { tex: [[tx`O'M=\dfrac{e\,D\,d\,U}{\ell\,m\,V_0^2}`, "O'M = e·D·d·U/(ℓ·m·V₀²)"]] },
      } },
    { cle: "sm16-b", beat: 8, scene: "mobile", tag: SM, set: C("16r", { dr: 1, tit: "SM 2016 R, expérience 2", sub: "avec *B⃗* en plus, le faisceau arrive en O′" }), sujet: "deux forces qui se compensent",
      text: ["On ajoute un champ magnétique, perpendiculaire à *E⃗*. Le faisceau va tout droit.", `Question 2-1 (${bR[2]} pt) : « Déterminer le sens du vecteur champ magnétique B⃗. »`],
      pari: {
        label: ix("*B⃗* est dirigé…"),
        reveal: [{ p: { f: 1 }, d: 1000 }, { p: { rv: 1 }, d: 800 }],
        ...VF([
          ["vers l’arrière de la figure", true, "Oui : la force magnétique doit être vers le bas. Avec *q* < 0, *v⃗* ∧ *B⃗* va vers le haut."],
          ["vers l’avant de la figure", false, "Avec ⊙, *v⃗* ∧ *B⃗* va vers le bas. L’électron, lui, serait poussé vers le haut, comme par *E⃗*.", "As-tu tenu compte du signe de la charge ?"],
          ["vers le bas de la figure", false, "Tu as mis *B⃗* le long de la force magnétique. Il lui est perpendiculaire.", "Quel angle y a-t-il entre *B⃗* et la force magnétique ?"],
        ]),
        apres: { tex: [[tx`e\,E=e\,V_0\,B\ \Rightarrow\ V_0=\dfrac{E}{B}`, "e·E = e·V₀·B, donc V₀ = E/B"]], html: `<p>C’est la question 2-2 (${bR[3]} pt) : les deux forces se compensent.</p>` },
      } },
    { cle: "sm16-c", beat: 8, scene: "mobile", tag: SM, set: C("16r", { tr: 1, tit: "SM 2016 R, question 3", sub: `O′M = ${cm(R16.OM)} cm · *D* = ${cm(R16.D, 0)} cm · *B* = ${mT(R16.B, 2)} mT` }), sujet: "e/m à partir des deux expériences",
      text: [`Question 3 (${bR[4]} pt) : « Déduire l’expression de e/m en fonction de B, U, D, ℓ, d et O'M. »`],
      deriv: [
        { tex: tx`\dfrac{e}{m}=\dfrac{O'M\;\ell\,V_0^2}{D\,d\,U}`, alt: "e/m = O'M·ℓ·V₀²/(D·d·U)", r: "expérience 1, où l’on isole *e*/*m*" },
        { tex: tx`V_0=\dfrac{E}{B}=\dfrac{U}{\ell\,B}`, alt: "V₀ = E/B = U/(ℓ·B)", r: "expérience 2, avec *E* = *U*/ℓ" },
      ],
      pari: {
        label: ix("On remplace *V*_{0} : *e*/*m* = ?"),
        ...VF([
          ["*U*·O′M/(*D*·*d*·ℓ·*B* ²)", true, "Oui : *V*_{0}² = *U*²/(ℓ²·*B*²), puis *U* et ℓ se simplifient une fois."],
          ["*U*·O′M/(*D*·*d*·ℓ·*B*)", false, "Le carré de *V*_{0} porte aussi sur *B*.", "(*U*/(ℓ·*B*))² = ?"],
          ["*U*·ℓ³·O′M/(*D*·*d*·*B* ²)", false, "Tu as pris *E* = *U*·ℓ. Le champ est la tension divisée par l’écart.", "Dans *V*_{0}, ℓ est-il au numérateur ou au dénominateur ?"],
        ]),
        apres: { tex: [[tx`\dfrac{e}{m}\approx${TS(R16.em, 2)}\ \mathrm{C\cdot kg^{-1}}`, `e/m ≈ ${sciF(R16.em, 2)} C·kg⁻¹`]], html: `<p>Avec *U* = ${milliers(R16.U)} V, ℓ = ${cm(R16.l, 0)} cm et *d* = ${cm(R16.d, 0)} cm. C’est ce que Thomson cherchait.</p>` },
      } },
    { cle: "sm21", beat: 8, scene: "mobile", tag: SM, set: C("21n", { tit: "Sujet SM 2021 N, Ex. 5, partie II", sub: `*L* = ${cm(N21.L, 0)} cm · *d* = ${cm(N21.d, 0)} cm · α = ${N21.al}°` }), sujet: "la tension pour sortir en S",
      text: ["Un proton entre en O, *V⃗*_{0} faisant l’angle α avec l’axe O*x*.", `Question 3 (${b21[2]} pt) : « Déterminer la valeur de la tension U₀ pour que le faisceau sorte effectivement en S. »`],
      deriv: [
        { tex: tx`a_y=-\dfrac{e\,U_0}{m_p\,d}`, alt: "a_y = −e·U₀/(m_p·d)", r: "le faisceau redescend en S : la force est vers le bas" },
        { tex: tx`x=V_0\cos\alpha\,t`, alt: "x = V₀·cos α·t", r: "aucune force sur O*x*" },
        { tex: tx`y=-\dfrac{1}{2}\dfrac{e\,U_0}{m_p\,d}\,t^2+V_0\sin\alpha\,t`, alt: "y = −½·(e·U₀/(m_p·d))·t² + V₀·sin α·t", r: "en S : *y* = 0 et *x* = *L*" },
      ],
      pari: {
        label: ix("*U*_{0} = ?"),
        reveal: [{ p: { tr: 1 }, d: 1800 }, { p: { rv: 1 }, d: 700 }],
        ...VF([
          ["*m*_{p}·*d*·*V*_{0}²·sin 2α/(*e*·*L*)", true, "Oui : *y* = 0 donne *t*, puis *x* = *L*, et 2·sin α·cos α = sin 2α."],
          ["*m*_{p}·*d*·*V*_{0}²·sin 2α/(2·*e*·*L*)", false, "Tu as perdu le ½ de *y*(*t*). Il passe de l’autre côté et devient un 2.", "Résous *y* = 0 en gardant le ½ : que vaut *t* ?"],
          ["2·*m*_{p}·*d*·*V*_{0}²·sin α/(*e*·*L*)", false, "Tu as écrit *L* = *V*_{0}·*t*. Sur O*x*, la vitesse est *V*_{0}·cos α.", "Quelle composante de *V⃗*_{0} fait avancer le proton sur O*x* ?"],
        ]),
        apres: { html: `<p>*U*_{0} ≈ ${fr(N21.U0, 0)} V. Question 4 (${b21[3]} pt) : au plus haut, *y* = ${cm(N21.ym, 2)} cm. Le faisceau passe à ${cm(N21.d / 2)} − ${cm(N21.ym, 2)} = ${cm(N21.dist, 2)} cm de la plaque (A).</p>` },
      } },

    /* ===== 9. Bilan (4 étapes) ===== */
    { cle: "q1", beat: 9, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "le signe de q dans F⃗ = q·v⃗ ∧ B⃗",
      text: ["Une copie : voici sa phrase. Quelle est son erreur ?"],
      verifie: {
        ...VF([
          ["le signe de *q* : *F⃗* est opposée à *v⃗* ∧ *B⃗*", true, "Oui : la charge de l’électron est négative."],
          ["la direction : *F⃗* a le sens de *B⃗*", false, "La force de Lorentz est perpendiculaire à *B⃗*, jamais le long de *B⃗*.", "Quel angle y a-t-il entre *F⃗* et *B⃗* ?"],
          ["aucune : *F⃗* a toujours le sens de *v⃗* ∧ *B⃗*", false, "C’est vrai pour *q* > 0 seulement. La formule contient *q*, avec son signe.", "Dans *F⃗* = *q*·*v⃗* ∧ *B⃗*, que fait *q* < 0 ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 9, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "montrer que le mouvement est circulaire uniforme",
      text: ["Une copie devait montrer que le mouvement est circulaire uniforme. Voici sa phrase. Que lui manque-t-il ?"],
      verifie: {
        ...VF([
          ["la preuve que la valeur de *V* est constante", true, "Oui : on projette d’abord sur la tangente."],
          ["la valeur de *R*, calculée avec les données", false, "Un nombre ne prouve rien sur la nature du mouvement. Il faut une ligne de raisonnement.", "Quel mot de la phrase n’est justifié par aucune ligne ?"],
          ["rien : *R* donne la nature du mouvement", false, "La formule de *R* suppose déjà *V* constante. Il faut le montrer avant.", "D’où sait-on que *V* ne change pas ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q3", beat: 9, scene: "quiz", tag: SM, set: { qi: 2, rv: 0 }, html: passer("fin"), sujet: "la condition de sortie : y(ℓ) < d/2",
      text: [horsPC, "Une copie : l’électron est entré au milieu des plaques. Quelle est l’erreur ?"],
      verifie: {
        ...VF([
          ["la limite : la plaque est à la moitié de *d*", true, "Oui : l’électron part du milieu, il heurte la plaque."],
          ["la limite : il faut comparer *y*(ℓ) à ℓ", false, "ℓ est la longueur des plaques. *y* se mesure vers une plaque.", "Dans quelle direction mesure-t-on *y* ?"],
          ["aucune : *y*(ℓ) est bien plus petite que *d*", false, "Il n’y a que la moitié de *d* entre l’entrée et la plaque.", "D’où part l’électron ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 9, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* la scène `mobile` saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene === "mobile" && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|V·m⁻¹|C·kg⁻¹|cm|mm|mT|kg|m|s|N|T|V|u|pt|°C)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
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
    deflexion: { t: "déflexion", d: "La distance, sur l’écran, entre le point touché sans champ et le point touché avec le champ. On dit aussi « déviation ». Elle est électrostatique ou magnétique selon le champ. Ici, *L* se compte depuis le milieu du couloir : lis bien l’énoncé, certains cours la comptent depuis l’entrée." },
    vectoriel: { t: "produit vectoriel", d: "*v⃗* ∧ *B⃗* est un vecteur perpendiculaire à *v⃗* et à *B⃗*. Sa norme vaut *v*·*B* quand ils sont perpendiculaires, et 0 quand ils ont la même direction. Son sens se trouve avec la main droite." },
    freinet: { t: "base de Freinet", d: "Deux vecteurs qui suivent le mobile : l’un sur la tangente, dans le sens du mouvement, l’autre sur la normale, vers le centre de courbure. *a*_{T} = d*v*/d*t* et *a*_{N} = *v*²/ρ." },
    electron: { t: "électron", d: "En 1897, Thomson trouve pour ces rayons un rapport masse/charge plus de mille fois plus petit que celui de l’ion H⁺. Il reçoit le prix Nobel de physique en 1906." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "le signe de *q* dans *F⃗* = *q*·*v⃗* ∧ *B⃗*"], ["q2", "montrer que le mouvement est circulaire uniforme"], ["q3", "la condition de sortie des plaques (SM)"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["couloirs-pari", "tu avais prévu qu’un seul couloir change la vitesse", "les vitesses de sortie t’avaient surpris"], ["tourne-pari", "tu savais que la force tourne avec la vitesse", "tu pensais que la force restait fixe ou s’annulait"], ["champ-double", "tu avais prévu un cercle plus petit", "la taille du cercle t’avait surpris"], ["retour", "tu avais vu quel couloir fait demi-tour", "le demi-tour t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/particule-chargee/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Le sens de *F⃗*, le signe de *q*, l’intensité : exercice 3.</li><li>La nature du mouvement et le rayon : exercice 4.</li><li>Deux ions, un rapport de rayons : exercice 6.</li><li>Lire une trace : exercice 7.</li><li>SM : le champ entre deux plaques : exercice 1.</li><li>SM : équations et trajectoire : exercice 2.</li><li>SM : la sortie des plaques et l’écran : exercice 5.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : B, v₀ et le signe de q ---------- */
  S.pchCib = new Set();
  const CTL = {
    cible: {
      html: () => `<div class="ctl"><div class="nw-cur">
<label><span><i>B</i></span><input id="sl-b" type="range" min="0" max="${ION.B.length - 1}" step="1" value="${ION.B.length - 1}" aria-label="Champ magnétique, en teslas"><output id="so-b" for="sl-b"></output></label>
<label><span><i>v</i><sub>0</sub></span><input id="sl-v" type="range" min="0" max="${ION.v.length - 1}" step="1" value="2" aria-label="Vitesse à l’entrée, en mètres par seconde"><output id="so-v" for="sl-v"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-q" aria-pressed="false" disabled>Changer le signe de la charge</button><button type="button" class="ctl-btn alt" id="pas-b">Essayer un autre champ</button></div>
<p class="small" id="cib-etat" aria-live="polite"></p>
<p class="say fort" id="cib-fort" hidden>Le signe de <i>q</i> choisit le côté ; <i>m</i>·<i>v</i><sub>0</sub>/(|<i>q</i>|·<i>B</i>) choisit la taille.</p></div>`,
      init() {
        const sc = scenes.mobile, ib = $("#sl-b"), iv = $("#sl-v"), bq = $("#pas-q"), et = $("#cib-etat"), fort = $("#cib-fort");
        if (!ib || !iv) return;
        let q = 1;
        const maj = () => {
          const B = ION.B[Number(ib.value)], v = ION.v[Number(iv.value)], R = rIon(B, v), bon = Math.abs(R - R_CIBLE) < 1e-6;
          $("#so-b").textContent = `${fr(B, 1)} T`; $("#so-v").innerHTML = `${ctx.fr(v / 1e5, 1)} × 10<sup>5</sup> m·s⁻¹`;
          sc.p.B = B; sc.p.v0 = v; sc.p.q = q; sc.render();
          if (bon) S.pchCib.add(q);
          et.textContent = `Charge ${q > 0 ? "positive" : "négative"}. ${bon ? "Cible touchée." : R < R_CIBLE ? "Rayon trop petit." : "Rayon trop grand."}${bon && S.pchCib.size === 1 ? " Change maintenant le signe de la charge." : ""}`;
          bq.disabled = !S.pchCib.size;
          fort.hidden = S.pchCib.size < 2; bq.setAttribute("aria-pressed", String(q < 0)); ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        ib.addEventListener("input", geste); iv.addEventListener("input", geste); bq.addEventListener("click", () => { q = -q; geste(); });
        $("#pas-b").addEventListener("click", () => { ib.value = String((Number(ib.value) + ION.B.length - 1) % ION.B.length); geste(); });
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
    reset() { S.pchCib = new Set(); },
    plain: (s) => s.replace(/⃗/g, "").replace(/∧/g, " vectoriel ").replace(/⊥/g, " perpendiculaire à ").replace(/→/g, " vers ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/V·m⁻¹/g, " volts par mètre "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
