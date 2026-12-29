/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'énergie des pendules » (plan : docs/refonte/specs/energie-pendules.md).
 *
 * Sept parties, 39 écrans et le bilan : l'énigme (une barre qu'on lance), ce qu'il faut savoir, le fil qui garde l'énergie, la
 * barre qui monte, osciller ou tourner, huit sujets du bac (PC 2019 R, PC 2016 N, PC 2023 N, PC 2025 R, SM 2010 R, SM 2019 N,
 * PC 2016 R, PC 2015 R), le bilan. Filières SM et PC.
 *
 * Suite de `energie-ressort` (même cuvette d'énergie) et de `pendules` (mêmes solides). Les scènes vivent dans
 * energie-pendules-scenes-{a,b}.js, les données sourcées et les calculs dans energie-pendules-outils.js : AUCUN nombre calculé
 * n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur, θ̇ et θ̈ (rendus par KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./energie-pendules-autrement";
import { outilsDessin } from "./lois-de-newton-dessin";
import { lireNombre, proche } from "./exercices/nombre";
import {
  fr, sciF, outilsMvt, G, DEG, BAR, MGD, SOM, E1, E2, A1, W_LIM, T_ALLER, T_2TOURS, SAV, SAV_E, TOR, TOR_T, TOR_E, TOR_W, TOR_P, TOR_D, BAS, BAS_V, BAS_H,
  PETIT, PETIT_T, RAP, RAP_W, RAP_D, REG, REG_OK, T_TOUR, montee, date, fait, haut, ec, ept, P19, P16, P23, P25, S10, S19, Q16, R15, RET, RET_W, RET_A, RET_T, BIL,
} from "./energie-pendules-outils";
import { scenesA } from "./energie-pendules-scenes-a";
import { scenesB } from "./energie-pendules-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uv = "m·s⁻¹", uJ = "kg·m²", uC = "N·m·rad⁻¹", uw = "rad·s⁻¹";
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const cm = (l) => `${fr(100 * l, 0)} cm`;
  const mJ = (e, c = 1) => `${fr(1000 * e, c)} mJ`;
  const dg = (a) => `${fr(a * DEG, 0)}°`;

  const FIN = [
    ["Fil tordu : *E*_{pt} = ½·*C*·*θ*²", "nulle quand le fil n’est pas tordu"],
    ["*W*_{C} = −Δ*E*_{pt}", "seuls le départ et l’arrivée comptent"],
    ["Pendule pesant : *E*_{pp} = *m*·*g*·*d*·(1 − cos *θ*)", "petits angles : ½·*m*·*g*·*d*·*θ*²"],
    ["En rotation : *E*_{c} = ½·*J*_{Δ}·(vitesse angulaire)²", "le moment d’inertie remplace la masse"],
    ["Sans frottement, *E*_{m} = *E*_{c} + *E*_{p} est constante", "une ligne horizontale sur le diagramme"],
    ["*E*_{c} = *E*_{m} − *E*_{p}", "l’écart entre la courbe et la ligne : il donne la vitesse"],
    ["Ligne sous le sommet : il oscille", "ligne au-dessus du sommet : il tourne"],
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
  const R = (dec, o) => ({ dec, tit: "", sub: "", cfg: "enigme", av: 0, tps: "0", X: 0.5, T: 2, phi: 0, tau: 0, ac: 0, rv: 0, cp: 0, ml: 0, f2: 0, gx: 0, tmax: 4, chrono: 0, forme: "barre", P: 0, R: 0, br: 0, dd: 0, ab: 0, pl: 0, lL: "", lourd: 0, T1: 0, T2: 0, L: 1, m: 0.1, ws: "5", dep: "", py: 0, hau: 0, pret: 0, rc: 0, lh: "", Tf: 0, kT: 1, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", x: 0, tri: 0, bande: 0, x12: 0, vue: "torsion", X: TOR.X, mv: 0, av: 0, tps: "0", q: 1, w0: BAR.w1, pg: 1, niv: TOR_E, em: 0, ln: "*E*_{m}", niv2: 0, em2: 0, ln2: "", sp: 0, sc: 0, barres: 0, num: 0, som: 0, ls: "", rv: 0, rw: 0, ...o });
  const pcs = "Sujet PC", sms = "Tombé en SM", loin = "Grands angles";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;
  const calcul = (o) => ({ ctl: "calc", need: () => !!(S.calc[o.cle] && S.calc[o.cle].ok), needLabel: "Calcule d’abord", ...o });
  const dates = (...t) => t.map((x) => x.toFixed(4)).join(";");
  const MGDC = "*m*·*g*·*d*";
  const hauteurG = "*d*·(1 − cos *θ*)";

  /* ---------- les 7 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Le fil qui garde l’énergie", court: "Torsion" },
    { name: "La barre qui monte", court: "Pesant" },
    { name: "Osciller ou tourner", court: "Tourner" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "tour-pari", beat: 0, scene: "mobile", set: R("tour", { ws: `${BAR.w1};${BAR.w2}`, tps: dates(T_ALLER, T_2TOURS), hau: A1, tit: "Une barre qu’on lance d’en bas", sub: "sans frottement ; film ralenti deux fois" }), seq: [{ p: { av: 1 }, d: 1700, w: 500 }],
      text: [`Une barre de ${cm(BAR.l)} pend par son bout. On la lance d’en bas, à ${fr(BAR.w1, 0)} ${uw}. Elle monte jusqu’à ${dg(A1)}, puis elle revient.`, `On la lance maintenant deux fois plus vite, à ${fr(BAR.w2, 0)} ${uw}.`],
      pari: {
        label: "Cette fois, elle…", tranche: "deux-lignes",
        reveal: [{ p: { av: 2 }, d: 3400, w: 300 }],
        ...BET([
          [`monte à ${fr(2 * Math.round(A1 * DEG), 0)}° et revient`, "Deux fois plus vite ne veut pas dire deux fois plus haut."],
          ["fait un tour complet", "Oui, et elle recommence. Reste à savoir pourquoi.", 1],
          [`monte à ${dg(A1)}, mais plus vite`, "La vitesse de départ change aussi l’angle atteint."],
        ]),
        apres: { html: "<p>On aurait pu le dire sans la lancer, avec un seul dessin. Tu vas apprendre à le faire.</p>" },
      } },

    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-ec", beat: 1, scene: "mobile", set: R("tour", { ws: "10", tps: "1", py: -230, tit: "Un solide qui tourne", sub: `*J*_{Δ} = ${fr(SAV.J, 3)} ${uJ}` }), sujet: "l’énergie cinétique d’un solide qui tourne",
      text: ["Avant d’expliquer ce tour, il faut savoir compter l’énergie d’un solide qui tourne.", `Une autre barre a un moment d’inertie *J*_{Δ} = ${fr(SAV.J, 3)} ${uJ}. On la lance à ${fr(SAV.w, 0)} ${uw}.`],
      verifie: {
        label: "*E*_{c} = ?",
        ...VF([
          [`${fr(SAV_E, 1)} J`, true, `Oui : ½ × ${fr(SAV.J, 3)} × ${fr(SAV.w, 0)}².`],
          [`${fr(2 * SAV_E, 1)} J`, false, "Tu as oublié le ½.", "Par quoi commence ½·*m*·*v*² ? C’est pareil en rotation."],
          [`${fr(0.5 * SAV.J * SAV.w, 2)} J`, false, "Tu as oublié le carré de la vitesse angulaire.", `Combien vaut ${fr(SAV.w, 0)}² ?`],
        ]),
        apres: { tex: [[tx`E_c=\tfrac12\,J_\Delta\,\dot\theta^{2}`, "E_c = ½·J_Δ·θ̇²"]], html: "<p>*J*_{Δ} remplace la masse, θ̇ remplace la vitesse.</p>" },
      } },

    /* ===== 2. Le fil qui garde l'énergie ===== */
    { cle: "aire-torsion", beat: 2, scene: "courbe", set: C("moment", { tit: "La main tord le fil", sub: "lentement, de 0 à *θ*_{m}" }), seq: [{ p: { x: 1 }, d: 2200, w: 300 }], sujet: "le travail pour tordre un fil",
      text: ["Commençons par un pendule plus simple : une barre pendue à un fil qui se tord.", "Un moment constant 𝓜, qui fait tourner d’un angle *θ*, fournit un travail 𝓜·*θ*. Ici, le moment de la main grandit : zéro au départ, *C*·*θ*_{m} au bout."],
      pari: {
        label: "Pour tordre le fil jusqu’à *θ*_{m}, il faut…",
        reveal: [{ p: { tri: 1 }, d: 1200 }],
        ...VF([
          ["½·*C*·*θ*_{m}²", true, "Oui : l’aire du triangle."],
          ["*C*·*θ*_{m}²", false, "C’est l’aire du rectangle. Tu as pris le moment du bout pour tout le trajet.", "Au départ, la main force-t-elle autant qu’au bout ?"],
          ["½·*C*·*θ*_{m}", false, "Il manque un carré.", "Aire d’un triangle : base × hauteur, divisé par 2. Que vaut la base ? Et la hauteur ?"],
        ]),
        apres: { html: "<p>C’est le triangle du ressort. *C* a pris la place de *K*, et *θ* celle de *x*.</p>" },
      } },
    { cle: "w-couple", beat: 2, scene: "courbe", set: C("moment", { x: 0.4, x12: 1, tit: "De *θ*_{1} à *θ*_{2}", sub: "la main tourne la barre lentement" }), seq: [{ p: { x: 0.9, bande: 1 }, d: 1600, w: 300 }], sujet: "le travail du couple de torsion",
      text: ["De *θ*_{1} à *θ*_{2}, le travail de la main est une différence de deux triangles.", "À chaque instant, le fil exerce le moment opposé à celui de la main : c’est le couple du fil."],
      deriv: [{ tex: tx`W_{main}=\tfrac12\,C\,\theta_2^2-\tfrac12\,C\,\theta_1^2`, alt: "W(main) = ½·C·θ₂² − ½·C·θ₁²", r: "grand triangle, moins le petit" }],
      pari: {
        label: "Pour le couple du fil, *W*_{C} = ?",
        ...VF([
          ["½·*C*·(*θ*_{1}² − *θ*_{2}²)", true, "Oui : l’opposé du travail de la main."],
          ["½·*C*·(*θ*_{2}² − *θ*_{1}²)", false, "C’est le travail de la main. Le fil agit dans l’autre sens.", "Quand on tord le fil, est-ce qu’il aide ou est-ce qu’il retient ?"],
          ["½·*C*·(*θ*_{1} − *θ*_{2})²", false, "Le carré d’une différence n’est pas la différence des carrés.", "Essaie avec 3 et 1 : que valent 3² − 1² et (3 − 1)² ?"],
        ]),
        apres: { tex: [[tx`E_{pt}=\tfrac12\,C\,\theta^{2}\qquad W_C=-\Delta E_{pt}`, "E_pt = ½·C·θ² et W_C = −ΔE_pt"]], html: "<p>*E*_{pt} est l’[[ept|énergie potentielle de torsion]]. On la compte à partir du fil non tordu : là, elle est nulle.</p>" },
      } },
    { cle: "em-torsion", beat: 2, scene: "mobile", set: R("torsion", { X: 0.6, T: TOR_T, tps: dates(0, TOR_T), tit: "On lâche la barre", sub: "aucun frottement" }), seq: [{ p: { av: 1 }, d: 1987, w: 300 }], sujet: "l’énergie mécanique du pendule de torsion",
      text: ["La barre tourne à plat : son centre reste à la même hauteur. Son énergie de pesanteur ne change pas, on la prend nulle."],
      pari: {
        label: "L’énergie mécanique est *E*_{m} = ?",
        ...VF([
          ["½·*J*_{Δ}·θ̇² + ½·*C*·*θ*²", true, "Oui : la barre qui tourne, plus le fil tordu."],
          ["½·*m*·θ̇² + ½·*C*·*θ*²", false, "Le centre de la barre ne bouge pas : elle tourne. Il faut *J*_{Δ}.", "Quelle grandeur mesure la résistance d’un solide à la rotation ?"],
          ["½·*J*_{Δ}·θ̇² + ½·*J*_{Δ}·*θ*²", false, "L’énergie du fil dépend du fil, pas de la barre.", "Quelle constante dit si le fil est dur à tordre ?"],
        ]),
        apres: { html: "<p>Sans frottement, seul le couple du fil travaille. Ce que perd *E*_{pt}, *E*_{c} le gagne : leur somme est constante.</p>" },
      } },
    calcul({ cle: "vitesse-torsion", beat: 2, scene: "mobile", set: R("torsion", { X: 0.5, T: TOR_T, tps: dates(0, TOR_T / 4), tit: "La vitesse la plus grande", sub: `*θ*_{m} = ${fr(TOR.X, 2)} rad` }), sujet: "calculer la vitesse angulaire maximale",
      text: [`*C* = ${sciF(TOR.C, 2)} ${uC}, *J*_{Δ} = ${sciF(TOR.J, 2)} ${uJ}, *θ*_{m} = ${fr(TOR.X, 2)} rad.`, "Au bout, la barre s’arrête : tout est dans le fil. Au milieu, le fil n’est plus tordu : tout est dans la barre."],
      deriv: [{ tex: tx`\tfrac12\,C\,\theta_m^2=\tfrac12\,J_\Delta\,\dot\theta_{max}^2`, alt: "½·C·θ_m² = ½·J_Δ·θ̇_max²", r: "la même énergie, aux deux endroits" }] }),
    { cle: "lire-cuvette", beat: 2, scene: "courbe", set: C("cuvette", { x: TOR.x, em: 1, num: 1, tit: "La cuvette du fil", sub: "la courbe donne *E*_{pt}, la ligne donne *E*_{m}" }), sujet: "lire l’énergie cinétique sur un diagramme",
      text: [`Le même pendule, avec *E*_{m} = ${mJ(TOR_E)}. Il passe à mi-chemin, en *θ* = ${fr(TOR.x, 2)} rad.`],
      pari: {
        label: "À cet instant, *E*_{c} = ?",
        reveal: [{ p: { sp: 1 }, d: 500 }, { p: { sc: 1 }, d: 500 }],
        ...VF([
          [mJ(TOR_E - TOR_P), true, "Oui : la hauteur entre la courbe et la ligne."],
          [mJ(TOR_E / 2 + 1e-9), false, "À la moitié de l’angle, l’énergie du fil n’est pas la moitié : l’angle est au carré.", "Lis la hauteur du point sur la courbe. Combien manque-t-il pour atteindre la ligne ?"],
          [mJ(TOR_P), false, "C’est *E*_{pt}, l’énergie encore dans le fil.", "Que donne la courbe ? Que donne la ligne ?"],
        ]),
        apres: { tex: [[tx`E_c=E_m-E_{pt}`, "E_c = E_m − E_pt"]], html: "<p>À mi-chemin, le fil ne garde qu’un quart de l’énergie. Les trois quarts sont déjà dans la barre.</p>" },
      } },
    { cle: "amorti-torsion", beat: 2, scene: "courbe", set: C("cuvette", { mv: 1, x: TOR.X, q: TOR.X2 / TOR.X, tps: dates(0, TOR_T), em: 1, num: 1, tit: "L’air freine la barre", sub: "de *θ*_{m} à la crête suivante" }), sujet: "la perte d’énergie d’un pendule qui frotte",
      text: [`L’air freine maintenant la barre. Elle part de ${fr(TOR.X, 2)} rad. Un aller-retour plus tard, elle ne revient qu’à ${fr(TOR.X2, 2)} rad.`, "À ces deux instants, elle est arrêtée."],
      pari: {
        label: "Entre les deux, Δ*E*_{m} = ?",
        reveal: [{ p: { av: 1 }, d: 1987, w: 200 }],
        ...VF([
          [mJ(TOR_D, 2), true, "Oui : elle a perdu de l’énergie, la variation est négative."],
          ["0 mJ", false, "Avec un frottement, l’énergie mécanique ne se conserve pas.", "La barre revient-elle aussi loin qu’au départ ?"],
          [mJ(-TOR_D, 2), false, "Le signe est inversé : l’énergie diminue.", "Δ*E*_{m} se calcule ainsi : arrivée moins départ."],
        ]),
        apres: { tex: [[tx`\Delta E_m=\tfrac12\,C\,(0{,}40^2-0{,}50^2)`, "ΔE_m = ½·C·(0,40² − 0,50²)"]], html: "<p>La ligne descend. L’énergie perdue part en chaleur, dans l’air.</p>" },
      } },

    /* ===== 3. La barre qui monte ===== */
    { cle: "hauteur", beat: 3, scene: "mobile", set: R("monte", { X: 0, lh: hauteurG, tit: "Une barre pendue par son bout", sub: "G₀ : la place de G quand la barre pend" }), seq: [{ p: { X: 0.95 }, d: 1300, w: 300 }], sujet: "la hauteur gagnée par le centre d’inertie",
      text: ["Plus de fil à tordre : la barre pèse. Quand on l’écarte, son centre G monte.", "G est à la distance *d* de l’axe."],
      pari: {
        label: "De G₀ à G, la hauteur gagnée est…",
        reveal: [{ p: { rc: 1 }, d: 700 }, { p: { rv: 1 }, d: 900 }],
        ...VF([
          [hauteurG, true, "Oui : *d*, moins ce qui reste entre l’axe et G."],
          ["*d*·cos *θ*", false, "C’est la distance verticale de l’axe à G. Il faut ce qui manque pour aller jusqu’à G₀.", "Quand la barre pend, *θ* = 0. Que doit valoir la hauteur gagnée ?"],
          ["*d*·(1 − sin *θ*)", false, "Pour *θ* = 0, tu trouverais *d*. Pourtant, G n’a pas bougé.", "Remplace *θ* par 0 dans ta réponse. Que devrais-tu trouver ?"],
        ]),
        apres: { html: "<p>De l’axe à G₀, il y a *d*. De l’axe à G, en vertical, il ne reste que *d*·cos *θ*.</p>" },
      } },
    { cle: "epp", beat: 3, scene: "mobile", set: R("monte", { X: 0.95, rv: 1, rc: 1, lh: hauteurG, tit: "L’énergie de pesanteur de la barre", sub: "référence : le niveau de G₀" }), sujet: "l’énergie potentielle de pesanteur d’un pendule",
      text: ["Le poids s’applique en G. On prend *E*_{pp} = 0 quand G est en G₀, au plus bas.", "La barre a une longueur *ℓ*."],
      pari: {
        label: "*E*_{pp} = ?",
        ...VF([
          [`${MGDC}·(1 − cos *θ*)`, true, "Oui : *m*·*g* fois la hauteur gagnée par G."],
          [`−${MGDC}·cos *θ*`, false, "C’est juste si la référence est au niveau de l’axe. Ici, elle est en G₀.", "Remplace *θ* par 0. Trouves-tu zéro ?"],
          ["*m*·*g*·*ℓ*·(1 − cos *θ*)", false, "C’est la hauteur gagnée par le bout de la barre. Le poids s’applique en G.", "À quelle distance de l’axe se trouve G ?"],
        ]),
        apres: { html: "<p>Au bac, commence toujours par lire la référence choisie. L’expression en dépend.</p>" },
      } },
    { cle: "petit", beat: 3, scene: "courbe", set: C("cuvette", { vue: "petit", pg: 0, x: 0.3, tit: "Aux petits angles" }), sujet: "l’énergie de pesanteur aux petits angles",
      text: ["Au bac, les angles sont presque toujours petits. L’énoncé donne alors une approximation, avec *θ* en radians."],
      deriv: [
        { tex: tx`\cos\theta\approx1-\dfrac{\theta^2}{2}`, alt: "cos θ ≈ 1 − θ²/2", r: "donné par l’énoncé" },
        { tex: tx`E_{pp}=m\,g\,d\,(1-\cos\theta)`, alt: "E_pp = m·g·d·(1 − cos θ)", r: "on remplace cos *θ*" },
      ],
      pari: {
        label: "*E*_{pp} ≈ ?",
        reveal: [{ p: { pg: 1 }, d: 1200 }],
        ...VF([
          [`½·${MGDC}·*θ*²`, true, "Oui : 1 − (1 − *θ*²/2) = *θ*²/2."],
          [`${MGDC}·*θ*²`, false, "Le 2 de *θ*²/2 a disparu.", "Que vaut 1 − (1 − *θ*²/2) ?"],
          [`−½·${MGDC}·*θ*²`, false, "Un signe s’est perdu : en montant, la barre gagne de l’énergie de pesanteur.", "Que devient −(1 − *θ*²/2) quand on enlève les parenthèses ?"],
        ]),
        apres: { html: `<p>Encore une cuvette. ${MGDC} joue le rôle de *C*.</p>` },
      } },
    { cle: "ralentit", beat: 3, scene: "courbe", set: C("cuvette", { vue: "petit", mv: 1, X: PETIT.X, tps: dates(0, PETIT_T / 4), tit: "La barre monte et ralentit", sub: "aucun frottement" }),
      text: ["La barre passe en bas à toute vitesse. Puis elle monte, et elle ralentit jusqu’à s’arrêter.", "Il n’y a aucun frottement."],
      pari: {
        label: "Pendant la montée, son énergie mécanique…",
        reveal: [{ p: { barres: 1 }, d: 400 }, { p: { av: 1, sp: 1, sc: 1 }, d: 2200, w: 400 }, { p: { em: 1 }, d: 500 }],
        ...BET([
          ["diminue", "Elle ralentit, donc *E*_{c} diminue. Mais *E*_{pp} augmente d’autant."],
          ["reste la même", "Oui. Une énergie se transforme en l’autre, sans perte.", 1],
          ["augmente", "Elle gagne de la hauteur, c’est vrai. Mais elle perd de la vitesse."],
        ]),
        apres: { html: "<p>Le poids échange *E*_{c} contre *E*_{pp}. L’axe, lui, ne travaille pas. *E*_{m} n’est donc pas plus grande en bas qu’en haut.</p>" },
      } },
    { cle: "bas", beat: 3, scene: "mobile", set: R("pesant", { forme: "fil", X: BAS.X, T: 2 * Math.PI * Math.sqrt(BAS.L / G), tps: dates(0, (Math.PI / 2) * Math.sqrt(BAS.L / G)), lL: "*L*", tit: "Une bille au bout d’un fil", sub: `*L* = ${fr(BAS.L, 1)} m ; lâchée de ${fr(BAS.X, 2)} rad` }), sujet: "la vitesse au point le plus bas",
      text: [`Pour un pendule simple, *d* = *L* et *J*_{Δ} = *m*·*L*². La vitesse de la bille est *v* = *L*·θ̇.`, `On la lâche de ${fr(BAS.X, 2)} rad, sans vitesse ni frottement. On prend *g* = ${fr(G, 1)} m·s⁻².`],
      deriv: [{ tex: tx`\tfrac12\,m\,v^2=\tfrac12\,m\,g\,L\,\theta_m^2`, alt: "½·m·v² = ½·m·g·L·θ_m²", r: "petit angle : en bas, puis au bout" }],
      pari: {
        label: "En bas, *v* = ?",
        reveal: [{ p: { av: 1 }, d: 1000, w: 200 }],
        ...VF([
          [`${fr(BAS_V, 2)} ${uv}`, true, "Oui : *v* = *θ*_{m}·√(*g*·*L*). La masse a disparu."],
          [`${fr(BAS_V ** 2, 2)} ${uv}`, false, "C’est *v*². Il manque la racine.", "Tu as calculé *v*². Que faut-il faire pour avoir *v* ?"],
          [`${fr(BAS_H, 2)} ${uv}`, false, "Tu as pris *L*·*θ* pour la hauteur. C’est la longueur de l’arc, bien plus grande.", "Pour un petit angle, la hauteur vaut *L*·*θ*²/2. As-tu mis le carré ?"],
        ]),
      } },
    { cle: "tension", beat: 3, scene: "mobile", set: R("bille", { X: BIL.X, T: BIL.T, tps: String(BIL.q), kT: BIL.k, tit: "La bille passe en bas", sub: `lâchée de ${fr(BIL.X, 0)} rad ; le poids est tracé` }), seq: [{ p: { av: 1 }, d: 1100, w: 400 }],
      text: ["Lâchée de plus loin, la bille passe au point le plus bas. Deux forces agissent sur elle : son poids, et la tension du fil."],
      pari: {
        label: "À cet instant, la tension est…",
        reveal: [{ p: { Tf: 1 }, d: 900 }],
        ...BET([
          ["plus grande que le poids", "Oui. Le fil porte la bille, et il courbe aussi sa trajectoire.", 1],
          ["égale au poids", "Ce serait vrai si la bille était au repos. Ici, elle tourne autour de l’axe."],
          ["plus petite que le poids", "La bille partirait alors vers le bas. Or sa trajectoire se courbe vers le haut."],
        ]),
        apres: { tex: [[tx`T-m\,g=m\,\dfrac{v^2}{L}`, "T − m·g = m·v²/L"]], html: "<p>C’est la deuxième loi de Newton, sur l’axe dirigé vers le centre. L’énergie donne *v*, puis cette ligne donne *T*. À un angle *θ*, *m*·*g* devient *m*·*g*·cos *θ*.</p>" },
      } },
    { cle: "ed-energie", beat: 3, scene: "courbe", set: C("cuvette", { vue: "petit", mv: 1, X: PETIT.X, tps: dates(0, PETIT_T), em: 1, barres: 1, tit: "Sans frottement, aux petits angles" }), seq: [{ p: { av: 1 }, d: 1800, w: 300 }], sujet: "l’équation différentielle, par l’énergie",
      text: [`*E*_{m} est constante : sa dérivée est nulle. On retrouve ainsi l’équation du mouvement, comme le demande PC 2023 N (${pts(P23.bareme[2])} pt).`],
      deriv: [
        { tex: tx`E_m=\tfrac12\,J_\Delta\,\dot\theta^2+\tfrac12\,m\,g\,d\,\theta^2`, alt: "E_m = ½·J_Δ·θ̇² + ½·m·g·d·θ²", r: "petits angles" },
        { tex: tx`\dfrac{dE_m}{dt}=0`, alt: "dE_m/dt = 0", r: "à toi de dériver les deux carrés" },
      ],
      pari: {
        label: "On simplifie par θ̇. Il reste…",
        ...VF([
          [`*J*_{Δ}·θ̈ + ${MGDC}·*θ* = 0`, true, "Oui : *θ*² se dérive en 2·*θ*·θ̇, et θ̇² en 2·θ̇·θ̈."],
          [`*J*_{Δ}·θ̇ + ${MGDC}·*θ* = 0`, false, "La dérivée de θ̇² contient θ̈.", "Prends *u* = θ̇. La dérivée de *u*² est 2·*u*·*u*′. Que vaut *u*′ ?"],
          [`*J*_{Δ}·θ̈ + ½·${MGDC}·*θ*² = 0`, false, "Le second terme n’a pas été dérivé.", "*θ* dépend du temps. Quelle est la dérivée de *θ*² ?"],
        ]),
        apres: { tex: [[tx`\dot\theta\,\left(J_\Delta\,\ddot\theta+m\,g\,d\,\theta\right)=0`, "θ̇·(J_Δ·θ̈ + m·g·d·θ) = 0"]], html: "<p>θ̇ n’est pas nulle à tout instant : c’est donc la parenthèse qui l’est. Tu connais déjà cette équation : c’est celle de la relation de la dynamique.</p>" },
      } },

    /* ===== 4. Osciller ou tourner ===== */
    { cle: "vallee", beat: 4, d: 1, scene: "courbe", tag: loin, set: C("cuvette", { vue: "vallee", pg: 0.3, num: 1, tit: "La barre de l’énigme", sub: "sans l’approximation des petits angles" }), sujet: "l’énergie de la barre tout en haut",
      text: [`La barre de l’énigme quitte les petits angles. On garde donc l’expression exacte, ${MGDC}·(1 − cos *θ*).`, "En *θ* = π, la barre est debout, G tout en haut."],
      pari: {
        label: "Là-haut, *E*_{pp} = ?",
        reveal: [{ p: { pg: 1 }, d: 1600 }, { p: { som: 1 }, d: 500 }],
        ...VF([
          [`2·${MGDC}`, true, "Oui : en *θ* = π, le cosinus vaut −1. G est monté de 2·*d*."],
          [MGDC, false, "C’est l’énergie à l’horizontale, en *θ* = π/2.", "De combien G est-il monté, entre le point le plus bas et le plus haut ?"],
          [`${MGDC}·π²/2`, false, "C’est la formule des petits angles. Elle ne vaut plus ici.", "Reprends 1 − cos *θ*, avec *θ* = π."],
        ]),
        apres: { html: `<p>Avec *m* = ${fr(BAR.m, 2)} kg et *d* = ${cm(BAR.d)}, le sommet est à ${fr(SOM, 2)} J. La cuvette est devenue une vallée, entre deux sommets. À droite et à gauche, c’est la même position : la barre debout.</p>` },
      } },
    { cle: "deux-lignes", beat: 4, d: 1, scene: "courbe", tag: loin, set: C("cuvette", { vue: "vallee", num: 0, mv: 1, w0: BAR.w2, tps: `0;${T_TOUR}`, niv: E2, ln: `${fr(E2, 2)} J`, em2: 1, niv2: E1, ln2: `${fr(E1, 2)} J`, som: 1, ls: `${fr(SOM, 2)} J`, tit: "Retour à l’énigme", sub: `sans frottement ; en pointillé, lancée à ${fr(BAR.w1, 0)} ${uw}` }), sujet: "l’énergie cinétique qui reste au sommet",
      text: [`Lancée à ${fr(BAR.w1, 0)} ${uw}, la barre a ${fr(E1, 2)} J. Cette ligne coupe la courbe en ±${dg(A1)} : la barre s’arrête là, *E*_{c} = 0.`, `Lancée à ${fr(BAR.w2, 0)} ${uw}, elle a quatre fois plus d’énergie : ${fr(E2, 2)} J.`],
      pari: {
        label: "Au sommet, il lui reste *E*_{c} = ?",
        reveal: [{ p: { em: 1 }, d: 600 }, { p: { av: 1 }, d: 1800 * T_TOUR }, { p: { rw: 1 }, d: 500 }],
        ...VF([
          [`${fr(E2 - SOM, 2)} J`, true, `Oui : ${fr(E2, 2)} − ${fr(SOM, 2)}.`],
          ["0 J", false, "Elle s’arrêterait alors debout. Compare son énergie à la hauteur du sommet.", `Au sommet, *E*_{pp} = ${fr(SOM, 2)} J. Que reste-t-il ?`],
          [`${fr(E2, 2)} J`, false, "C’est l’énergie mécanique. Une partie est devenue *E*_{pp}.", "Combien d’énergie faut-il pour monter jusqu’au sommet ?"],
        ]),
        apres: { html: "<p>La barre passe le sommet sans s’arrêter : elle tourne. L’énigme est résolue. Une ligne qui coupe la courbe, sous le sommet : la barre oscille. Une ligne au-dessus du sommet : elle tourne.</p>" },
      } },
    { cle: "trois-reglages", beat: 4, d: 1, scene: "courbe", tag: loin, set: C("cuvette", { vue: "vallee", num: 1, em: 1, niv: ec(BAR.J, REG.w0), barres: 1, ln: `${fr(ec(BAR.J, REG.w0), 2)} J`, tit: "À toi de lancer la barre", sub: "sans frottement ; film ralenti deux fois" }), ctl: "lancer",
      need: () => !!S.epCib, needLabel: "Trouve la plus petite vitesse", sujet: "la vitesse limite pour faire le tour",
      text: [`Cherche la plus petite vitesse de départ, à 0,1 ${uw} près, pour laquelle la barre fait le tour.`] },
    { cle: "rappel", beat: 4, scene: "mobile", set: R("torsion", { X: 0.4, tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "calculer le travail du couple de torsion",
      text: ["De mémoire, sans relire la leçon.", `Un fil a pour constante *C* = ${fr(RAP.C, 2)} ${uC}. La barre va de *θ*_{1} = ${fr(RAP.a, 2)} rad à *θ*_{2} = ${fr(RAP.b, 2)} rad.`],
      verifie: {
        label: "*W*_{C} = ?",
        ...VF([
          [mJ(RAP_W), true, "Oui : ½·*C*·(*θ*_{1}² − *θ*_{2}²). Le fil se détord, il fournit de l’énergie."],
          [mJ(-RAP_W), false, "Le signe est inversé. Le fil se détord : il aide la barre.", "La barre revient vers l’équilibre. Le fil l’aide-t-il ?"],
          [mJ(RAP_D), false, "Tu as pris le carré de la différence.", "Calcule *θ*_{1}², puis *θ*_{2}², et seulement après la différence."],
        ]),
      } },

    /* ===== 5. Au bac ===== */
    { cle: "pc19-a", beat: 5, scene: "courbe", tag: pcs, set: C("pc19", { tit: "PC 2019 R, la figure 4", sub: "un disque pendu à un fil de torsion" }), sujet: "commencer la lecture d’un diagramme d’énergie",
      text: [`Question 1 (${pts(P19.bareme[0])} pt) : « Déterminer l’énergie potentielle de torsion maximale E_{ptmax} et déduire la constante de torsion C. »`],
      pari: {
        label: "Premier geste : lire…",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["la hauteur d’une crête", true, "Oui : là, l’énergie du fil est la plus grande."],
          ["la valeur à *t*_{1} = 0,3 s", false, "Cet instant sert à une autre question. Ici, on veut le maximum.", "Relis la question : quel mot suit « torsion » ?"],
          ["le nombre le plus haut de l’axe", false, "Le nombre écrit sur l’axe n’est qu’un repère. La courbe monte plus haut.", "La courbe s’arrête-t-elle à 0,04 ?"],
        ]),
        apres: { html: `<p>Un nombre tous les deux carreaux : un carreau vaut 0,005 J. La crête est à ${fr(P19.E, 2)} J. À cet instant, *θ* = ±*θ*_{m}.</p>` },
      } },
    calcul({ cle: "pc19-k", beat: 5, scene: "courbe", tag: pcs, set: C("pc19", { rv: 1, tit: "PC 2019 R, la figure 4", sub: `*θ*_{m} = ${fr(P19.X, 1)} rad` }), sujet: "calculer une constante de torsion",
      text: ["La suite de la question 1 : la constante C.", `Le disque est lâché de *θ*_{m} = ${fr(P19.X, 1)} rad.`] }),
    { cle: "pc19-m", beat: 5, scene: "courbe", tag: pcs, set: C("pc19", { rv: 1, tit: "PC 2019 R, la figure 4", sub: "sans frottement" }), sujet: "justifier la valeur de l’énergie mécanique",
      text: [`Question 2 (${pts(P19.bareme[1])} pt) : « sachant que l’énergie mécanique E_{m} du pendule étudié se conserve, montrer que E_{m} = 0,05 J. »`],
      pari: {
        label: "La raison : quand *E*_{pt} est maximale, *E*_{c} est…",
        ...VF([
          ["nulle", true, "Oui : le disque fait demi-tour, θ̇ = 0."],
          ["maximale", false, "Les deux sont opposées : quand l’une est au plus haut, l’autre est au plus bas.", "Au bout de sa course, le disque tourne-t-il encore ?"],
          ["égale à *E*_{pt}", false, "Cela arrive, mais à d’autres instants.", "Au bout de sa course, le disque tourne-t-il encore ?"],
        ]),
        apres: { html: "<p>Écris donc : « En *θ* = ±*θ*_{m}, θ̇ = 0, donc *E*_{c} = 0 et *E*_{m} = *E*_{ptmax} = 0,05 J. » La question tient dans cette phrase.</p>" },
      } },
    calcul({ cle: "pc19-b", beat: 5, scene: "courbe", tag: pcs, set: C("pc19", { rv: 1, tit: "PC 2019 R, la figure 4", sub: `*E*_{m} = ${fr(P19.E, 2)} J` }), sujet: "trouver une énergie cinétique à un instant",
      text: [`Question 3 (${pts(P19.bareme[2])} pt) : « Trouver la valeur de l’énergie cinétique E_{c1} du pendule à l’instant t_{1} = 0,3 s. »`] }),
    { cle: "pc16-a", beat: 5, scene: "mobile", tag: pcs, set: R("pesant", { forme: "fil", X: 0.35, lL: "*L*", tit: "PC 2016 N, un pendule simple", sub: "J_{Δ} = m.L^{2}" }), sujet: "écrire l’énergie mécanique d’un pendule simple",
      text: [`Question 1 (${pts(P16.bareme[0])} pt) : « Ecrire, dans le cas de faibles oscillations, l’expression de l’énergie mécanique E_{m} du pendule en fonction de m, g, L, θ et la vitesse angulaire θ̇. »`, "Le sujet prend E_{pp} = 0 au point le plus bas."],
      pari: {
        label: "*E*_{m} = ?",
        ...VF([
          ["½·*m*·*L*²·θ̇² + ½·*m*·*g*·*L*·*θ*²", true, "Oui : ici *J*_{Δ} = *m*·*L*² et *d* = *L*."],
          ["½·*m*·θ̇² + ½·*m*·*g*·*L*·*θ*²", false, "θ̇ est une vitesse angulaire : il faut *J*_{Δ}, pas *m*.", "Que vaut *J*_{Δ} pour une bille au bout d’un fil ?"],
          ["½·*m*·*L*²·θ̇² + *m*·*g*·*L*·*θ*²", false, "Le ½ de l’énergie de pesanteur a disparu.", "1 − cos *θ* ≈ *θ*²/2 : où est passé ce 2 ?"],
        ]),
      } },
    { cle: "pc16-l", beat: 5, scene: "courbe", tag: pcs, set: C("pc16", { tit: "PC 2016 N, la figure 3", sub: "l’énergie cinétique en fonction de l’angle" }), sujet: "lire l’amplitude sur un diagramme d’énergie",
      text: ["« La figure 3 représente le diagramme d’énergie du pendule étudié. »", `Question 2.1 (${pts(P16.bareme[1])} pt) : « L’abscisse angulaire maximale θ_{max}. »`],
      pari: {
        label: "*θ*_{max} = ?",
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [`${fr(P16.X, 1)} rad`, true, "Oui : là où *E*_{c} s’annule, le pendule fait demi-tour."],
          [`${fr(2 * P16.X, 1)} rad`, false, "C’est la largeur totale. L’amplitude se compte depuis zéro.", "De quel angle le pendule s’écarte-t-il, d’un seul côté ?"],
          [`${fr(P16.X / 2, 1)} rad`, false, "En ce point, *E*_{c} n’est pas nulle : le pendule avance encore.", "Que vaut *E*_{c} quand le pendule fait demi-tour ?"],
        ]),
      } },
    calcul({ cle: "pc16-b", beat: 5, scene: "courbe", tag: pcs, set: C("pc16", { rv: 1, tit: "PC 2016 N, la figure 3", sub: "l’énergie cinétique en fonction de l’angle" }), sujet: "lire l’énergie mécanique sur la courbe de E_c",
      text: [`Question 2.2 (${pts(P16.bareme[2])} pt) : « L’énergie mécanique E_{m} du pendule. »`, "La courbe donne *E*_{c}. À toi de trouver où *E*_{m} = *E*_{c}."] }),
    calcul({ cle: "pc16-c", beat: 5, scene: "courbe", tag: pcs, set: C("pc16", { rv: 1, rw: 1, tit: "PC 2016 N, la figure 3", sub: `m = ${fr(1000 * P16.m, 0)} g ; *E*_{m} = ${mJ(P16.E, 0)}` }), sujet: "calculer la vitesse linéaire maximale",
      text: [`Question 2.3 (${pts(P16.bareme[3])} pt) : « La vitesse linéaire maximale v_{max} du pendule. »`, `La bille a une masse m = ${fr(1000 * P16.m, 0)} g.`] }),
    calcul({ cle: "pc16-d", beat: 5, scene: "courbe", tag: pcs, set: C("pc16", { rv: 1, rw: 1, tit: "PC 2016 N, la figure 3", sub: `*θ*_{max} = ${fr(P16.X, 1)} rad ; *E*_{m} = ${mJ(P16.E, 0)}` }), sujet: "trouver les angles où les deux énergies sont égales",
      text: [`Question 3 (${pts(P16.bareme[4])} pt) : « Calculer les deux abscisses angulaires θ_{1} et θ_{2} pour lesquelles l’énergie potentielle est égale à l’énergie cinétique. »`, "Les deux angles sont opposés. Donne celui qui est positif."] }),
    calcul({ cle: "pc23", beat: 5, scene: "mobile", tag: pcs, set: R("pesant", { forme: "fil", X: P23.r, lL: "*ℓ*", tit: "PC 2023 N, une balançoire", sub: "J_{Δ} = m.ℓ^{2} ; un angle petit" }), sujet: "la vitesse angulaire maximale, avec un angle en degrés",
      text: [`Un enfant sur sa balançoire est lâché de θ_{0} = ${P23.a}°. ℓ = ${fr(P23.l, 1)} m ; g = ${fr(P23.g, 0)} m.s⁻².`, `Question 2-1 (${pts(P23.bareme[1])} pt), « En exploitant la conservation de l’énergie mécanique du pendule » : « Déterminer la vitesse angulaire maximale θ̇_{max} du centre d’inertie G. »`],
      deriv: [{ tex: tx`\tfrac12\,m\,\ell^2\,\dot\theta_{max}^2=\tfrac12\,m\,g\,\ell\,\theta_0^2`, alt: "½·m·ℓ²·θ̇_max² = ½·m·g·ℓ·θ₀²", r: "en bas, puis au départ" }] }),
    { cle: "pc25-a", beat: 5, scene: "courbe", tag: pcs, set: C("pc25", { tit: "PC 2025 R, la figure 3", sub: "la vitesse angulaire d’un pendule de torsion" }), sujet: "choisir l’instant où lire la vitesse angulaire",
      text: ["Une barre oscille au bout d’un fil de torsion, sans frottement. Le sujet donne son moment d’inertie et la courbe de θ̇.", `Question 3-1 (${pts(P25.bareme[0])} pt) : « Calculer E_{m} l’énergie mécanique du système étudié. »`],
      pari: {
        label: "On veut *E*_{m} = ½·*J*_{Δ}·θ̇². À quel instant est-ce vrai ?",
        ...VF([
          ["quand θ̇ est la plus grande", true, "Oui : le fil n’est alors pas tordu, *E*_{pt} = 0."],
          ["quand θ̇ est nulle", false, "La barre est alors au bout de sa course : toute l’énergie est dans le fil.", "Dans ½·*J*_{Δ}·θ̇², que manque-t-il pour avoir *E*_{m} ? Quand ce terme est-il nul ?"],
          ["à n’importe quel instant", false, "*E*_{m} est la même à tout instant, mais *E*_{c} non : il faut *E*_{pt} = 0.", "Dans ½·*J*_{Δ}·θ̇², que manque-t-il pour avoir *E*_{m} ? Quand ce terme est-il nul ?"],
        ]),
      } },
    calcul({ cle: "pc25-em", beat: 5, scene: "courbe", tag: pcs, set: C("pc25", { tit: "PC 2025 R, la figure 3", sub: "la vitesse angulaire d’un pendule de torsion" }), sujet: "calculer l’énergie mécanique à partir de la vitesse angulaire",
      text: ["À toi de finir la question 3-1.", "Le moment d’inertie de la barre est J_{Δ} = 6,67.10⁻³ kg.m²."] }),
    calcul({ cle: "pc25-w", beat: 5, scene: "courbe", tag: pcs, set: C("pc25", { rv: 1, tit: "PC 2025 R, la figure 3", sub: "J_{Δ} = 6,67.10^{−3} kg.m^{2}" }), sujet: "le travail du couple entre deux instants",
      text: [`Question 3-2 (${pts(P25.bareme[1])} pt) : « Déterminer W_{C} le travail du couple de torsion entre les instants t_{1} = 0s et t_{2} = 3,4s. »`, "Sers-toi de la conservation de l’énergie mécanique."] }),
    { cle: "sm10-a", beat: 5, scene: "courbe", tag: sms, set: C("sm10", { tit: "SM 2010 R, la figure 3", sub: "une tige lancée d’en bas, deux expériences" }), sujet: "oscillation ou rotation, d’après le diagramme",
      html: () => passer("sm19-a"),
      text: [`Question 2.1 (${pts(S10.bareme[0])} pt) : « Déterminer à l’aide du graphe, de la figure (3), la nature du mouvement de la tige dans chaque expérience. »`, "En PC, ces trois étapes vont plus loin que ton programme : tu peux les passer."],
      pari: {
        label: "Dans l’expérience (2), la tige…",
        ...VF([
          ["tourne toujours dans le même sens", true, "Oui : la ligne passe au-dessus des sommets. *E*_{c} ne s’annule jamais."],
          ["oscille entre −π et π", false, "Pour osciller, elle devrait s’arrêter quelque part. Or *E*_{c} ne s’annule jamais.", "La ligne *E*_{m2} touche-t-elle la courbe ?"],
          ["monte et reste debout, en haut", false, "En haut, il lui reste de l’énergie cinétique.", "Compare *E*_{m2} à la hauteur du sommet."],
        ]),
        apres: { html: "<p>Dans l’expérience (1), la ligne coupe la courbe : la tige oscille, sans amortissement.</p>" },
      } },
    calcul({ cle: "sm10-b", beat: 5, scene: "courbe", tag: sms, set: C("sm10", { tit: "SM 2010 R, la figure 3", sub: `ℓ = 60,0 cm ; g = ${fr(S10.g, 2)} m.s^{−2}` }), sujet: "tirer une masse d’un diagramme d’énergie",
      text: [`Question 2.2 (${pts(S10.bareme[1])} pt) : « Préciser à partir du graphe la valeur maximale de l’abscisse angulaire θ du pendule dans l’expérience (1). En déduire la masse m de la tige. »`, "La tige est homogène, pendue par son bout. ℓ = 60,0 cm."] }),
    { cle: "sm10-c", beat: 5, scene: "courbe", tag: sms, set: C("sm10", { tit: "SM 2010 R, la figure 3", sub: "l’expérience (2)" }), sujet: "les valeurs extrêmes de l’énergie cinétique",
      text: [`Question 2.3 : « Au cours de l’expérience (2), l’énergie cinétique de la tige varie entre une valeur minimale E_{c(min)} et une valeur maximale E_{c(max)}. »`],
      pari: {
        label: "Ces deux valeurs sont…",
        reveal: [{ p: { rw: 1 }, d: 800 }],
        ...VF([
          [`${fr(S10.E2 - S10.s, 1)} J et ${fr(S10.E2, 1)} J`, true, "Oui : la plus petite au sommet, la plus grande en bas."],
          [`0 J et ${fr(S10.E2, 1)} J`, false, "La tige ne s’arrête jamais : au sommet, il lui reste de l’énergie.", "Quelle hauteur sépare la courbe de la ligne, au sommet ?"],
          [`0 J et ${fr(S10.s, 1)} J`, false, "Ce sont les valeurs extrêmes de *E*_{p}, lues sur la courbe.", "*E*_{c} est la hauteur entre la courbe et la ligne. Où est-elle la plus petite ?"],
        ]),
      } },
    { cle: "sm19-a", beat: 5, scene: "mobile", tag: sms, set: R("spirale", { X: 0.3, P: 1, cp: 1, tit: "SM 2019 N, le gravimètre", sub: "référence de E_{pp} : le niveau de l’axe" }), sujet: "additionner deux énergies potentielles",
      text: [`Une tige est au-dessus de l’axe. Son centre d’inertie est à la distance ℓ. Un ressort spiral la redresse : il garde l’énergie ½·*C*·*θ*².`, `Question 2-1 (${pts(S19.bareme[0])} pt) : « Montrer que l’expression de l’énergie potentielle totale de l’oscillateur E_{p} = E_{pp} + E_{pt} à un instant t est : […] »`],
      deriv: [{ tex: tx`E_{pp}=m\,g\,\ell\,\cos\theta\approx m\,g\,\ell\left(1-\dfrac{\theta^2}{2}\right)`, alt: "E_pp = m·g·ℓ·cos θ ≈ m·g·ℓ·(1 − θ²/2)", r: "G est au-dessus de l’axe" }],
      pari: {
        label: "*E*_{p} = ?",
        ...VF([
          ["½·(*C* − *m*·*g*·ℓ)·*θ*² + *m*·*g*·ℓ", true, "Oui : quand la tige penche, G descend. La pesanteur rend la cuvette moins creuse."],
          ["½·(*C* + *m*·*g*·ℓ)·*θ*² + *m*·*g*·ℓ", false, "Quand la tige penche, G descend : la pesanteur se retranche.", "Quel signe y a-t-il devant *θ*²/2 dans *E*_{pp} ?"],
          ["½·(*C* − *m*·*g*·ℓ)·*θ*²", false, "En *θ* = 0, G est à la hauteur ℓ : l’énergie n’y est pas nulle.", "Remplace *θ* par 0 dans *E*_{pp}. Que trouves-tu ?"],
        ]),
        apres: { html: "<p>C’est encore une cuvette, si *C* > *m*·*g*·ℓ. Elle est seulement plus ouverte, et posée plus haut.</p>" },
      } },
    calcul({ cle: "pc16r", beat: 5, scene: "courbe", tag: pcs, set: C("qc16", { tit: "PC 2016 R, la figure 3", sub: "une masse au bout d’une tige, un ressort spiral" }), sujet: "la vitesse angulaire au passage par l’équilibre",
      text: ["Une masse m = 5.10⁻² kg est au bout d’une tige sans masse, L = 7.10⁻¹ m. J_{Δ} = m.L². En θ = 0, E_{pp} = 0 et E_{pt} = 0.", `Question 2.3 (${pts(Q16.bareme[2])} pt) : « la valeur absolue de la vitesse angulaire θ̇ du système à l’instant de son passage par la position θ = 0. »`] }),
    { cle: "bac-redige", beat: 5, scene: "courbe", tag: pcs, set: C("pc15", { tit: "PC 2015 R, la figure 2" }), sujet: "rédiger une vitesse angulaire et un travail",
      text: ["Une barre pend à un fil de torsion, sans frottement : J_{Δ} = 2,4.10⁻³ kg.m². On la lâche de θ_{m} = 0,4 rad. C = 2.10⁻² N.m.rad⁻¹.",
        "« Trouver la valeur absolue de la vitesse angulaire à l’instant de passage de l’oscillateur par une position d’abscisse angulaire θ_{1} = 0,2 rad. »",
        "« Calculer le travail du couple de torsion W_{C} lorsque l’oscillateur passe de la position d’équilibre […] à la position repérée par l’abscisse angulaire θ_{1}. »"],
      redige: { sur: 1.5, consigne: "Écris les deux réponses sur une feuille.",
        indices: ["Une des deux courbes donne *E*_{c}. Laquelle s’annule quand la barre fait demi-tour ?", "Pour le travail, écris *W*_{C} = −Δ*E*_{pt}. Commence par le départ, *θ* = 0."],
        lignes: [
          { t: `J’ai trouvé *E*_{c}, notée E_{C} sur la figure, en θ_{1} : ${mJ(R15.c)}, lue sur la courbe (a) ou calculée par *E*_{m} − *E*_{pt}.`, p: 0.25 },
          { t: `J’ai la valeur avec son unité : |θ̇| = √(2·*E*_{c}/*J*_{Δ}) = ${fr(R15.w, 1)} rad.s⁻¹.`, p: 0.5 },
          { t: "J’ai écrit *W*_{C} = −Δ*E*_{pt} = −½·C·θ_{1}².", p: 0.25 },
          { t: "J’ai la valeur, avec son signe et son unité : *W*_{C} = −4.10⁻⁴ J.", p: 0.5 },
        ],
        note: `Le sujet compte ${pts(R15.bareme[0])} point pour chaque question. Le partage ligne par ligne est le nôtre. Le calcul : *E*_{m} = ½·C·θ_{m}² = ${mJ(R15.E)} et *E*_{pt} = ½·C·θ_{1}² = ${mJ(R15.p)}. Autre chemin pour *W*_{C} : la variation de *E*_{c}, soit ${fr(1000 * R15.c, 1)} − ${mJ(R15.E)}. Le travail est négatif : le fil se tord, il freine la barre.` } },

    /* ===== 6. Retour et bilan ===== */
    { cle: "retour", beat: 6, scene: "mobile", set: R("tour", { ws: RET_W.toFixed(6), tps: String(RET_T), dep: `*E*_{c} = ${fr(RET.E, 1)} J`, hau: 0, tit: "Une dernière fois, la barre", sub: "sans frottement ; film ralenti deux fois" }), sujet: "prévoir le mouvement par l’énergie",
      text: [`La barre de l’énigme : à l’horizontale, *E*_{pp} = ${MGDC} = ${fr(MGD, 2)} J.`, `On la lance d’en bas avec une énergie cinétique de ${fr(RET.E, 1)} J.`],
      pari: {
        label: "Que fait-elle ?",
        reveal: [{ p: { hau: RET_A }, d: 1 }, { p: { av: 1 }, d: 2400, w: 300 }],
        ...VF([
          ["elle revient sur ses pas", true, `Oui : le sommet est à ${fr(SOM, 2)} J. Il lui en manque un peu.`],
          ["elle fait un tour complet", false, "Il lui manque de l’énergie pour passer en haut.", `À l’horizontale, G est monté de *d*. De combien monte-t-il jusqu’au sommet ?`],
          ["elle s’arrête à l’horizontale", false, `À l’horizontale, elle a encore ${fr(RET.E - MGD, 1)} J d’énergie cinétique.`, "Combien d’énergie faut-il pour arriver à l’horizontale ? En a-t-elle davantage ?"],
        ]),
        apres: { html: `<p>Elle monte à ${dg(RET_A)}. Pour cela, il fallait la lancer à ${fr(RET_W, 1)} ${uw}, et non à ${fr(BAR.w2, 0)}.</p><p class="say fort">L’énergie ne se voit pas. Sur un dessin, si.</p>` },
      } },
    { cle: "fin", beat: 6, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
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
    ? souder(s.replace(/<i>J<\/i>/g, "<i class=\"pe-j\">J</i>").replace(/<i>T<\/i> /g, "<i class=\"pe-t\">T</i> ").replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (rad·s⁻¹|rad\.s⁻¹|N\.m\.rad⁻¹|mJ|J|rad·s⁻²|m·s⁻¹|m·s⁻²|m\.s⁻²|kg·m²|kg\.m²|N·m·rad⁻¹|N·m⁻¹|N·m|rad|cm|mg|kg|g|m|s⁻¹|s|N|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2"))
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
    ept: { t: "énergie potentielle de torsion", d: "L’énergie gardée par un fil tordu. Elle vaut ½·*C*·*θ*². Elle est nulle quand le fil n’est pas tordu, et elle ne dépend pas de la barre." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- les calculs à taper : la valeur, ce qui s'affiche une fois trouvée, les erreurs qu'on reconnaît à leur résultat ---------- */
  S.calc = {};
  /** les unités qu'on sait lire : la valeur d'une unité, rapportée à l'unité SI. Écrites sans espace, point ni exposant. */
  const LUES = {
    J: { J: 1, mJ: 1e-3, µJ: 1e-6, μJ: 1e-6, kJ: 1e3, joule: 1, joules: 1 },
    kg: { kg: 1, g: 1e-3 },
    rad: { rad: 1, mrad: 1e-3, "°": 1 / DEG, deg: 1 / DEG, radian: 1, radians: 1 },
    "rad·s⁻¹": { "rads-1": 1, "rad/s": 1 },
    "m·s⁻¹": { "ms-1": 1, "m/s": 1, "cms-1": 0.01, "cm/s": 0.01 },
    "N·m·rad⁻¹": { "Nmrad-1": 1, "Nm/rad": 1, Nm: 1 },
  };
  /** « = 25 mJ. » → { v: 25, u: "mJ" } ; u vaut null si rien n'est écrit après le nombre */
  const lire = (s) => {
    const t = s.replace(/^[^=]*=/, "").replace(/\.\s*$/, "").trim(), m = t.match(/^(.*?[\d⁰¹²³⁴⁵⁶⁷⁸⁹)])\s*([a-df-wyzA-DF-WYZµμ°].*)?$/);
    if (!m) return { v: lireNombre(t), u: null };
    const u = m[2] ? m[2].replace(/⁻¹/g, "-1").replace(/−/g, "-").replace(/[·.\s*×^()]/g, "") : null;
    return { v: lireNombre(m[1]), u };
  };
  const CALC = {
    "vitesse-torsion": { nom: "θ̇_{max}", unite: uw, ex: "2,4", val: TOR_W, p: { av: 1 },
      bon: `θ̇_{max} = *θ*_{m}·√(*C*/*J*_{Δ}) = 0,50 × √10 = <b>${fr(TOR_W, 2)} ${uw}</b>.`,
      pieges: [[TOR_W ** 2, "C’est θ̇_{max}². Il manque la racine."], [(TOR.C * TOR.X) / TOR.J, "Tu as calculé *C*·*θ*_{m}/*J*_{Δ}. Les deux carrés comptent : prends la racine de *C*/*J*_{Δ}."], [TOR.X * Math.sqrt(TOR.J / TOR.C), "Tu as retourné la fraction, ou décalé la virgule."], [Math.sqrt((2 * TOR_E) / TOR.J) / Math.SQRT2, "Le ½ est des deux côtés : il s’en va."]],
      sinon: "Barre le ½ des deux côtés, isole θ̇_{max}², puis prends la racine." },
    "pc19-k": { nom: "C", unite: uC, ex: "2,4", val: P19.C, p: { rv: 1 },
      bon: `*E*_{ptmax} = ½·C·*θ*_{m}², donc C = 2·*E*_{ptmax}/*θ*_{m}² = 2 × 0,05/0,25 = <b>${fr(P19.C, 2)} ${uC}</b>.`,
      pieges: [[P19.C / 2, "Vérifie le ½ et le carré : C = 2·*E*_{ptmax}/*θ*_{m}²."], [0.32, "Tu as lu 0,04 J, le dernier nombre écrit. La crête est deux carreaux plus haut."], [P19.C / 4, "Vérifie le 2 et le carré de *θ*_{m}."]],
      sinon: "Écris *E*_{ptmax} = ½·C·*θ*_{m}², puis isole C." },
    "pc19-b": { nom: "*E*_{c1}", unite: "J", ex: "0,012", val: P19.c, rel: 0.05, p: { rv: 1, rw: 1 },
      bon: `*E*_{c1} = *E*_{m} − *E*_{pt}(*t*_{1}) = 0,050 − 0,025 = <b>${fr(P19.c, 3)} J</b>. Ici, les deux énergies sont égales. Écris bien la soustraction : sans elle, on croit que tu as lu *E*_{pt}.`,
      pieges: [[P19.E, "C’est l’énergie mécanique. Une partie est encore dans le fil."], [0.075, "On retranche *E*_{pt}, on ne l’ajoute pas."]],
      sinon: "Lis *E*_{pt} sur la courbe à 0,3 s, puis retranche-la de *E*_{m}." },
    "pc16-b": { nom: "*E*_{m}", unite: "mJ", ex: "12", val: 1000 * P16.E, rel: 0.026, p: { rv: 1, rw: 1 },
      bon: `En *θ* = 0, la bille est au plus bas : *E*_{p} = 0, donc *E*_{m} = *E*_{c}. Dix millijoules valent quatre carreaux, et la courbe culmine quatre carreaux au-dessus de 30 : <b>${fr(1000 * P16.E, 0)} mJ</b>.`,
      pieges: [[30, "30 est le dernier nombre écrit sur l’axe. La courbe monte plus haut."], [31, "Un carreau ne vaut pas 1 mJ. Compte les carreaux entre 20 et 30."], [34, "Un carreau ne vaut pas 1 mJ. Compte les carreaux entre 20 et 30."], [0, "Au bord, *E*_{c} = 0. Mais *E*_{p}, elle, n’est pas nulle."]],
      sinon: "Cherche l’endroit où *E*_{p} = 0. Compte ensuite les carreaux, à partir de 30." },
    "pc16-c": { nom: "v_{max}", unite: uv, ex: "2,4", val: P16.v, p: {},
      bon: `En bas, *E*_{m} = ½·m·v_{max}², donc v_{max} = √(2·*E*_{m}/m) = √(2 × 0,040/0,350) = <b>${fr(P16.v, 2)} ${uv}</b>.`,
      pieges: [[P16.v / Math.SQRT2, "Tu as oublié le ½ de l’énergie cinétique."], [P16.v ** 2, "C’est v_{max}². Il manque la racine."], [P16.v * Math.sqrt(1000), "Convertis : *E*_{m} en joules et m en kilogrammes."], [P16.v / Math.sqrt(1000), "Convertis : la masse se met en kilogrammes."], [P16.v / P16.L, "C’est la vitesse angulaire. Le sujet demande la vitesse linéaire."]],
      sinon: "En bas, toute l’énergie est cinétique : *E*_{m} = ½·m·v_{max}². Mets tout en joules et en kilogrammes." },
    "pc16-d": { nom: "*θ*_{1}", unite: "rad", ex: "0,31", val: P16.a, abs: 1, p: {},
      bon: `Si *E*_{p} = *E*_{c}, chacune vaut *E*_{m}/2. Donc *θ*² = *θ*_{max}²/2, et *θ* = ±*θ*_{max}/√2 = <b>±${fr(P16.a, 2)} rad</b>.`,
      pieges: [[P16.X / 2, "La moitié de l’énergie n’est pas la moitié de l’angle : l’angle est au carré."], [P16.X ** 2 / 2, "C’est *θ*². Il manque la racine."], [P16.X, "En *θ*_{max}, *E*_{c} est nulle."]],
      sinon: "Les deux énergies sont égales, et leur somme vaut *E*_{m}. Combien vaut chacune ? *E*_{p} grandit comme *θ*², et vaut *E*_{m} en *θ*_{max}." },
    "pc23": { nom: "θ̇_{max}", unite: uw, ex: "2,4", val: P23.w, p: {},
      bon: `*θ*_{0} = 9 × π/180 = ${fr(P23.r, 3)} rad. Puis θ̇_{max} = *θ*_{0}·√(g/ℓ) = ${fr(P23.r, 3)} × √(10/2,4) = <b>${fr(P23.w, 2)} ${uw}</b>.`,
      pieges: [[P23.a * Math.sqrt(P23.g / P23.l), "L’angle doit être en radians : multiplie par π/180."], [P23.w ** 2, "C’est θ̇_{max}². Il manque la racine."], [P23.r * Math.sqrt(P23.l / P23.g), "Tu as retourné la fraction."], [P23.w * P23.l, "C’est la vitesse linéaire, ℓ·θ̇_{max}. Le sujet demande la vitesse angulaire."], [(P23.r * P23.g) / P23.l, "Il manque la racine sur g/ℓ."]],
      sinon: "Simplifie par ½, m et ℓ. Isole θ̇_{max}. Mets *θ*_{0} en radians." },
    "pc25-em": { nom: "E_{m}", unite: "J", ex: "3,2 × 10^-3", val: P25.E, rel: 0.05, p: { rv: 1 },
      bon: `Quand θ̇ est au plus haut, le fil n’est pas tordu. Donc E_{m} = ½·J_{Δ}·θ̇_{max}² = ½ × 6,67.10⁻³ × 0,25² = <b>${sciF(P25.E, 1)} J</b>.`,
      pieges: [[2 * P25.E, "Tu as oublié le ½."], [0.5 * P25.J * P25.V, "Tu as oublié le carré de la vitesse angulaire."], [0.5 * P25.J * 0.01, "0,1 est un nombre de l’axe. La crête est bien plus haute."], [0.5 * P25.J * 0.04, "Relis la crête : elle dépasse le trait de 0,2, et chaque petit carreau vaut 0,01."]],
      sinon: "Choisis l’instant où E_{pt} = 0 : là, E_{m} = ½·J_{Δ}·θ̇². Lis θ̇ sur la courbe." },
    "pc25-w": { nom: "W_{C}", unite: "J", ex: "3,2 × 10^-3", val: P25.W, rel: 0.11, p: { rv: 1, rw: 1 },
      bon: `W_{C} = −ΔE_{pt} = ΔE_{c}, car E_{m} est constante. À t_{1} = 0, θ̇ = 0. À t_{2} = 3,4 s, on lit θ̇ = 0,20. Donc W_{C} = ½ × 6,67.10⁻³ × 0,20² = <b>${sciF(P25.W, 1)} J</b>. Il est positif : le fil rend de l’énergie à la barre.`,
      pieges: [[-P25.W, "Le signe est inversé. La barre est plus rapide qu’au départ : le fil l’a aidée."], [2 * P25.W, "Tu as oublié le ½."], [P25.E, "C’est toute l’énergie mécanique. À 3,4 s, une partie est encore dans le fil."], [P25.E - P25.W, "C’est l’énergie qui reste dans le fil à 3,4 s."], [0.5 * P25.J * P25.w, "Tu as oublié le carré de la vitesse angulaire."]],
      sinon: "E_{m} est constante, donc W_{C} = −ΔE_{pt} = ΔE_{c}. Lis θ̇ aux deux instants." },
    "sm10-b": { nom: "m", unite: "kg", ex: "0,12", val: S10.m, p: { rv: 1 },
      bon: `On compte trois carreaux de 0 à π, et la ligne coupe la courbe au premier : *θ*_{max} = π/3. En ce point E_{m1} = m·g·(ℓ/2)·(1 − cos *θ*_{max}), donc m = 0,5/(9,80 × 0,30 × 0,5) = <b>${fr(S10.m, 2)} kg</b>.`,
      pieges: [[S10.masse(S10.E1, S10.X, S10.l), "Deux oublis donnent cette valeur : G est à ℓ/2 de l’axe, et il n’est monté que de (ℓ/2)·(1 − cos *θ*_{max}). Lequel est le tien ?"], [S10.E1 / (S10.g * (S10.l / 2) * (S10.X ** 2 / 2)), "π/3 n’est pas un petit angle : garde 1 − cos *θ*."], [S10.masse(S10.E1, 2 * S10.X), "Tu as pris la largeur totale. L’amplitude se compte depuis zéro."], [S10.masse(S10.E1, Math.PI), "π est un nombre écrit sur l’axe. La ligne coupe la courbe bien avant."]],
      sinon: "Lis l’angle où la ligne E_{m1} coupe la courbe. Là, E_{m1} = m·g·(ℓ/2)·(1 − cos *θ*_{max})." },
    "pc16r": { nom: "|θ̇|", unite: uw, ex: "2,4", val: Q16.w, abs: 1, p: { rv: 1 },
      bon: `En θ = 0, on lit E_{C} = 10,8 mJ : c’est aussi E_{m}, la question 2.1. J_{Δ} = 0,05 × 0,7² = ${fr(Q16.J, 4)} kg.m². Donc <span class="pe-nc">|θ̇|</span> = √(2 × 0,0108/${fr(Q16.J, 4)}) = <b>${fr(Q16.w, 2)} ${uw}</b>.`,
      pieges: [[Q16.w / Math.SQRT2, "Vérifie deux choses : le ½ de l’énergie cinétique, et *J*_{Δ}, qui n’est pas m."], [Q16.w ** 2, "C’est θ̇². Il manque la racine."], [Math.sqrt((2 * 0.004) / Q16.J), "4 est le dernier nombre écrit sur l’axe. La courbe monte bien plus haut."], [Q16.w * Math.sqrt(1000), "Mets l’énergie en joules."]],
      sinon: "Lis E_{C} en θ = 0. Calcule J_{Δ} = m.L². Puis E_{C} = ½·J_{Δ}·θ̇²." },
  };

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const cal = Object.keys(CALC).map(seul).filter((x) => x != null), nc = cal.filter(Boolean).length;
    const calculs = cal.length ? ` Calculs réussis du premier coup : ${nc} sur ${cal.length}.` : "";
    const Q = [[() => ctx.juste("w-couple"), "le travail du couple de torsion"], [() => ctx.juste("lire-cuvette"), "*E*_{c} lue entre la courbe et la ligne"], [() => ctx.juste("epp"), "l’énergie de pesanteur d’un pendule"], [() => ctx.juste("ed-energie"), "l’équation du mouvement, par l’énergie"], [() => ctx.juste("deux-lignes"), "osciller ou tourner"], [() => seul("pc25-w"), "le travail du couple, à partir de θ̇(*t*)"]];
    const rows = Q.map(([f, t]) => { const ok = f(); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["tour-pari", "tu avais prévu le tour complet", "le tour complet t’avait surpris"], ["ralentit", "tu savais que ralentir n’est pas perdre de l’énergie mécanique", "l’énergie mécanique qui ne change pas t’avait surpris"], ["tension", "tu avais vu que le fil tire plus fort que le poids", "la tension plus grande que le poids t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase}${calculs} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/energie-pendules/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>L’énergie et le travail d’un fil tordu : exercice 1.</li><li>La vitesse d’un pendule de torsion : exercice 2.</li><li>L’énergie d’un pendule pesant : exercice 3.</li><li>Lire une énergie en fonction du temps : exercice 4.</li><li>Lire une énergie en fonction de l’angle : exercice 5.</li><li>Osciller ou tourner : exercice 6.</li><li>Un relevé de crêtes : exercice 7.</li><li>Démontrer, ligne par ligne : exercice 8.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : la vitesse de départ ---------- */
  S.epCib = false;                                                     // défi réussi
  const CTL = {
    lancer: {
      html: () => `<div class="ctl"><p class="pe-res" id="ep-res" aria-live="polite"></p>
<p class="small" id="ep-etat" aria-live="polite"></p>
<div class="nw-cur"><label><span>vitesse</span><input id="ep-w" type="range" min="${REG.min}" max="${REG.max}" step="${REG.pas}" value="${REG.w0}" aria-label="Vitesse angulaire de départ, en radians par seconde"><output id="ep-wo" for="ep-w"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="ep-mm" hidden disabled>Montre-moi</button><button type="button" class="ctl-btn" id="ep-go">Lancer</button><button type="button" class="ctl-btn alt" id="ep-m" aria-label="Diminuer de 0,1">− 0,1</button><button type="button" class="ctl-btn alt" id="ep-p" aria-label="Augmenter de 0,1">+ 0,1</button></div>
<div id="ep-fin" hidden><p>${pct(ix(`À la vitesse limite, l’énergie de départ vaut juste le sommet : ½·*J*_{Δ}·θ̇_{0}² = 2·${MGDC}. On trouve ${fr(W_LIM, 2)} ${uw}.`))}</p></div></div>`,
      init() {
        const s = scenes.courbe, iw = $("#ep-w"), go = $("#ep-go"), et = $("#ep-etat"), mm = $("#ep-mm"), fin = $("#ep-fin");
        if (!iw) return;
        ctx.renderMath(fin);
        let nb = 0;                                                      // les lancers déjà faits : après trois, on peut demander à voir
        const w = () => Math.round(Number(iw.value) * 10) / 10;
        const pose = () => {
          const E = ec(BAR.J, w()); Object.assign(s.p, { mv: 0, x: 0, av: 0, w0: w(), niv: E, ln: `${fr(E, 2)} J` }); s.render();
          $("#ep-wo").textContent = `${fr(w(), 1)} rad·s⁻¹`; $("#ep-res").innerHTML = pct(ix(`*E*_{m} = ${fr(E, 2)} J`)); fin.hidden = !S.epCib; ctx.majNav();
        };
        const geste = () => { ctx.stop(); pose(); et.textContent = ""; go.disabled = false; };
        const pas = (d) => { iw.value = String(Math.min(REG.max, Math.max(REG.min, w() + d))); geste(); };
        iw.addEventListener("input", geste); $("#ep-m").addEventListener("click", () => pas(-REG.pas)); $("#ep-p").addEventListener("click", () => pas(REG.pas));
        // pendant un lancer, les réglages attendent : un geste le couperait avant qu'on voie la fin
        const libre = (oui) => { for (const e of [iw, $("#ep-m"), $("#ep-p")]) if (e) e.disabled = !oui; go.disabled = true; mm.disabled = !oui || mm.hidden; };
        const lancer = async () => {
          ctx.stop(); const v = w(), ok = fait(v); pose(); libre(false); const T = ok ? date(v, 2 * Math.PI) : montee(v);      // un tour entier, ou la montée jusqu’à l’arrêt
          Object.assign(s.p, { mv: 1, av: 0, tps: `0;${T}` }); s.render(); et.textContent = "";
          await ctx.tween(s, { av: 1 }, 2000 * T);
          if ($("#ep-go") !== go) return false;                          // l'élève a changé d'étape
          libre(true); if (s.p.av < 0.99) { go.disabled = false; return false; }
          nb++; if (v === REG_OK) S.epCib = true;
          et.innerHTML = pct(ix(v === REG_OK ? `Elle fait le tour. À ${fr(v - 0.1, 1)} ${uw}, elle ne passe pas : c’est la plus petite vitesse.` : ok ? "Elle fait le tour. Une vitesse plus petite suffit-elle ?" : `Elle s’arrête à ${dg(haut(ec(BAR.J, v)))} : elle va revenir.`));
          fin.hidden = !S.epCib; mm.hidden = S.epCib || nb < 3; mm.disabled = mm.hidden; ctx.majNav();
          return true;
        };
        go.addEventListener("click", lancer);
        mm.addEventListener("click", async () => { mm.hidden = mm.disabled = true; for (const v of [REG_OK - 0.1, REG_OK]) { iw.value = v.toFixed(1); geste(); if (!(await lancer())) return; if (v !== REG_OK) { libre(false); await ctx.wait(1800); if ($("#ep-go") !== go) return; } } });      // le temps de lire « elle s’arrête »
        pose();
      },
    },
    // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
    calc: {
      html: (st) => { const c = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${ix(c.nom)} =</span><input id="cin"${c.ex.length > 6 ? ' class="long"' : ""} type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${c.ex}"><span class="unite">${c.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
      init(st) {
        const c = CALC[st.cle], e = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), rel = c.rel || 0.03;
        const fam = Object.values(LUES).find((f) => f[c.unite] != null) || LUES[c.unite], un = fam[c.unite] || 1;   // les unités de la même grandeur, et celle de la question
        const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (t) => { fb.innerHTML = ctx.html(pct(ix(t))); ctx.renderMath(fb); };
        const fini = (anime) => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); /* l’entrée de l’étape est coupée : on repart de l’état de cette étape, pas de celle qu’on quitte */ if (anime) ctx.tween(sc, { ...st.base, ...c.p }, 900); else { sc.p = { ...st.base, ...c.p }; sc.render(); } ctx.majNav(); };
        if (e.ok) { inp.value = e.val; dire(c.bon); fini(); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const l = lire(inp.value);
          if (!Number.isFinite(l.v)) { dire(`Écris un nombre, en ${c.unite}. Par exemple ${c.ex}.`); return; }
          if (l.u && fam[l.u] == null) { dire(`Je ne lis pas cette unité ici. Donne ta réponse en ${c.unite}.`); return; }
          let v = (l.v * (l.u ? fam[l.u] : un)) / un; if (c.abs) v = Math.abs(v);                 // la valeur, dans l'unité de la question
          if (proche(v, c.val, { rel })) { e.ok = true; e.val = inp.value; ctx.memoriser(); dire(`Oui. ${c.bon}`); fini(true); $("#next").focus(); }
          else {
            e.essais++; ctx.memoriser();
            const dix = Math.log10(Math.abs(v / c.val)), n10 = Math.round(dix), signe = proche(-v, c.val, { rel });
            const p = c.pieges.filter(([x]) => (x === 0 ? v === 0 : proche(v, x, { rel: 0.03 }))).sort((a, b) => Math.abs(v - a[0]) - Math.abs(v - b[0]))[0]
              || (signe ? [0, "Le nombre est bon, pas le signe."] : v / c.val > 0 && n10 && Math.abs(dix - n10) < 0.02 ? [0, "Tes chiffres sont bons, pas la puissance de dix. Reprends les exposants et les unités."] : null);
            dire(`<b>Pas tout à fait.</b> ${p ? p[1] : c.sinon}`);
          }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (k) => { if (k.key === "Enter" && inp.value.trim()) { k.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { e.ok = e.vu = true; inp.value = ""; ctx.memoriser(); dire(c.bon); fini(true); ctx.voir(fb); $("#next").focus(); });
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
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, pct(ix(t))])),
    // ce que l'élève a calculé : gardé avec ses réponses, sur son appareil
    etat: () => ({ calc: S.calc, cib: S.epCib }),
    retablir(o) { S.calc = (o && o.calc) || {}; S.epCib = !!(o && o.cib); },
    reset() { S.epCib = false; S.calc = {}; },
    plain: (s) => s.replace(/⃗/g, "").replace(/θ\u0308/g, "thêta seconde").replace(/θ\u0307/g, "thêta point").replace(/[xz]\u0308|ẍ/g, (m) => `${m === "ẍ" ? "x" : m[0]} seconde`).replace(/θ/g, "thêta").replace(/ℳ|𝓜/g, "M").replace(/_Δ/g, " delta").replace(/→/g, " vers ").replace(/N·m·rad⁻¹/g, " newtons mètres par radian ").replace(/rad·s⁻²/g, " radians par seconde carrée ").replace(/rad·s⁻¹/g, " radians par seconde ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/kg·m²/g, " kilogrammes mètres carrés ").replace(/N·m/g, " newtons mètres "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
