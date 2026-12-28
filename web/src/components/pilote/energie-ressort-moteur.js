/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'énergie de l'oscillateur solide-ressort », V3 (plan : docs/refonte/specs/energie-ressort.md).
 *
 * Dix parties, 38 étapes : l'énigme (la vitesse à mi-chemin), ce qu'il faut savoir, le travail du ressort, l'énergie rangée
 * dans le ressort, l'énergie mécanique et la cuvette, la lecture des diagrammes, l'équation par l'énergie (à passer), le
 * frottement, quatre sujets du bac (SVT 2025 N, PC 2017 R, PC 2015 N, SM 2023 N), le bilan. Toutes les filières.
 *
 * Suite de la leçon « oscillateur-elastique » : même montage, mêmes notations. Les scènes vivent dans
 * energie-ressort-scenes-{a,b}.js, les données sourcées et les calculs dans energie-ressort-outils.js : AUCUN nombre affiché
 * n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./energie-ressort-autrement";
import {
  fr, outilsMvt, epe, SAV, SAV_E, SAV_2, SAV_V, M, K, X, EM, VM, T0, AC, VP, RAC34, RAC12, CIB, REG, reussi, DX, DX_P, DX_K,
  RAP, RAP_W, RAP_F, FRO, X2, DEM, S25, P17, P15, P11, S23,
} from "./energie-ressort-outils";
import { scenesA } from "./energie-ressort-scenes-a";
import { scenesB } from "./energie-ressort-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uk = "N·m⁻¹", uv = "m·s⁻¹";
  const g = (x) => fr(1000 * x, 0);
  const mJ = (x, d = 0) => `${fr(x, d)} mJ`;
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const dates = (...f) => f.map((x) => x.toFixed(5)).join(";");
  const tn = (s) => String(s).replace(",", "{,}");

  const FIN = [
    ["*E*_{pe} = ½·*K*·*x*²", "rangée dans le ressort ; la masse n’y entre pas"],
    ["*W*(*F⃗*) = −Δ*E*_{pe}", "seuls le départ et l’arrivée comptent"],
    ["*E*_{m} = *E*_{c} + *E*_{pe}", "sans frottement, elle ne change pas"],
    ["*E*_{m} = ½·*K*·*X*_{m}² = ½·*m*·*V*_{max}²", "sans frottement : aux deux bouts, puis en O"],
    ["*E*_{c} = *E*_{m} − *E*_{pe}", "le chemin le plus court vers une vitesse"],
    ["Avec un frottement *f⃗* : Δ*E*_{m} = *W*(*f⃗*)", "l’énergie perdue passe en chaleur"],
    ["Un diagramme : nom de l’axe, échelle, bords", "le nombre imprimé n’est que l’échelle"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, FIN);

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
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const R = (o) => ({ jeu: "ressort", dispo: "un", tit: "", sub: "", av: 0, tps: "0", X, T: T0, phi: 0, tau: 0, Xb: X, Tb: T0, n1: "", n2: "", r1: 0, r2: 0, g1: 1, g2: 1, siege: 0, F: 0, Fa: 0, v: 0, P: 0, R: 0, eau: 0, chrono: 0, axe: 1, gx: 0, plein: 0, q2: "v", c2: 0, tmax: 2, ym: 7, yp: 2, ab: 0, per: 0, cr: 0, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", K, X, x: X, mv: 0, av: 0, tps: "0", q: 1, eau: "0", pg: 9, pd: 9, em: 0, em0: 0, sp: 0, sc: 0, barres: 0, bords: 0, num: 0, xmax: 5, emax: 24, pasx: 2, pase: 5, tri: 0, rect: 0, bande: 0, x12: 0, c2: 0, noms: 0, bas: 0, rv: 0, rw: 0, ...o });
  const subM = sv(`*m* = ${g(M)} g · *K* = ${fr(K, 0)} ${uk}`);
  const svt = "Sujet SVT · session normale 2025", pcs = "Sujet PC · à ton programme", sms = "Sujet SM · pour aller plus loin en PC et en SVT", eqs = "Tombé en SM et une fois en PC, avec d’autres oscillateurs";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;

  /* ---------- les 10 parties (38 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Le travail du ressort", court: "Travail" },
    { name: "Dans le ressort", court: "Ressort" },
    { name: "Le solide et le ressort", court: "Cuvette" },
    { name: "Lire un diagramme", court: "Lire" },
    { name: "L’équation, par l’énergie", court: "Équation" },
    { name: "Le frottement", court: "Frotter" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "mi-chemin-pari", beat: 0, scene: "mobile", set: R({ tit: "Le solide de la leçon précédente", sub: "on va le lâcher, sans frottement" }),
      text: [`On lâche le solide à ${fr(X, 0)} cm de O : c’est *X*_{m}. Il s’arrête un instant à chaque bout. En O, il va le plus vite.`, `On s’intéresse au point situé à mi-chemin, en *x* = ${fr(X / 2, 0)} cm.`],
      pari: {
        label: "À mi-chemin, sa vitesse est…", tranche: "mi-chemin",
        ...BET([
          ["la moitié du maximum", "Pari noté. Ton idée : à la moitié du chemin, la moitié de la vitesse. Tu le vérifieras plus loin."],
          ["plus de la moitié", "Pari noté. Ton idée : il prend vite presque toute sa vitesse. Tu le vérifieras plus loin.", 1],
          ["moins de la moitié", "Pari noté. Ton idée : il accélère surtout près de O. Tu le vérifieras plus loin."],
        ]),
        apres: { html: "<p>Pour trancher, on ne va pas compter les distances. On va compter l’énergie.</p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-ec", beat: 1, scene: "mobile", set: R({ X: 3, phi: -Math.PI / 2, v: 1, tit: "Un solide qui passe en O", sub: sv(`*m* = ${g(SAV.m)} g · *v* = ${fr(SAV.v, 2)} ${uv}`) }), sujet: "l’énergie cinétique",
      text: ["La première énergie à compter : un solide en mouvement porte une énergie cinétique *E*_{c}.", `Celui-ci a une masse de ${g(SAV.m)} g. Il passe en O à ${fr(SAV.v, 2)} ${uv}.`],
      verifie: {
        label: ix("*E*_{c} = ?"),
        ...VF([
          [mJ(SAV_E), true, `Oui : ½·*m*·*v*² = 0,5 × ${fr(SAV.m, 2)} × ${fr(SAV.v, 2)}² = ${fr(SAV_E / 1000, 3)} J.`],
          [mJ(SAV_2), false, "Tu as oublié le facteur ½.", "Quel nombre est devant *m*·*v*² ?"],
          [mJ(SAV_V), false, "Tu as oublié d’élever la vitesse au carré.", "Dans la formule, quelle lettre est au carré ?"],
        ]),
        apres: { tex: [[tx`E_c=\tfrac12\,m\,v^2`, "E_c = ½·m·v²"]], html: "<p>*m* en kilogrammes, *v* en mètres par seconde : *E*_{c} sort en joules. 1 J = 1000 mJ.</p>" },
      } },

    /* ===== 2. Le travail du ressort ===== */
    { cle: "aire-pari", beat: 2, scene: "courbe", set: C("aire", { x: 0, tit: "La main écarte le solide", sub: "lentement, de O jusqu’à *X*_{m}" }), seq: [{ p: { x: 4 }, d: 2200, w: 300 }],
      text: ["Avant de lâcher le solide, la main l’écarte : elle fournit un travail. Une force constante *F*, qui tire dans le sens du mouvement sur une distance *d*, fournit un travail *F*·*d*.", "Ici, la force de la main grandit : zéro en O, *K*·*X*_{m} au bout."],
      pari: {
        label: ix("Comparé à (*K*·*X*_{m}) × *X*_{m}, le travail de la main est…"),
        reveal: [{ p: { rect: 1 }, d: 700 }, { p: { tri: 1 }, d: 1200, w: 200 }],
        ...BET([
          ["égal", "Tu as pris la force du bout pour tout le trajet. Au début, la main tire à peine."],
          ["la moitié", "La force part de zéro et grandit régulièrement : en moyenne, elle vaut la moitié de la force du bout.", 1],
          ["le double", "Tu penses que la force qui grandit ajoute du travail. Elle ne dépasse jamais *K*·*X*_{m} : le travail reste sous le rectangle."],
        ]),
        apres: { tex: [[tx`W_{main}=\tfrac12\,K\,X_m^{\,2}`, "W(main) = ½·K·X_m²"]], html: "<p>Sur un tout petit pas, le travail est un rectangle très mince. On les ajoute tous : c’est l’aire sous la droite, la moitié du rectangle en pointillé.</p>" },
      } },
    { cle: "aire-calc", beat: 2, scene: "courbe", set: C("aire", { tri: 1, num: 1, tit: "L’aire du triangle", sub: sv(`*K* = ${fr(K, 0)} ${uk} · *X*_{m} = ${fr(X, 1)} cm`) }), sujet: "le travail pour étirer un ressort",
      text: [`Le ressort de la leçon : *K* = ${fr(K, 0)} ${uk}. La main l’étire de ${fr(X, 1)} cm.`],
      pari: {
        label: "Le travail de la main vaut…",
        ...VF([
          [`${fr(AC.ok, 3)} J`, true, `Oui : ½·*K*·*X*_{m}² = 0,5 × ${fr(K, 0)} × ${fr(X / 100, 3)}².`],
          [`${fr(AC.rect, 3)} J`, false, "C’est l’aire du rectangle. Le travail est l’aire du triangle.", "Quelle part du rectangle le triangle occupe-t-il ?"],
          [`${fr(AC.sansCarre, 2)} J`, false, "Tu as oublié le carré de *X*_{m}.", "Mets *X*_{m} en mètres, puis élève-le au carré. Que trouves-tu ?"],
        ]),
        apres: { html: `<p>${fr(AC.ok, 3)} J, c’est ${mJ(EM)}. À ces petites échelles, on compte en millijoules.</p>` },
      } },
    { cle: "signe-retour", beat: 2, scene: "mobile", set: R({ tps: dates(0, T0 / 4, T0 / 2), tit: "On lâche", sub: "le ressort est étiré" }), sujet: "le signe du travail de la force du ressort",
      text: ["On ouvre la main. Le solide va de *X*_{m} vers O.", "On cherche le signe du travail de *F⃗*, la force du ressort."],
      pari: {
        label: ix("Pendant ce trajet, *W*(*F⃗*) est…"),
        reveal: [{ p: { F: 1, Fa: 1 }, d: 700 }, { p: { av: 1 }, d: 1800, w: 300 }],
        ...VF([
          ["positif", true, "Oui : *F⃗* pointe vers O, et le solide va vers O."],
          ["négatif", false, "Tu as pris le signe de *F*_{x}. Le travail compare la force au déplacement, pas à l’axe.", "Le ressort aide-t-il le solide à aller vers O, ou le retient-il ?"],
          ["nul", false, "La force est nulle en O, à l’arrivée. Avant, elle tire le solide tout le long.", "Sans la force du ressort, le solide partirait-il ?"],
        ]),
        apres: { html: "<p>Après O, le solide s’éloigne et *F⃗* le retient : son travail devient négatif.</p>" },
      } },
    { cle: "travail", beat: 2, scene: "courbe", set: C("aire", { x: 1.6, x12: 1, pg: 0, pd: 0, tit: "De *x*_{1} à *x*_{2}", sub: "la main mène le solide lentement" }), seq: [{ p: { x: 3.4 }, d: 1600, w: 300 }], sujet: "le travail de la force du ressort entre deux positions",
      text: ["La main mène lentement le solide de *x*_{1} à *x*_{2}. Son travail est une différence de deux triangles.", "À chaque instant, le ressort tire aussi fort que la main, en sens inverse."],
      deriv: [
        { tex: tx`W_{main}(O\to x_1)=\tfrac12 K x_1^{\,2}`, alt: "de O à x₁, la main : ½·K·x₁²", r: "le petit triangle" },
        { tex: tx`W_{main}(O\to x_2)=\tfrac12 K x_2^{\,2}`, alt: "de O à x₂, la main : ½·K·x₂²", r: "le grand triangle" },
        { tex: tx`W_{main}(x_1\to x_2)=\tfrac12 K x_2^{\,2}-\tfrac12 K x_1^{\,2}`, alt: "de x₁ à x₂, la main : ½·K·x₂² − ½·K·x₁²", r: "le grand moins le petit" },
      ],
      pari: {
        label: ix("Pour le ressort, *W*(*F⃗*) = ?"),
        reveal: [{ p: { bande: 1 }, d: 900 }],
        ...VF([
          ["½·*K*·(*x*_{1}² − *x*_{2}²)", true, "Oui : l’opposé du travail de la main."],
          ["½·*K*·(*x*_{2}² − *x*_{1}²)", false, "C’est le travail de la main. Le ressort tire dans l’autre sens.", "Quand on étire le ressort, sa force aide-t-elle ou retient-elle ?"],
          ["½·*K*·(*x*_{1} − *x*_{2})²", false, "Le carré d’une différence n’est pas la différence des carrés.", "Essaie avec 3 et 1 : que valent 3² − 1² et (3 − 1)² ?"],
        ]),
        apres: { html: "<p>*F⃗* ne dépend que de la position. La formule reste donc vraie quand on lâche le solide, et même s’il traverse O.</p>" },
      } },

    /* ===== 3. L'énergie rangée dans le ressort ===== */
    { cle: "epe", beat: 3, scene: "courbe", set: C("cuvette", { x: 0, pg: 0, pd: 0, tit: "Ce que le ressort garde", sub: "selon l’écart *x*" }), seq: [{ p: { x: 4, pd: 4 }, d: 2200, w: 300 }], sujet: "le lien entre le travail du ressort et l’énergie potentielle élastique",
      text: [`La main a fourni ${mJ(EM)}. Au retour, le ressort les rend : ils étaient rangés en lui.`, "C’est son [[epe|énergie potentielle élastique]] *E*_{pe}. On la compte à partir du ressort non déformé : là, elle est nulle."],
      deriv: [
        { tex: tx`E_{pe}=\tfrac12\,K\,x^2`, alt: "E_pe = ½·K·x²", r: "l’énergie rangée pour un écart *x*" },
        { tex: tx`W(\vec F)=\tfrac12 K x_1^{\,2}-\tfrac12 K x_2^{\,2}`, alt: "W(F⃗) = ½·K·x₁² − ½·K·x₂²", r: "le résultat précédent" },
        { tex: tx`\Delta E_{pe}=E_{pe}(x_2)-E_{pe}(x_1)`, alt: "ΔE_pe = E_pe(x₂) − E_pe(x₁)", r: "une variation : l’arrivée moins le départ" },
      ],
      pari: {
        label: ix("Donc *W*(*F⃗*) = ?"),
        ...VF([
          ["−Δ*E*_{pe}", true, "Oui : les deux différences sont opposées."],
          ["Δ*E*_{pe}", false, "Regarde l’ordre : le travail commence par *x*_{1}, la variation commence par *x*_{2}.", "Dans la deuxième ligne, quel terme vient en premier ?"],
          ["−Δ*E*_{c}", false, "L’énergie cinétique n’est dans aucune de ces lignes. On parle ici du ressort.", "Quelle énergie s’écrit ½·*K*·*x*² ?"],
        ]),
        apres: { html: "<p>Un travail positif du ressort, c’est de l’énergie qu’il perd.</p>" },
      } },
    { cle: "double-ecart", beat: 3, scene: "courbe", set: C("cuvette", { pg: 0, pd: 4, xmax: 9, emax: 90, tit: "Deux fois plus loin", sub: `écarté de ${fr(X, 0)} cm, il garde ${mJ(EM)}` }),
      text: [`Écarté de ${fr(X, 0)} cm, ce ressort garde ${mJ(EM)}.`, `On l’écarte de ${fr(2 * X, 0)} cm.`],
      pari: {
        label: "Il garde maintenant…",
        reveal: [{ p: { x: 2 * X, pd: 2 * X, sub: `à ${fr(X, 0)} cm : ${mJ(EM)} · à ${fr(2 * X, 0)} cm : ${mJ(4 * EM)}` }, d: 2200 }],
        ...BET([
          [mJ(2 * EM), "Tu as doublé, comme l’écart. Mais la force double aussi : le triangle est deux fois plus large et deux fois plus haut."],
          [mJ(epe(K, 2 * X)), "L’écart est au carré : 2² = 4.", 1],
          [mJ(8 * EM), "Tu as compté le doublement une fois de trop. Le triangle est deux fois plus large et deux fois plus haut."],
        ]),
        apres: { html: "<p>Deux fois plus loin, quatre fois plus d’énergie. Trois fois plus loin, neuf fois plus.</p>" },
      } },
    { cle: "epe-masse", beat: 3, scene: "mobile", set: R({ dispo: "deux", g1: 0.9, g2: 1.4, n1: "masse *m*", n2: "masse 2*m*", tit: "Deux solides", sub: "même ressort, même écart" }), sujet: "ce dont dépend l’énergie potentielle élastique",
      text: ["Deux ressorts identiques, avec le même écart. Le solide du bas est deux fois plus lourd."],
      pari: {
        label: ix("Pour le ressort du bas, *E*_{pe} est…"),
        ...VF([
          ["la même", true, "Oui : ni *m* ni *v* n’entrent dans ½·*K*·*x*²."],
          ["deux fois plus grande", false, "Tu penses à *m*·*g*·*z*, l’énergie d’un solide en hauteur. Ici, c’est le ressort qui garde l’énergie.", "Où est *m* dans ½·*K*·*x*² ?"],
          ["deux fois plus petite", false, "Le solide lourd ira moins vite, mais le ressort, lui, est écarté pareil.", "Les deux ressorts sont-ils dans le même état ?"],
        ]),
        apres: { html: "<p>*E*_{pe} parle du ressort : sa raideur, son écart. Ce n’est pas l’énergie de pesanteur *m*·*g*·*z*.</p>" },
      } },

    /* ===== 4. Le solide et le ressort ===== */
    { cle: "em-constante", beat: 4, scene: "courbe", set: C("cuvette", { mv: 1, tps: dates(0, T0), tit: "On lâche le solide", sub: "aucun frottement" }), sujet: "la conservation de l’énergie mécanique",
      text: ["Le plan est horizontal : le poids et la réaction ne travaillent pas. Sans frottement, seule *F⃗* travaille."],
      deriv: [
        { tex: tx`\Delta E_c=W(\vec F)`, alt: "ΔE_c = W(F⃗)", r: "théorème de l’énergie cinétique : la somme des travaux" },
        { tex: tx`W(\vec F)=-\Delta E_{pe}`, alt: "W(F⃗) = −ΔE_pe", r: "ce que le ressort perd" },
      ],
      pari: {
        label: "On en déduit que…",
        reveal: [{ p: { barres: 1, em: 1 }, d: 800 }, { p: { av: 1 }, d: 4200, w: 300 }],
        ...VF([
          ["leur somme est constante", true, "Oui : Δ*E*_{c} + Δ*E*_{pe} = 0."],
          ["chacune est constante", false, "Le solide part de l’arrêt et prend de la vitesse : *E*_{c} change.", "Que devient *E*_{c} quand le solide quitte *X*_{m} ?"],
          ["elles sont toujours égales", false, "Leurs variations sont opposées. Cela ne les rend pas égales.", "Au moment du lâcher, que vaut *E*_{c} ? Et *E*_{pe} ?"],
        ]),
        apres: { tex: [[tx`E_m=E_c+E_{pe}`, "E_m = E_c + E_pe"]], html: "<p>C’est l’[[em|énergie mécanique]] du système solide-ressort. Regarde les barres : ce que l’une perd, l’autre le gagne.</p><p class=\"small\">L’énergie de pesanteur ne change pas : on la prend nulle à la hauteur de G.</p>" },
      } },
    { cle: "deux-bouts", beat: 4, scene: "courbe", set: C("cuvette", { em: 1, bords: 1, tit: "Au bout de la course", sub: "le solide est en *X*_{m}" }), sujet: "l’énergie à une extrémité de la course",
      text: ["Le solide est en *X*_{m}. Il s’arrête un instant avant de repartir.", "La ligne horizontale marque *E*_{m}."],
      pari: {
        label: ix("En cet instant, l’énergie mécanique est…"),
        reveal: [{ p: { sp: 1, barres: 1 }, d: 800 }],
        ...VF([
          ["tout entière en *E*_{pe}", true, "Oui : *v* = 0, donc *E*_{c} = 0."],
          ["tout entière en *E*_{c}", false, "Tu as échangé les deux. Le solide est arrêté.", "Quelle énergie dépend de la vitesse ?"],
          ["nulle à cet instant", false, "Le solide est arrêté, donc *E*_{c} = 0. Mais le ressort est étiré au maximum.", "Si *E*_{m} était nulle, le solide pourrait-il repartir ?"],
        ]),
        apres: { tex: [[tx`E_m=\tfrac12 K X_m^{\,2}=\tfrac12 m\,V_{max}^{\,2}`, "E_m = ½·K·X_m² = ½·m·V_max²"]], html: "<p>En O, c’est l’inverse : le ressort n’est pas déformé, tout est en *E*_{c}.</p>" },
      } },
    { cle: "ec-lue", beat: 4, scene: "courbe", set: C("cuvette", { x: -3, em: 1, tit: "Quelque part sur la course", sub: "la parabole donne *E*_{pe}" }), sujet: "lire E_c sur un diagramme d’énergie",
      text: ["Le solide passe à gauche de O. La parabole donne *E*_{pe}, la ligne donne *E*_{m}."],
      pari: {
        label: ix("À cet endroit, *E*_{c} est la hauteur…"),
        reveal: [{ p: { sc: 1 }, d: 700 }, { p: { sp: 1, barres: 1 }, d: 700 }],
        ...VF([
          ["de la parabole à la ligne", true, "Oui : c’est ce qui manque à *E*_{pe} pour atteindre *E*_{m}."],
          ["de l’axe à la parabole", false, "Cette hauteur-là, c’est *E*_{pe}.", "Que lit-on sur la parabole ?"],
          ["de l’axe à la ligne", false, "Cette hauteur-là, c’est la somme des deux.", "Qu’a-t-on appelé *E*_{m} ?"],
        ]),
        apres: { html: "<p>La ligne coupe la parabole en −*X*_{m} et en *X*_{m}. Au-delà, *E*_{c} serait négative : le solide ne peut pas y aller.</p>" },
      } },
    { cle: "mi-chemin", beat: 4, scene: "courbe", set: C("cuvette", { em: 1, bords: 1, tit: "Retour à l’énigme", sub: "le solide va passer à mi-chemin" }), sujet: "le partage de l’énergie à mi-chemin",
      text: ["On compte maintenant l’énergie à mi-chemin, en *x* = *X*_{m}/2."],
      deriv: [
        { tex: tx`E_m=\tfrac12 K X_m^{\,2}`, alt: "E_m = ½·K·X_m²", r: "toute l’énergie" },
        { tex: tx`E_{pe}=\tfrac12 K\left(\dfrac{X_m}{2}\right)^{2}`, alt: "E_pe = ½·K·(X_m/2)²", r: "la part du ressort, à mi-chemin" },
      ],
      pari: {
        label: ix("Donc *E*_{pe} = ?"),
        reveal: [{ p: { x: 2 }, d: 1200 }, { p: { sp: 1, sc: 1, barres: 1 }, d: 700 }],
        ...VF([
          ["¼·*E*_{m}", true, "Oui : (1/2)² = 1/4."],
          ["½·*E*_{m}", false, "Tu as pris la moitié, comme pour la distance. Mais le 2 est au carré.", "Que vaut (1/2)² ?"],
          ["¾·*E*_{m}", false, "C’est la part qui reste pour l’autre énergie.", "On demande la part du ressort. Que vaut (1/2)² ?"],
        ]),
        apres: { tex: [[tx`E_c=\tfrac34 E_m\ \Rightarrow\ v=\sqrt{\tfrac34}\;V_{max}\approx ${tn(fr(RAC34, 2))}\,V_{max}`, `E_c = ¾·E_m, donc v ≈ ${fr(RAC34, 2)}·V_max`]], html: `<p>À mi-chemin, le solide a déjà ${fr(100 * RAC34, 0)} % de sa vitesse maximale : plus de la moitié.</p><p class="say fort">À mi-chemin, le ressort n’a gardé qu’un quart.</p>` },
      } },
    { cle: "vitesse-point", beat: 4, scene: "courbe", set: C("cuvette", { x: VP.x, em: 1, num: 1, tit: "La vitesse en un point", sub: `*m* = ${g(M)} g · *x* = ${fr(VP.x, 1)} cm` }), sujet: "la vitesse en un point, par l’énergie",
      text: [`Le même solide, ${g(M)} g, passe en *x* = ${fr(VP.x, 1)} cm. On cherche sa vitesse.`],
      deriv: [
        { tex: tx`E_m=${fr(EM, 0)}\ \mathrm{mJ}`, alt: `E_m = ${mJ(EM)}`, r: "la ligne" },
        { tex: tx`E_{pe}=\tfrac12 K x^2=${tn(fr(VP.p, 1))}\ \mathrm{mJ}`, alt: `E_pe = ½·K·x² = ${mJ(VP.p, 1)}`, r: "la parabole, en ce point" },
      ],
      pari: {
        label: ix("*v* = ?"),
        reveal: [{ p: { sp: 1, sc: 1 }, d: 800 }],
        ...VF([
          [`${fr(VP.v, 2)} ${uv}`, true, `Oui : *E*_{c} = ${fr(EM, 0)} − ${fr(VP.p, 1)} = ${mJ(VP.c, 1)}, puis *v* = √(2·*E*_{c}/*m*).`],
          [`${fr(VP.fP, 2)} ${uv}`, false, "Tu as mis *E*_{pe} à la place de *E*_{c}.", "Quelle énergie dépend de la vitesse ? Combien en reste-t-il ?"],
          [`${fr(VP.fM, 2)} ${uv}`, false, "C’est la vitesse en O, quand toute l’énergie est cinétique.", "En ce point, le ressort garde-t-il une part de l’énergie ?"],
        ]),
        apres: { tex: [[tx`E_c=E_m-E_{pe}\ ;\ v=\sqrt{\dfrac{2E_c}{m}}`, "E_c = E_m − E_pe ; v = √(2·E_c/m)"]], html: "<p>Deux gestes, et cette question revient souvent au bac. Énergie en joules, masse en kilogrammes.</p>" },
      } },
    { cle: "trois-reglages", beat: 4, scene: "courbe", set: C("cuvette", { x: 2, em: 1, sp: 1, sc: 1, barres: 1, num: 1, xmax: 8, emax: 80, pase: 20, pasx: 4, tit: "Trois réglages", sub: "à toi de jouer" }), ctl: "reglages",
      need: () => !!S.erCib, needLabel: `Obtiens Eₘ = ${mJ(CIB.E).replace(" ", "\u00a0")}`, sujet: "ce qui fixe l’énergie mécanique : K et Xₘ",
      text: [`Obtiens *E*_{m} = ${mJ(CIB.E)} avec *K* = ${fr(CIB.K, 0)} ${uk}.`, "Déplace ensuite le solide, et regarde les barres."] },

    /* ===== 5. Lire un diagramme ===== */
    { cle: "droite-x2", beat: 5, scene: "courbe", set: C("droite", { tit: "Un autre ressort", sub: "*E*_{pe} en fonction de *x*²" }), sujet: "trouver K sur la droite E_pe en fonction de x²",
      text: ["Lis l’axe horizontal : c’est *x*², pas *x*. La courbe est donc une droite."],
      deriv: [
        { tex: tx`E_{pe}=\tfrac12 K\times x^2`, alt: "E_pe = ½·K × x²", r: "une droite qui passe par l’origine" },
        { tex: tx`\text{pente}=\dfrac{${tn(fr(DX.E / 1000, 3))}}{${tn(fr(DX.x2 / 10000, 4))}}=${fr(DX_P, 0)}\ \mathrm{J\cdot m^{-2}}`, alt: `pente = ${fr(DX.E / 1000, 3)}/${fr(DX.x2 / 10000, 4)} = ${fr(DX_P, 0)} J·m⁻²`, r: `le point marqué : ${fr(DX.x2, 0)} cm² et ${mJ(DX.E)}` },
      ],
      pari: {
        label: ix("*K* = ?"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [`${fr(DX_K, 0)} ${uk}`, true, "Oui : la pente vaut ½·*K*, donc *K* est le double."],
          [`${fr(DX_P, 0)} ${uk}`, false, "C’est la pente. Elle vaut ½·*K*.", "Dans la première ligne, qu’est-ce qui multiplie *x*² ?"],
          [`${fr(DX_P / 2, 0)} ${uk}`, false, "Tu as pris la moitié de la pente. C’est la pente qui est la moitié de *K*.", "Si ½·*K* vaut 20, *K* est-elle plus grande ou plus petite que 20 ?"],
        ]),
      } },
    { cle: "qui-est-qui", beat: 5, scene: "courbe", set: C("energies", { c2: 1, noms: 1, tit: "Deux énergies, deux courbes", sub: "le solide est lâché à *t* = 0" }), sujet: "reconnaître E_c et E_pe au cours du temps",
      text: ["Une des deux courbes est *E*_{c}, l’autre est *E*_{pe}. L’énoncé ne dit pas laquelle.", "À *t* = 0, on lâche le solide sans vitesse."],
      pari: {
        label: ix("À *t* = 0, *E*_{c} vaut…"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [mJ(0), true, "Oui : pas de vitesse, pas d’énergie cinétique."],
          [mJ(EM / 2), false, "C’est la valeur où les deux courbes se croisent, un peu plus tard.", "Au moment du lâcher, le solide bouge-t-il ?"],
          [mJ(EM), false, "C’est l’énergie mécanique. À *t* = 0, elle est tout entière dans le ressort.", "Au moment du lâcher, le solide bouge-t-il ?"],
        ]),
        apres: { html: "<p>*E*_{c} est donc la courbe II, qui part de zéro. Regarde toujours le départ : il dit quelle courbe est laquelle.</p>" },
      } },
    { cle: "deux-fois", beat: 5, scene: "courbe", set: C("energies", { tit: "*E*_{pe} au cours du temps", sub: "le même solide, lâché à *t* = 0" }), sujet: "la période du mouvement, lue sur une courbe d’énergie",
      text: ["*E*_{pe} est au plus haut à *t* = 0. Lis la date des crêtes suivantes.", "On cherche la durée d’un aller-retour complet du solide."],
      pari: {
        label: ix("La période *T*_{0} du mouvement est…"),
        reveal: [{ p: { bas: 1 }, d: 900 }],
        ...VF([
          [`${fr(T0, 2)} s`, true, "Oui : une crête à droite, une crête à gauche, et la suivante ferme l’aller-retour."],
          [`${fr(T0 / 2, 2)} s`, false, "C’est la durée entre deux crêtes d’énergie. À la première, le solide est de l’autre côté de O.", "En −*X*_{m}, que vaut *E*_{pe} ?"],
          [`${fr(2 * T0, 2)} s`, false, "Tu as doublé dans le mauvais sens. L’énergie va plus vite que le mouvement.", "Combien de fois le ressort est-il déformé au maximum pendant un aller-retour ?"],
        ]),
        apres: { html: "<p>*x*² est le même en *X*_{m} et en −*X*_{m}. L’énergie fait donc deux crêtes pendant une oscillation.</p>" },
      } },
    { cle: "rappel", beat: 5, scene: "mobile", set: R({ axe: 1, X: 2, tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "calculer le travail de la force du ressort",
      text: ["De mémoire, sans relire la leçon.", `Un ressort de raideur ${fr(RAP.K, 0)} ${uk}. Le solide va de *x*_{1} = ${fr(RAP.a, 1)} cm à *x*_{2} = ${fr(RAP.b, 1)} cm.`],
      verifie: {
        label: ix("*W*(*F⃗*) = ?"),
        ...VF([
          [mJ(RAP_W), true, `Oui : 0,5 × ${fr(RAP.K, 0)} × (${fr(RAP.a / 100, 2)}² − ${fr(RAP.b / 100, 2)}²) = ${fr(RAP_W / 1000, 3)} J.`],
          [mJ(-RAP_W), false, "La valeur est bonne, pas le signe. Le solide s’éloigne de O : le ressort le retient.", "Le ressort aide-t-il le solide à s’éloigner ?"],
          [mJ(RAP_F), false, "Tu as élevé au carré la différence. Il faut la différence des carrés.", "Calcule d’abord *x*_{1}², puis *x*_{2}². Ensuite, soustrais."],
        ]),
      } },

    /* ===== 6. L'équation par l'énergie ===== */
    { cle: "ed-energie", beat: 6, scene: "courbe", tag: eqs, set: C("cuvette", { mv: 1, em: 1, barres: 1, tps: dates(0, T0), tit: "La somme ne change pas", sub: "aucun frottement" }), seq: [{ p: { av: 1 }, d: 3800, w: 300 }], sujet: "dériver l’énergie mécanique",
      html: () => passer("frottement-pari"),
      text: ["Un autre chemin vers l’équation du mouvement. *ẋ* est la vitesse, *ẍ* l’accélération.", "*E*_{m} est constante : sa dérivée par rapport au temps est nulle."],
      deriv: [
        { tex: tx`E_m=\tfrac12 m\,\dot x^{2}+\tfrac12 K\,x^2`, alt: "E_m = ½·m·ẋ² + ½·K·x²", r: "les deux énergies" },
        { tex: tx`(u^2)'=2\,u\,u'`, alt: "(u²)′ = 2·u·u′", r: "la dérivée d’un carré" },
      ],
      pari: {
        label: "En dérivant, on trouve :",
        ...VF([
          ["*m*·*ẋ*·*ẍ* + *K*·*x*·*ẋ* = 0", true, "Oui : chaque carré se dérive en gardant sa dérivée derrière lui."],
          ["*m*·*ẍ* + *K*·*x*·*ẋ* = 0", false, "Dans le premier terme, il manque un facteur : *ẋ*² se dérive en 2·*ẋ*·*ẍ*.", "Prends *u* = *ẋ*. Que vaut 2·*u*·*u*′ ?"],
          ["*m*·*ẋ*·*ẍ* + *K*·*x* = 0", false, "Dans le second terme, il manque un facteur : *x* dépend du temps.", "Prends *u* = *x*. Que vaut 2·*u*·*u*′ ?"],
        ]),
      } },
    { cle: "ed-fin", beat: 6, scene: "courbe", tag: eqs, set: C("cuvette", { mv: 1, em: 1, barres: 1, av: 0.3, tps: dates(0, T0), tit: "La somme ne change pas", sub: "aucun frottement" }), sujet: "l’équation différentielle, par l’énergie",
      html: () => passer("frottement-pari"),
      text: ["On met *ẋ* en facteur. Pendant le mouvement, la vitesse n’est pas toujours nulle."],
      deriv: [{ tex: tx`\dot x\,\left(m\,\ddot x+K\,x\right)=0`, alt: "ẋ·(m·ẍ + K·x) = 0", r: "*ẋ* n’est pas toujours nulle : c’est la parenthèse qui l’est" }],
      pari: {
        label: ix("On divise par *m* :"),
        ...VF([
          ["*ẍ* + (*K*/*m*)·*x* = 0", true, "Oui : la même équation qu’avec la deuxième loi de Newton."],
          ["*ẋ* + (*K*/*m*)·*x* = 0", false, "Dans la parenthèse, c’est l’accélération, avec deux points.", "Combien de points vois-tu au-dessus du *x* qui suit *m* ?"],
          ["*ẍ* + (*m*/*K*)·*x* = 0", false, "Tu as retourné la fraction. On divise tout par *m*.", "Que devient *K*·*x* quand on le divise par *m* ?"],
        ]),
        apres: { html: "<p>Deux chemins, une seule équation. Celui de l’énergie ne demande aucune projection. Il faut seulement avoir vérifié que *E*_{m} se conserve.</p>" },
      } },

    /* ===== 7. Le frottement ===== */
    { cle: "frottement-pari", beat: 7, scene: "courbe", set: C("cuvette", { mv: 1, q: FRO.q, em: 1, em0: 1, tps: dates(0, FRO.T), tit: "Cette fois, l’eau freine", sub: `lâché à ${fr(X, 0)} cm de O` }),
      text: ["On fixe sous le solide une petite plaque qui traîne dans l’eau. On le lâche au même endroit.", "La ligne marque *E*_{m} au départ."],
      pari: {
        label: "Après une oscillation, l’énergie mécanique est…",
        reveal: [{ p: { eau: "1", av: 1 }, d: 4600, w: 300 }],
        ...BET([
          ["la même", "Tu penses qu’elle se conserve toujours. C’est vrai sans frottement seulement."],
          ["plus petite", "Le frottement en prend à chaque trajet.", 1],
          ["plus grande", "Tu penses que le frottement ajoute de l’énergie. Il freine : il en enlève."],
        ]),
        apres: { html: "<p>La ligne descend, et le solide va moins loin. L’énergie perdue est passée en chaleur : elle ne revient pas.</p>" },
      } },
    { cle: "bilan-f", beat: 7, scene: "courbe", set: C("cuvette", { mv: 1, q: FRO.q, em: 1, em0: 1, eau: "1", av: 1, tps: dates(0, FRO.T), tit: "Une oscillation plus tard", sub: "la ligne est descendue" }), sujet: "le travail du frottement",
      text: ["Deux forces travaillent maintenant : celle du ressort *F⃗*, et le frottement *f⃗* de l’eau."],
      deriv: [
        { tex: tx`\Delta E_c=W(\vec F)+W(\vec f)`, alt: "ΔE_c = W(F⃗) + W(f⃗)", r: "le théorème de l’énergie cinétique" },
        { tex: tx`W(\vec F)=-\Delta E_{pe}`, alt: "W(F⃗) = −ΔE_pe", r: "toujours vrai pour le ressort" },
      ],
      pari: {
        label: ix("Donc *W*(*f⃗*) = ?"),
        ...VF([
          ["Δ*E*_{m}", true, "Oui : *W*(*f⃗*) = Δ*E*_{c} + Δ*E*_{pe}, et cette somme est Δ*E*_{m}."],
          ["Δ*E*_{c}", false, "Tu as oublié le travail du ressort dans la première ligne.", "Remplace *W*(*F⃗*) dans la première ligne, puis isole *W*(*f⃗*)."],
          ["Δ*E*_{pe}", false, "Celle-là vient du ressort. Il reste aussi Δ*E*_{c}.", "Remplace *W*(*F⃗*) dans la première ligne, puis isole *W*(*f⃗*)."],
        ]),
        apres: { html: "<p>Le frottement s’oppose au mouvement : son travail est négatif, et *E*_{m} diminue.</p>" },
      } },
    { cle: "delta-em", beat: 7, scene: "courbe", set: C("amorti", { tit: "Le solide freiné par l’eau", sub: sv(`*K* = ${fr(K, 0)} ${uk}`) }), sujet: "la variation de l’énergie mécanique entre deux crêtes",
      text: [`Une oscillation après le départ, l’écart maximal est passé de ${fr(X, 1)} cm à ${fr(X2, 1)} cm.`, "Sur une crête, le solide est arrêté : *E*_{m} = *E*_{pe}."],
      pari: {
        label: ix("Entre ces deux crêtes, Δ*E*_{m} = ?"),
        ...VF([
          [mJ(DEM), true, `Oui : le ressort garde ${mJ(EM)} sur la première crête, ${mJ(EM + DEM)} sur la seconde. L’arrivée moins le départ : ${fr(EM + DEM, 0)} − ${fr(EM, 0)}.`],
          [mJ(-EM / 2), false, "Tu as divisé l’énergie par deux, comme l’écart. L’écart est au carré.", "Calcule *E*_{pe} pour chacune des deux crêtes."],
          [mJ(-DEM), false, "La valeur est bonne, pas le signe. Une variation est l’arrivée moins le départ.", "L’énergie a-t-elle augmenté ou diminué ?"],
        ]),
        apres: { html: `<p>L’écart est divisé par 2, l’énergie par 4. Le frottement a pris ${mJ(-DEM)}.</p>` },
      } },

    /* ===== 8. Au bac ===== */
    { cle: "svt25-a", beat: 8, scene: "courbe", tag: svt, set: C("svt25", { tit: "SVT 2025 N, figure 4", sub: "*m* = 200 g" }), sujet: "lire l’énergie potentielle maximale sur un diagramme",
      text: ["« La courbe de la figure 4 donne le diagramme de l'énergie potentielle élastique *E*_{pe} de l'oscillateur (solide – ressort). »", `Question 3.1 (${pts(S25.bareme[0])} pt) : « Déterminer graphiquement la valeur maximale *E*_{pe,max} de l'énergie potentielle élastique. »`],
      pari: {
        label: "Où la lis-tu ?",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["au bord, à l’écart maximal", true, "Oui : là, le ressort est le plus déformé."],
          ["au centre, au point O", false, "Au centre, le ressort n’est pas déformé : *E*_{pe} y est nulle.", "Où la courbe est-elle la plus haute ?"],
          ["en face du nombre 10", false, "Ce nombre donne l’échelle : une division vaut 10 mJ. La courbe monte plus haut.", "Où la courbe s’arrête-t-elle ?"],
        ]),
        apres: { tex: [[tx`E_{pe,max}=4\times 10=${fr(S25.E, 0)}\ \mathrm{mJ}`, `E_pe,max = 4 × 10 = ${mJ(S25.E)}`]], html: "<p>Sur ta copie, dans l’ordre : 1. l’échelle, 10 mJ par division ; 2. la hauteur du bord, 4 divisions ; 3. le produit, avec son unité.</p>" },
      } },
    { cle: "svt25-b", beat: 8, scene: "courbe", tag: svt, set: C("svt25", { rv: 1, tit: "SVT 2025 N, figure 4", sub: "*m* = 200 g" }), sujet: "trouver K à partir de l’énergie potentielle maximale",
      text: [`Question 3.2 (${pts(S25.bareme[1])} pt) : « Déduire la valeur de la raideur K du ressort. »`],
      deriv: [{ tex: tx`E_{pe,max}=\tfrac12 K X_m^{\,2}\ \Rightarrow\ K=\dfrac{2\,E_{pe,max}}{X_m^{\,2}}`, alt: "E_pe,max = ½·K·X_m², donc K = 2·E_pe,max/X_m²", r: "à toi de lire *X*_{m} et de calculer" }],
      pari: {
        label: "K = ?",
        ...VF([
          [`${fr(S25.K, 0)} ${uk}`, true, `Oui : 2 × ${fr(S25.E / 1000, 3)}/${fr(S25.Xm / 100, 2)}².`],
          [`${fr(S25.fDemi, 0)} ${uk}`, false, "Tu as oublié le facteur 2.", "Pour isoler K, que fait-on du ½ ?"],
          [`${fr(S25.fLarg, 1)} ${uk}`, false, "Tu as pris toute la largeur de la courbe, 0,08 m. *X*_{m} se compte depuis O.", "D’où part l’amplitude : du bord gauche, ou de O ?"],
        ]),
      } },
    { cle: "svt25-c", beat: 8, scene: "courbe", tag: svt, set: C("svt25", { rv: 1, tit: "SVT 2025 N, figure 4", sub: "*m* = 200 g" }), sujet: "l’énergie cinétique en un point, lue sur un diagramme",
      text: [`Question 3.3 (${pts(S25.bareme[2])} pt) : « Déterminer la valeur de l'énergie cinétique du solide lorsque G passe par la position d'élongation *x*_{G} = 0,02m. »`],
      pari: {
        label: ix("*E*_{c} = ?"),
        reveal: [{ p: { rv: 0, rw: 1 }, d: 800 }],
        ...VF([
          [mJ(S25.c), true, `Oui : *E*_{c} = *E*_{m} − *E*_{pe} = ${fr(S25.E, 0)} − ${fr(S25.p, 0)}.`],
          [mJ(S25.E / 2), false, "Tu as partagé en deux parts égales. À mi-chemin, le ressort garde un quart.", "Que lis-tu sur la courbe en 0,02 m ?"],
          [mJ(S25.p), false, "Tu as lu la courbe : c’est *E*_{pe}. On demande l’autre énergie.", "Quelle est la somme des deux ?"],
        ]),
        apres: { html: "<p>Écris d’abord la phrase qui vaut des points : « Il n’y a pas de frottement, donc *E*_{m} se conserve et vaut *E*_{pe,max}. »</p>" },
      } },
    { cle: "pc17-ec", beat: 8, scene: "courbe", tag: pcs, set: C("pc17", { tit: "PC 2017 R, figure 2", sub: "K = 20 N.m^{−1} · pas de frottement" }), sujet: "l’énergie cinétique à un instant, à partir de x(t)",
      text: [`Question 3 (${pts(P17.bareme[0])} pt) : « Trouver la valeur de l'énergie cinétique *E*_{C1} de l'oscillateur mécanique à l'instant *t*_{1} = 0,3s. »`, "La figure donne la position. Trouve d’abord où est le solide."],
      pari: {
        label: ix("*E*_{C1} = ?"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [mJ(P17.E), true, `Oui : à ${fr(P17.t, 1)} s, *x* = 0. Tout est en énergie cinétique : ½·K·*X*_{m}² = 0,5 × ${fr(P17.K, 0)} × ${fr(P17.Xm / 100, 2)}².`],
          [mJ(0), false, "*x* est nulle à cet instant : c’est *E*_{pe} qui est nulle.", "Le solide passe en O. Y est-il lent ou rapide ?"],
          [mJ(P17.f34), false, `Tu as pris les trois quarts de l’énergie, car ${fr(P17.t, 1)} s fait trois quarts de période. L’énergie ne suit pas le temps ainsi.`, "Lis la position du solide à cet instant."],
        ]),
        apres: { html: `<p>L’énergie mécanique vaut ${mJ(P17.E)} pendant tout le mouvement : *E*_{m} = ½·K·*X*_{m}².</p>` },
      } },
    { cle: "pc17-w", beat: 8, scene: "courbe", tag: pcs, set: C("pc17", { tit: "PC 2017 R, figure 2", sub: "K = 20 N.m^{−1} · *X*_{m} = 6 cm" }), sujet: "le travail de la force de rappel entre deux positions",
      text: [`Question 4 (${pts(P17.bareme[1])} pt) : « Calculer le travail <span class="er-nc">*W*_{AB}(*F⃗*)</span> de la force de rappel lorsque le centre d'inertie G se déplace de la position A d'abscisse *x*_{A} = 0 à la position B d'abscisse *x*_{B} = *X*_{m}/2. »`],
      pari: {
        label: ix("*W*_{AB}(*F⃗*) = ?"),
        ...VF([
          [mJ(P17.W, 1), true, `Oui : ½·K·(0 − *x*_{B}²) = −0,5 × ${fr(P17.K, 0)} × ${fr(P17.xB / 100, 2)}².`],
          [mJ(-P17.W, 1), false, "La valeur est bonne, pas le signe. De A à B, le solide s’éloigne de O.", "Le ressort gagne-t-il ou perd-il de l’énergie ?"],
          [mJ(P17.fR, 1), false, "Tu as pris la force au point B pour tout le trajet. Elle part de zéro.", "Quelle est l’aire : un rectangle ou un triangle ?"],
        ]),
      } },
    { cle: "pc15-a", beat: 8, scene: "courbe", tag: pcs, set: C("pc15", { tit: "PC 2015 N, figure 3", sub: "k = 20 N.m^{−1} · frottements fluides" }), sujet: "le régime d’oscillation lu sur x(t)",
      text: [`Question 1 (${pts(P15.bareme[0])} pt) : « Quel régime des oscillations mis en évidence par la courbe de la figue 3 ? »`],
      pari: {
        label: "Le régime est…",
        ...VF([
          ["pseudo-périodique", true, "Oui : le solide oscille, et les crêtes baissent."],
          ["périodique", false, "Les crêtes baissent : le mouvement ne se répète pas à l’identique.", "Toutes les crêtes ont-elles la même hauteur ?"],
          ["apériodique", false, "Apériodique veut dire : sans oscillation. Ici, la courbe coupe l’axe plusieurs fois.", "Combien de crêtes vois-tu ?"],
        ]),
        apres: { html: "<p>Des crêtes qui baissent : il y a un frottement. *E*_{m} ne se conserve donc pas.</p>" },
      } },
    { cle: "pc15-b", beat: 8, scene: "courbe", tag: pcs, set: C("pc15", { rv: 1, tit: "PC 2015 N, figure 3", sub: "k = 20 N.m^{−1} · frottements fluides" }), sujet: "le travail de la force de rappel, par la variation de E_pe",
      text: [`Question 2 (${pts(P15.bareme[1])} pt) : « En calculant la variation de l'énergie potentielle d'élasticité de l'oscillateur entre les instants *t*_{0} = 0 et *t*_{1} = 1,2 s, trouver le travail <span class="er-nc">*W*(*F⃗*)</span> de la force de rappel appliquée par le ressort entre ces deux instants. »`],
      deriv: [{ tex: tx`\Delta E_{pe}=\tfrac12 k\,(x_1^{\,2}-x_0^{\,2})`, alt: "ΔE_pe = ½·k·(x₁² − x₀²)", r: "à toi : la valeur, puis le travail" }],
      pari: {
        label: ix("*W*(*F⃗*) = ?"),
        ...VF([
          [mJ(-P15.d, 2), true, `Oui : Δ*E*_{pe} = 0,5 × ${fr(P15.K, 0)} × (${fr(P15.b / 100, 3)}² − ${fr(P15.a / 100, 3)}²), et *W*(*F⃗*) en est l’opposé.`],
          [mJ(P15.d, 2), false, "C’est Δ*E*_{pe}. Le travail du ressort est son opposé.", "Quelle relation lie *W*(*F⃗*) et Δ*E*_{pe} ?"],
          [mJ(P15.f, 2), false, "Tu as élevé au carré la différence des deux écarts.", "Calcule chaque carré avant de soustraire."],
        ]),
        apres: { html: "<p>Le ressort est moins étiré à la fin : il a rendu cette énergie.</p>" },
      } },
    { cle: "pc15-c", beat: 8, scene: "courbe", tag: pcs, set: C("pc15", { rv: 1, tit: "PC 2015 N, figure 3", sub: "k = 20 N.m^{−1} · frottements fluides" }), sujet: "la variation de l’énergie mécanique avec frottement",
      text: [`Question 3 (${pts(P15.bareme[2])} pt) : « Déterminer la variation de l'énergie mécanique Δ*E*_{m} du système entre les instants *t*_{0} et *t*_{1}. Donner une explication du résultat obtenu. »`],
      pari: {
        label: ix("Δ*E*_{m} = ?"),
        ...VF([
          [mJ(P15.d, 2), true, "Oui : *v* = 0 sur les deux crêtes, donc Δ*E*_{c} = 0 et Δ*E*_{m} = Δ*E*_{pe}."],
          [mJ(0, 2), false, "Ce serait vrai sans frottement. Ici, les crêtes baissent.", "L’écart maximal est-il resté le même ?"],
          [mJ(-P15.d, 2), false, "Le frottement enlève de l’énergie, il n’en donne pas.", "L’énergie du ressort a-t-elle augmenté ?"],
        ]),
        apres: { html: "<p>L’explication vaut des points. Écris-la d’abord sur ta feuille.</p><details class=\"detail\"><summary>Comparer ma phrase</summary><p>L’énergie mécanique diminue, car les frottements en dissipent une partie sous forme de chaleur.</p></details>" },
      } },
    { cle: "sm23-a", beat: 8, scene: "courbe", tag: sms, set: C("cube", { tit: "SM 2023 N, partie 2", sub: "un cube d’arête *a*, posé sur le plan (P)" }), sujet: "l’énergie potentielle totale quand la référence est ailleurs",
      html: () => passer("bac-redige"),
      text: ["Le solide est un cube homogène. L’énergie de pesanteur vaut *m*·*g*·*z*, avec *z* la hauteur de G. Elle est comptée depuis le plan (P).", `Question 1 (${pts(S23.bareme[0])} pt) : « Etablir l'expression de l'énergie potentielle *E*_{P}(*t*) du système en fonction de K , m , g , a et *x*(*t*) . »`],
      pari: {
        label: ix("En plus de ½·K·*x*², *E*_{P} contient…"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          ["½·m·g·a", true, "Oui : G est à la hauteur *a*/2 au-dessus de (P)."],
          ["m·g·a", false, "Tu as pris le haut du cube. L’altitude qui compte est celle de G.", "À quelle hauteur est le centre d’un cube ?"],
          ["m·g·*x*", false, "*x* est une position sur le plan horizontal, pas une hauteur.", "Quand le cube glisse, monte-t-il ?"],
        ]),
        apres: { tex: [[tx`E_P(t)=\tfrac12 K\,x^2(t)+\dfrac{m\,g\,a}{2}`, "E_P(t) = ½·K·x²(t) + m·g·a/2"]], html: "<p>Une constante soulève toute la cuvette. Elle ne change rien au mouvement.</p>" },
      } },
    { cle: "sm23-b", beat: 8, scene: "courbe", tag: sms, set: C("sm23", { tit: "SM 2023 N, figure 2", sub: "a = 2 cm · g = 10 m.s^{−2}" }), sujet: "lire la constante m·g·a/2 sur une courbe d’énergie",
      html: () => passer("bac-redige"),
      text: ["La figure donne *E*_{P} au cours du temps : c’est ½·K·*x*² + m·g·a/2.", `Question 3 (${pts(S23.bareme[2])} pt) : « Déterminer la valeur de m , de K et celle de φ . »`],
      pari: {
        label: "m = ?",
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [`${g(S23.m)} g`, true, `Oui : au plus bas, *x* = 0 et *E*_{P} = m·g·a/2 = ${mJ(S23.bas)}.`],
          [`${g(S23.fA)} g`, false, "Tu as écrit m·g·a au lieu de m·g·a/2.", "À quelle hauteur est G ?"],
          [`${g(S23.fH)} g`, false, "Tu as lu le haut de la courbe. Là, le ressort est déformé : il compte aussi.", "Quand *x* = 0, où est-on sur la courbe ?"],
        ]),
        apres: { html: `<p>Deux crêtes d’énergie sont séparées de ${fr(S23.T / 2, 2)} s, la moitié d’une oscillation : *T*_{0} = ${fr(S23.T, 1)} s. On en tire K = 4π²·m/*T*_{0}² ≈ ${fr(S23.K, 1)} ${uk}.</p><p>À *t* = 0, le ressort a la moitié de son maximum : cos²φ = ½. L’énoncé dit *x* > 0, et *E*_{P} baisse : le solide va vers O. Donc φ = +π/4.</p>` },
      } },
    { cle: "sm23-v", beat: 8, scene: "courbe", tag: sms, set: C("sm23", { tit: "SM 2023 N, figure 2", sub: `m = ${g(S23.m)} g` }), sujet: "la vitesse à un instant, lue sur une courbe d’énergie",
      html: () => passer("bac-redige"),
      text: [`Question 4 (${pts(S23.bareme[3])} pt) : « En utilisant la courbe de la figure 2, calculer la norme *v* du vecteur vitesse de G à l'instant *t*=0,25s . »`],
      deriv: [
        { tex: tx`E_m=${fr(S23.haut, 0)}\ \mathrm{mJ}`, alt: `E_m = ${mJ(S23.haut)}`, r: "au maximum de *E*_{P}, le solide est arrêté" },
        { tex: tx`E_P(0{,}25)=${fr(S23.E, 0)}\ \mathrm{mJ}`, alt: `E_P(0,25 s) = ${mJ(S23.E)}`, r: "lu sur la courbe" },
      ],
      pari: {
        label: ix("*v* = ?"),
        reveal: [{ p: { rw: 1 }, d: 700 }],
        ...VF([
          [`${fr(S23.v, 2)} ${uv}`, true, `Oui : *E*_{c} = ${fr(S23.haut, 0)} − ${fr(S23.E, 0)} = ${mJ(S23.c)}, puis *v* = √(2·*E*_{c}/m).`],
          [`${fr(S23.fM, 2)} ${uv}`, false, "Tu as donné toute l’énergie à la vitesse. Une partie reste en énergie potentielle.", "Que faut-il retirer de *E*_{m} ?"],
          [`${fr(S23.fP, 2)} ${uv}`, false, "Tu as mis *E*_{P} à la place de *E*_{c}.", "Quelle énergie dépend de la vitesse ? Combien en reste-t-il ?"],
        ]),
      } },
    { cle: "bac-redige", beat: 8, scene: "mobile", tag: pcs, set: R({ X: P11.Xm, T: P11.T, tps: dates(0, P11.T * 0.75), tit: "PC 2011 R, 2ᵉ situation", sub: sv(`*m*_{2} = ${g(P11.m)} g · *K* = ${fr(P11.K, 0)} ${uk}`) }), sujet: "rédiger la question 2-3 b (sujet 2011)",
      text: [`Sans aide. On écarte le solide (S₂) de *X*_{m} = ${fr(P11.Xm, 1)} cm et on le lâche sans vitesse initiale. Aucun frottement. *K* vient de la question 2-2. L’énergie de pesanteur est nulle dans le plan de G₂, celle du ressort quand il n’est pas déformé.`, `Question 2-3 b (${pts(P11.bareme)} pt) : « Trouver l’expression de l’énergie mécanique *E*_{m} du système {solide (S₂) – ressort} en fonction de *X*_{m} et *K*, et déduire la valeur de la vitesse *V*_{G2} au passage de G₂ à la position d’équilibre dans le sens positif. »`],
      etats: [{ p: { av: 1, v: 1 } }],   // ce que « comparer » révèle, pour le cadrage
      redige: {
        sur: P11.bareme, p: { av: 1, v: 1 }, consigne: "Prends une feuille. Écris l’expression de *E*_{m}, puis la vitesse, avec son unité. Ensuite, on compare.",
        indices: ["*E*_{m} garde la même valeur partout. Choisis la position où tu connais déjà la vitesse.", "Écris *E*_{m} une seconde fois, en O. Que vaut l’énergie du ressort à cet endroit ?"],
        lignes: [
          { t: "J’ai écrit que *E*_{m} = *E*_{c} + *E*_{pe} est constante, car il n’y a pas de frottement.", p: 0.25 },
          { t: "J’ai écrit qu’en *X*_{m} la vitesse est nulle, donc <span class=\"nw\">*E*_{m} = ½·*K*·*X*_{m}²</span>.", p: 0.25 },
          { t: "J’ai écrit qu’en O, *E*_{pe} = 0, donc <span class=\"nw\">½·*m*₂·*V*_{G2}² = ½·*K*·*X*_{m}²</span>.", p: 0.25 },
          { t: `J’ai la valeur : <span class="nw">*V*_{G2} = *X*_{m}·√(*K*/*m*₂)</span> <span class="nw">≈ ${fr(P11.v, 2)} ${uv}</span>, positive.`, p: 0.25 },
        ],
        note: `Le sujet compte ${pts(P11.bareme)} point pour cette question. Le partage ligne par ligne est le nôtre.`,
      } },

    /* ===== 9. Retour et bilan ===== */
    { cle: "retour", beat: 9, scene: "courbe", set: C("cuvette", { em: 1, bords: 1, tit: "Une dernière question", sub: "aucun frottement" }), sujet: "où les deux énergies sont égales",
      text: ["Le solide va de *X*_{m} vers O. On cherche la position où les deux énergies sont égales."],
      pari: {
        label: ix("*E*_{c} et *E*_{pe} sont égales à…"),
        reveal: [{ p: { x: X * RAC12 }, d: 1400 }, { p: { sp: 1, sc: 1, barres: 1 }, d: 700 }],
        ...VF([
          [`${fr(100 * RAC12, 0)} % de *X*_{m}`, true, "Oui : *E*_{pe} = ½·*E*_{m} donne *x*² = ½·*X*_{m}²."],
          [`50 % de *X*_{m}`, false, "À mi-chemin, le ressort garde un quart, pas la moitié.", "Quel nombre, mis au carré, donne ½ ?"],
          [`${fr(100 * RAC34, 0)} % de *X*_{m}`, false, "Ce nombre était la vitesse à mi-chemin. Ici, on cherche une position.", "Quel nombre, mis au carré, donne ½ ?"],
        ]),
        apres: { html: "<p>Le partage change sans arrêt, la somme jamais. C’est ce qui te donne une vitesse sans jamais suivre le temps.</p><p class=\"say fort\">Sans frottement, ce que le ressort perd, le solide le gagne.</p>" },
      } },
    { cle: "fin", beat: 9, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* la scène `mobile` saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene === "mobile" && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|N·m⁻¹|J·m⁻²|cm|mm|mJ|kg|g|m|s|N|J|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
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
    if (st.redige) { const R = st.redige; R.consigne = pct(ix(R.consigne)); R.note = pct(ix(R.note)); R.indices = R.indices.map((x) => pct(ix(x))); R.lignes.forEach((l) => { l.t = pct(ix(l.t)); }); }
    pctOpts(st.pari); pctOpts(st.verifie);
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    epe: { t: "énergie potentielle élastique", d: "L’énergie rangée dans un ressort déformé, étiré ou comprimé. Elle se note *E*_{pe} et vaut ½·*K*·*x*², en joules. Potentielle : prête à servir." },
    em: { t: "énergie mécanique", d: "La somme de l’énergie cinétique et de l’énergie potentielle. Elle se note *E*_{m}. Sans frottement, elle garde la même valeur." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["travail", "le travail du ressort entre deux positions"], ["mi-chemin", "le partage de l’énergie à mi-chemin"], ["vitesse-point", "une vitesse par l’énergie"], ["svt25-b", "exploiter un diagramme"], ["pc15-c", "l’énergie perdue par frottement"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["mi-chemin-pari", "tu avais prévu plus de la moitié de la vitesse à mi-chemin", "la vitesse à mi-chemin t’avait surpris"], ["aire-pari", "tu avais vu que le travail est la moitié du rectangle", "le travail, moitié du rectangle, t’avait surpris"], ["double-ecart", "tu savais que l’énergie suit le carré de l’écart", "l’énergie multipliée par quatre t’avait surpris"], ["frottement-pari", "tu avais prévu que le frottement prend de l’énergie", "l’énergie perdue par frottement t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/energie-ressort/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Calculer *E*_{pe} : exercice 1.</li><li>Le travail du ressort et son signe : exercice 2.</li><li>Une vitesse par l’énergie : exercice 3.</li><li>Lire un diagramme en *x* : exercice 4.</li><li>Exploiter des mesures en *x*² : exercice 5.</li><li>Lire des énergies au cours du temps : exercice 6.</li><li>L’énergie perdue par frottement : exercice 7.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : K, X_m et la position ---------- */
  S.erCib = false; S.erPos = false;                                    // cible atteinte ; solide déplacé après la cible
  const CTL = {
    reglages: {
      html: () => `<div class="ctl"><p class="er-res" id="er-res" aria-live="polite"></p>
<p class="small" id="er-etat" aria-live="polite"></p>
<div class="nw-cur">
<label><span><i>K</i></span><input id="er-k" type="range" min="0" max="${REG.K.length - 1}" step="1" value="${REG.K.indexOf(CIB.K)}" aria-label="Raideur, en newtons par mètre"><output id="er-ko" for="er-k"></output></label>
<label><span><i>X</i><sub>m</sub></span><input id="er-x" type="range" min="0" max="${REG.X.length - 1}" step="1" value="1" aria-label="Amplitude, en centimètres"><output id="er-xo" for="er-x"></output></label>
<label><span><i>x</i></span><input id="er-p" type="range" min="0" max="${REG.f.length - 1}" step="1" value="15" aria-label="Position du solide, en centimètres"><output id="er-po" for="er-p"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn" id="er-plus">Écarte de 1 cm de plus</button></div>
<p class="say fort" id="er-fort" hidden>Sans frottement, la position change le partage, jamais la somme.</p></div>`,
      init() {
        const sc = scenes.courbe, ik = $("#er-k"), xi = $("#er-x"), ip = $("#er-p"), et = $("#er-etat"), fort = $("#er-fort");
        if (!ik || !xi || !ip) return;
        const d1 = (e) => Number(e.toFixed(1));                       // au dixième : la somme affichée tombe juste
        const maj = () => {
          const k = REG.K[Number(ik.value)], A = REG.X[Number(xi.value)], x = A * REG.f[Number(ip.value)], em = epe(k, A), ep = epe(k, x);
          $("#er-ko").textContent = `${fr(k, 0)} ${uk}`; $("#er-xo").textContent = `${fr(A, 0)} cm`; $("#er-po").textContent = `${fr(x, 1)} cm`;
          $("#er-res").innerHTML = [["m", d1(em)], ["pe", d1(ep)], ["c", d1(em) - d1(ep)]].map(([n, e]) => `<span class="er-nc"><i>E</i><sub>${n}</sub> = ${mJ(e, 1)}</span>`).join(" · ");
          Object.assign(sc.p, { K: k, X: A, x }); sc.render();
          const ok = reussi(k, A); if (ok) S.erCib = true;
          et.textContent = ok ? (S.erPos ? "" : "C’est réglé. Déplace maintenant le solide : que fait la somme ?") : k !== CIB.K ? `Remets K à ${fr(CIB.K, 0)} ${uk} : on ne joue que sur l’amplitude.` : em < CIB.E ? "Pas assez d’énergie." : "Trop d’énergie.";
          fort.hidden = !S.erPos; $("#er-plus").disabled = Number(xi.value) >= REG.X.length - 1; ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        for (const i of [ik, xi]) i.addEventListener("input", geste);
        ip.addEventListener("input", () => { if (S.erCib) S.erPos = true; geste(); });
        $("#er-plus").addEventListener("click", () => { xi.value = String(Math.min(REG.X.length - 1, Number(xi.value) + 1)); geste(); });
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
    reset() { S.erCib = false; S.erPos = false; },
    plain: (s) => s.replace(/⃗/g, "").replace(/ẍ/g, "x seconde").replace(/ẋ/g, "x point").replace(/→/g, " vers ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/N·m⁻¹/g, " newtons par mètre "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
