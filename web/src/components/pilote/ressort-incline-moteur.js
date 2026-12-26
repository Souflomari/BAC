/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le ressort vertical ou incliné », V3 (plan : docs/refonte/specs/ressort-incline.md).
 *
 * Sept parties, 31 étapes et le bilan : l'énigme (trois montages, un rythme ?), ce qu'il faut savoir, le ressort vertical, la
 * pente et le ressort placé en bas, les deux énergies potentielles, quatre sujets SM (2024 N, 2017 R, 2025 N, 2018 N), le bilan.
 *
 * Suite de « oscillateur-elastique » et « energie-ressort » : même ressort, mêmes notations. Les scènes vivent dans
 * ressort-incline-scenes-{a,b}.js, les données sourcées et les calculs dans ressort-incline-outils.js. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./ressort-incline-autrement";
import {
  fr, outilsMvt, M, K, G, AL, ZM, P, DL, DLP, T0, SAV, REG, tension, somme, MES, MES_K, MES_T, RAP, RAP_OK, RAP_COS, RAP_TOUT,
  LUNE, DL_LUNE, S24, S17, S25, S18,
} from "./ressort-incline-outils";
import { scenesA } from "./ressort-incline-scenes-a";
import { scenesB } from "./ressort-incline-scenes-b";
import { lireNombre, proche } from "./exercices/nombre";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uk = "N·m⁻¹", un = "N";
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const gr = (m) => `${fr(1000 * m, 0)} g`;

  const FIN = [
    ["Au repos : *K*·Δ*ℓ*_{0} = *m*·*g*", "sur une pente : *m*·*g*·sin *α*"],
    ["Allongement = Δ*ℓ*_{0} + *z*", "le signe suit l’axe et la place du ressort"],
    ["Somme des forces = −*K*·*z*", "ce n’est pas la force du ressort seule"],
    ["*T*_{0} = 2π·√(*m*/*K*)", "à plat, sur une pente, à la verticale"],
    ["Ressort en bas de la pente : comprimé", "son allongement est négatif"],
    ["*E*_{p} = ½·*K*·(*z*² + Δ*ℓ*_{0}²)", "la même cuvette, soulevée d’une constante"],
    ["Lis les deux états de référence", "l’énoncé les choisit, et la constante change"],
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
      .replace(/\*?z\u0308\*?/g, () => { vec.push(mathe("\\ddot{z}", "z\u0308")); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/(\*?)([A-Za-z])⃗(\*?)/g, (m, a, l, b) => (a || b ? m : `*${l}⃗*`))
      .replace(/\*([A-Za-z])⃗\*(?:_\{([^}]*)\})?/g, (m, l, sub) => { vec.push(mathe(`\\vec{${l}}${sub ? `_{${subTex(sub)}}` : ""}`, `${l}⃗${sub ? `<sub>${sub}</sub>` : ""}`)); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/0⃗/g, () => { vec.push(mathe("\\vec{0}", "0⃗")); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/\u0001(\d+)\u0002/g, (m, k) => vec[Number(k)]);
  };
  const ix = (s) => (typeof s !== "string" ? s : s
      .replace(/\b(sin|cos) (?=[^\s=])/g, "$1\u00a0").replace(/\b([Qq]uestion) (?=\d)/g, "$1\u00a0")
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const R = (o) => ({ jeu: "pente", tit: "", sub: "", dispo: "un", al: 90, bas: 0, tige: 0, z: 0, osc: 0, Z: ZM, av: 0, tps: "0", dl: DL, axe: 0, vide: 0, eq: 0, ec: 0, P: 0, T: 0, R: 0, Px: 0, S: 0, cache: 0, ang: 0, chrono: 0, d: 0, cote: 0, mg: M * G, k: K, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", pe: 0, pp: 0, so: 0, ref: 0, rep: 0, rv: 0, rw: 0, ...o });
  const FIG4 = { al: AL, bas: 1, dl: S24.dl, ang: 1, mg: S24.m * G, k: S24.K, axe: 1 }, CADRE = [131, 3, 788, 632];
  const PENTE = { al: AL, dl: DLP, ang: 1 }, BAS = { al: AL, bas: 1, dl: -DLP, ang: 1 };
  const sms = "Tombé en SM", loin = "Tombé en SM · pas vu en PC";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Tu es en PC ? Passer ce sujet →</button>`;
  const calcul = (o) => ({ ctl: "calc", need: () => !!(S.calc[o.cle] && S.calc[o.cle].ok), needLabel: "Calcule d’abord", ...o });

  /* ---------- les 7 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Le ressort vertical", court: "Vertical" },
    { name: "Sur une pente", court: "Pente" },
    { name: "Deux énergies potentielles", court: "Énergies" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "trois-pari", beat: 0, scene: "mobile", set: R({ dispo: "trois", tit: "Trois montages", sub: "même solide, même ressort, aucun frottement" }),
      text: ["Le même solide et le même ressort, montés de trois façons : à plat, sur une pente, à la verticale.", `On écarte chaque solide de ${fr(ZM, 0)} cm, puis on lâche. À la verticale, le poids tire le solide vers le bas.`],
      pari: {
        label: "Comparée au montage à plat, l’oscillation verticale est…", tranche: "pourquoi",
        ...BET([
          ["plus rapide", "Pari noté. Ton idée : le poids aide le solide à bouger. Tu le vérifieras plus loin."],
          ["au même rythme", "Pari noté. Ton idée : le poids ne change pas la durée. Tu le vérifieras plus loin.", 1],
          ["plus lente", "Pari noté. Ton idée : le poids gêne le retour. Tu le vérifieras plus loin."],
        ]),
        apres: { html: "<p>Pour trancher, on va compter les forces, d’abord à la verticale.</p>" },
      } },

    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-pente", beat: 1, scene: "mobile", set: R({ ...PENTE, P: 1, tit: "Un solide sur une pente", sub: `*m* = ${gr(M)} · *α* = ${AL}° · *g* = ${G} N·kg^{−1}` }), sujet: "la part du poids le long d’une pente",
      text: ["Avant de répondre, un rappel. Le poids est vertical. On cherche ce qui, dans ce poids, tire le solide le long de la pente.", `Le poids de ce solide vaut ${fr(P, 1)} N. La pente fait ${AL}° avec l’horizontale.`],
      verifie: {
        label: "Le long de la pente, le poids tire avec…",
        reveal: [{ p: { Px: 1 }, d: 800 }],
        ...VF([
          [`${fr(SAV.ok, 1)} N`, true, `Oui : *m*·*g*·sin *α* = ${fr(P, 1)} × sin ${AL}°.`],
          [`${fr(SAV.cos, 1)} N`, false, "Tu as pris le cosinus. Cette part-là appuie sur la pente, elle ne tire pas.", "Si la pente devenait plate, *α* = 0, cette part devrait s’annuler. Est-ce le cas de la tienne ?"],
          [`${fr(SAV.tout, 1)} N`, false, "C’est le poids entier. Une partie appuie sur la pente.", "Le poids est-il dirigé le long de la pente ?"],
        ]),
        apres: { html: "<p>Autre rappel : un ressort de raideur *K*, allongé de Δ*ℓ*, tire avec une force *K*·Δ*ℓ*. À plat, tu as trouvé *ẍ* + (*K*/*m*)·*x* = 0.</p>" },
      } },

    /* ===== 2. Le ressort vertical ===== */
    { cle: "equilibre", beat: 2, scene: "mobile", set: R({ vide: 1, eq: 1, tit: "Le solide pend, au repos", sub: `*m* = ${gr(M)} · *K* = ${fr(K, 0)} N·m^{−1}` }), sujet: "l’allongement à l’équilibre",
      text: ["On accroche le solide au ressort. Il descend, puis reste au repos. Le ressort est allongé de Δ*ℓ*_{0}.", "Deux forces agissent : le poids, et la force *F⃗* du ressort."],
      pari: {
        label: "Δ*ℓ*_{0} = ?",
        reveal: [{ p: { P: 1, T: 1 }, d: 900 }],
        ...VF([
          ["*m*·*g*/*K*", true, "Oui : au repos, les deux forces se compensent, *K*·Δ*ℓ*_{0} = *m*·*g*."],
          ["*K*/(*m*·*g*)", false, "Tu as retourné la fraction. Avec elle, un ressort plus raide s’allongerait plus.", "Un solide plus lourd allonge-t-il plus ou moins le ressort ?"],
          ["*m*·*g*·*K*", false, "Avec ce produit, un ressort plus raide s’allongerait plus.", "Écris d’abord que les deux forces ont la même valeur. Puis isole Δ*ℓ*_{0}."],
        ]),
        apres: { tex: [[tx`K\,\Delta\ell_0=m\,g`, "K·Δℓ₀ = m·g"]], html: `<p>Ici, Δ*ℓ*_{0} = ${fr(P, 1)}/${fr(K, 0)} = ${fr(DL / 100, 2)} m, soit ${fr(DL, 0)} cm.</p>` },
      } },
    { cle: "ecarte", beat: 2, scene: "mobile", set: R({ eq: 0, axe: 0, tit: "On tire vers le bas", sub: "le solide part de son équilibre" }),
      text: [`La main tire le solide ${fr(ZM, 0)} cm plus bas, puis le lâche.`, "Au repos, la force du ressort était égale au poids."],
      pari: {
        label: "Juste après le lâcher, la force du ressort est…",
        reveal: [{ p: { z: ZM }, d: 900 }, { p: { P: 1, T: 1 }, d: 900, w: 200 }],
        ...BET([
          ["plus grande que le poids", "Le ressort est plus allongé qu’au repos : il tire plus fort.", 1],
          ["égale au poids", "Tu penses à l’équilibre. Ici, le ressort est plus allongé : sa force a grandi, le poids non."],
          ["plus petite que le poids", "Le ressort est plus allongé qu’au repos. Un ressort plus allongé tire plus fort."],
        ]),
        apres: { html: "<p>Le ressort l’emporte : le solide repart vers le haut. Et au-dessus de l’équilibre ? À toi d’essayer.</p>" },
      } },
    { cle: "somme-forces", beat: 2, scene: "mobile", set: R({ axe: 1, ec: 1, P: 1, T: 1, S: 1, tit: "Deux forces et leur somme", sub: "la flèche « somme » est dessinée deux fois plus grande" }), ctl: "curseur", etats: [{ p: { z: -REG.zmax } }, { p: { z: REG.zmax } }],
      need: () => !!(S.riHaut && S.riBas), needLabel: "Trouve les deux positions", sujet: "le sens de la somme des forces",
      text: ["*z* est l’écart du solide, compté vers le bas depuis O, l’équilibre.", `Déplace le solide. Trouve la position où la somme vaut ${fr(REG.cible, 2)} N vers le haut, puis celle où elle vaut ${fr(REG.cible, 2)} N vers le bas.`] },
    { cle: "allongement", beat: 2, scene: "mobile", set: R({ z: ZM, axe: 1, ec: 1, vide: 1, tit: "Le solide est plus bas que O", sub: "O : l’équilibre · *z* : l’écart, vers le bas" }), sujet: "l’allongement quand le solide est écarté",
      text: ["Au repos, le ressort est déjà allongé de Δ*ℓ*_{0}. L’axe est orienté vers le bas. Le solide est maintenant en *z*."],
      pari: {
        label: "L’allongement du ressort est…",
        reveal: [{ p: { eq: 1 }, d: 700 }],
        ...VF([
          ["Δ*ℓ*_{0} + *z*", true, "Oui : l’allongement du repos, puis l’écart en plus."],
          ["*z*", false, "*z* se compte depuis O. En O, le ressort est déjà allongé.", "Quand *z* = 0, le ressort est-il à vide ?"],
          ["Δ*ℓ*_{0} − *z*", false, "Avec un signe moins, descendre raccourcirait le ressort.", "Quand le solide descend, le ressort s’allonge-t-il ?"],
        ]),
        apres: { html: "<p>À plat, l’écart et l’allongement étaient le même nombre. Ici, non.</p><p>La formule reste vraie au-dessus de O : *z* est alors négatif.</p>" },
      } },
    { cle: "ed", beat: 2, scene: "mobile", set: R({ z: ZM, axe: 1, ec: 1, P: 1, T: 1, tit: "La deuxième loi de Newton", sub: "projetée sur l’axe, vers le bas" }), sujet: "projeter la deuxième loi de Newton",
      text: ["On écrit la deuxième loi de Newton : *P⃗* + *F⃗* = *m*·*a⃗*. Puis on la projette sur l’axe, orienté vers le bas. *z̈* est la coordonnée de l’accélération."],
      pari: {
        label: "*m*·*z̈* = ?",
        ...VF([
          ["*m*·*g* − *K*·(Δ*ℓ*_{0} + *z*)", true, "Oui : le poids vers le bas, le ressort vers le haut, avec son allongement entier."],
          ["*m*·*g* − *K*·*z*", false, "Le ressort tire selon son allongement entier, pas selon l’écart.", "Quel est l’allongement du ressort en *z* ?"],
          ["−*K*·(Δ*ℓ*_{0} + *z*)", false, "Il manque une force : le poids agit pendant tout le mouvement.", "Combien de flèches vois-tu sur le solide ?"],
        ]),
        apres: { tex: [[tx`m\,\ddot z=\underbrace{m\,g-K\,\Delta\ell_0}_{=\,0}-K\,z`, "m·z̈ = (m·g − K·Δℓ₀) − K·z, et la parenthèse est nulle"], [tx`\ddot z+\dfrac{K}{m}\,z=0`, "z̈ + (K/m)·z = 0"]], html: "<p>−*K*·*z* est la <b>somme</b> des deux forces. Ce n’est pas la force du ressort seule.</p>" },
      } },
    { cle: "pourquoi", beat: 2, scene: "mobile", set: R({ dispo: "trois", z: ZM, tps: `0;${(4 * T0).toFixed(4)}`, tit: "Retour à l’énigme", sub: "chaque solide est écarté de 3 cm" }), sujet: "pourquoi le poids disparaît de l’équation",
      text: ["L’équation est *z̈* + (*K*/*m*)·*z* = 0. L’intensité *g* n’y est plus. Pourtant, le poids agit."],
      pari: {
        label: "*g* a disparu parce que le poids est…",
        reveal: [{ p: { osc: 1, chrono: 1 }, d: 1 }, { p: { av: 1 }, d: 5200, w: 200 }],
        ...VF([
          ["compensé par un terme constant", true, "Oui : *m*·*g* et *K*·Δ*ℓ*_{0} ne changent jamais, et ils s’annulent partout."],
          ["compensé par *F⃗*, au repos seulement", false, "*F⃗* compense le poids en O, c’est vrai. Mais *g* disparaît pour tout *z* : dans *F⃗*, le morceau *K*·Δ*ℓ*_{0} ne change pas.", "Dans le calcul, *m*·*g* − *K*·Δ*ℓ*_{0} dépend-il de *z* ?"],
          ["très petit à côté de *K*·*z*, donc négligé", false, `Ici, le poids vaut ${fr(P, 1)} N et *K*·*z* ne dépasse pas ${fr((K * ZM) / 100, 1)} N. On n’a rien négligé.`, "Compare les valeurs : le poids, puis *K*·*z* quand *z* = 3 cm."],
        ]),
        apres: { tex: [[tx`T_0=2\pi\sqrt{\dfrac{m}{K}}`, "T₀ = 2π·√(m/K)"]], html: `<p>L’énigme est résolue : les trois solides battent ensemble, en ${fr(T0, 2)} s. La solution est aussi celle du montage à plat : *z*(*t*) = *Z*_{m}·cos(2π*t*/*T*_{0} + *φ*).</p>` },
      } },
    calcul({ cle: "mesure-k", beat: 2, scene: "mobile", set: R({ dl: MES.dl, k: MES_K, vide: 1, eq: 1, tit: "Un autre ressort, au repos", sub: `*m* = ${gr(MES.m)} · Δ*ℓ*_{0} = ${fr(MES.dl, 1)} cm · *g* = ${G} N·kg^{−1}` }), sujet: "la période, à partir de l’allongement au repos",
      text: [`On accroche un solide de ${gr(MES.m)} à un autre ressort. Au repos, ce ressort est allongé de ${fr(MES.dl, 1)} cm.`, "On écarte le solide et on le lâche. Calcule la période *T*_{0}."] }),

    /* ===== 3. Sur une pente ===== */
    { cle: "pente", beat: 3, scene: "mobile", set: R({ ...PENTE, vide: 1, eq: 1, tit: "Le ressort est fixé en haut", sub: "aucun frottement · le solide est au repos" }), sujet: "l’allongement à l’équilibre sur une pente",
      text: ["Le solide est posé sur une pente d’angle *α*. Il est au repos. Une troisième force agit : *R⃗*, la réaction de la pente. Sans frottement, elle est perpendiculaire à la pente."],
      pari: {
        label: "Δ*ℓ*_{0} = ?",
        reveal: [{ p: { P: 1, T: 1, R: 1, vide: 0, eq: 0 }, d: 900 }],
        ...VF([
          ["*m*·*g*·sin *α*/*K*", true, "Oui : le long de la pente, le ressort compense seulement cette part du poids."],
          ["*m*·*g*·cos *α*/*K*", false, "Cette part du poids appuie sur la pente. C’est *R⃗* qui la compense.", "Sur une pente très faible, le ressort s’allonge-t-il beaucoup ?"],
          ["*m*·*g*/*K*", false, "C’est le cas vertical. Sur la pente, *R⃗* porte une partie du poids.", "Le long de la pente, le poids tire-t-il en entier ?"],
        ]),
        apres: { html: `<p>Avec notre solide et *α* = ${AL}°, Δ*ℓ*_{0} = ${fr(DLP, 1)} cm. La suite du calcul ne change pas : *K*·Δ*ℓ*_{0} compense *m*·*g*·sin *α*, et il reste −*K*·*x*, où *x* est l’écart le long de la pente.</p>` },
      } },
    { cle: "ressort-en-bas", beat: 3, scene: "mobile", set: R({ ...BAS, cache: 1, tit: "Le ressort est fixé en bas", sub: "le solide est au repos" }), sujet: "l’état d’un ressort placé sous le solide",
      text: ["Même solide, même pente. Cette fois, le ressort est fixé en bas de la pente, sous le solide. Un carton le cache."],
      pari: {
        label: "Au repos, ce ressort est…",
        reveal: [{ p: { cache: 0 }, d: 1 }, { p: { vide: 1 }, d: 700 }],
        ...VF([
          ["comprimé", true, "Oui : le poids pousse le solide contre lui."],
          ["étiré", false, "C’était le cas quand le ressort tenait le solide par en haut.", "Le solide veut descendre. Que fait-il au ressort placé dessous ?"],
          ["à vide", false, "Un ressort à vide n’exerce aucune force. Le solide glisserait.", "Si le ressort ne poussait pas, le solide resterait-il en place ?"],
        ]),
        apres: { html: "<p>Le bac garde le mot « allongement » même ici. L’allongement est la longueur du ressort moins sa longueur à vide : Δ*ℓ*_{0} est donc négatif.</p>" },
      } },
    { cle: "allongement-bas", beat: 3, scene: "mobile", set: R({ ...BAS, z: ZM, axe: 1, ec: 1, tit: "Le solide est écarté de *x*", sub: "O : l’équilibre · *x* : vers le bas de la pente" }), sujet: "l’allongement quand le ressort est en bas",
      text: ["L’axe *x* descend la pente. Son origine O est l’équilibre : là, l’allongement est Δ*ℓ*_{0}. Le solide est maintenant en *x*."],
      pari: {
        label: "L’allongement du ressort est…",
        reveal: [{ p: { vide: 1 }, d: 700 }],
        ...VF([
          ["Δ*ℓ*_{0} − *x*", true, "Oui : en descendant de *x*, le solide raccourcit le ressort de *x*."],
          ["Δ*ℓ*_{0} + *x*", false, "C’était vrai quand le ressort était en haut. Ici, descendre le raccourcit.", "Quand *x* augmente, le ressort devient-il plus long ou plus court ?"],
          ["−*x*", false, "Tu as oublié l’allongement du repos : en O, il n’est pas nul.", "Que vaut l’allongement quand *x* = 0 ?"],
        ]),
        apres: { html: "<p>Regarde toujours deux choses avant d’écrire le signe : la place du ressort, et le sens de l’axe.</p>" },
      } },
    { cle: "force-bas", beat: 3, scene: "mobile", set: R({ ...BAS, z: ZM, axe: 1, ec: 1, tit: "Quelle force exerce le ressort ?", sub: "l’axe *x* descend la pente" }), sujet: "le signe de la force du ressort placé en bas",
      text: ["L’allongement vaut Δ*ℓ*_{0} − *x*. Ici, il est négatif : le ressort est comprimé."],
      pari: {
        label: "Sur l’axe *x*, la force du ressort vaut…",
        reveal: [{ p: { T: 1 }, d: 900 }],
        ...VF([
          ["*K*·(Δ*ℓ*_{0} − *x*)", true, "Oui : ce nombre est négatif, et le ressort pousse vers le haut de la pente."],
          ["−*K*·(Δ*ℓ*_{0} − *x*)", false, "Ce nombre serait positif : le ressort pousserait le solide vers le bas de la pente.", "Un ressort comprimé pousse. Vers où ? Quel signe cela donne-t-il sur *x* ?"],
          ["−*K*·*x*", false, "C’est la somme des forces le long de la pente, poids compris.", "En O, *x* = 0. La force du ressort y est-elle nulle ?"],
        ]),
        apres: { tex: [[tx`m\,g\sin\alpha+K\,(\Delta\ell_0-x)=m\,\ddot x`, "m·g·sin α + K·(Δℓ₀ − x) = m·ẍ"]], html: "<p>Contrôle ton signe en O : *m*·*g*·sin *α* + *K*·Δ*ℓ*_{0} doit être nul. C’est bien le cas, car Δ*ℓ*_{0} est négatif.</p>" },
      } },

    /* ===== 4. Deux énergies potentielles ===== */
    { cle: "cuvette-haute", beat: 4, scene: "courbe", set: C("cuvettes", { pe: 1, pp: 1, rep: 1, tit: "Le montage vertical", sub: "deux énergies potentielles, selon *z*" }),
      text: ["À la verticale, deux énergies potentielles changent : *E*_{pe}, celle du ressort, et *E*_{pp}, celle du poids.", "Quand le solide descend, l’une augmente et l’autre diminue."],
      pari: {
        label: "La somme *E*_{pe} + *E*_{pp} est la plus basse…",
        reveal: [{ p: { so: 1 }, d: 1100 }],
        ...BET([
          ["à l’équilibre", "Là, la somme des forces est nulle, comme au fond de la cuvette à plat.", 1],
          ["là où le ressort est à vide", "Là, *E*_{pe} est nulle, mais le poids peut encore donner de l’énergie en descendant."],
          ["au point le plus bas", "En descendant, *E*_{pp} baisse, mais *E*_{pe} monte de plus en plus vite."],
        ]),
        apres: { html: "<p>La somme est une cuvette, centrée sur O. Reste à trouver sa formule.</p>" },
      } },
    { cle: "epe-z", beat: 4, scene: "mobile", set: R({ z: ZM, axe: 1, ec: 1, vide: 1, eq: 1, tit: "L’énergie du ressort", sub: "*E*_{pe} = 0 quand le ressort est à vide" }), sujet: "l’énergie potentielle élastique au ressort vertical",
      text: ["On choisit : *E*_{pe} est nulle quand le ressort est à vide. Le solide est en *z*, l’axe est orienté vers le bas."],
      pari: {
        label: "*E*_{pe} = ?",
        ...VF([
          ["½·*K*·(Δ*ℓ*_{0} + *z*)²", true, "Oui : c’est l’allongement entier qui est au carré."],
          ["½·*K*·*z*²", false, "*z* est l’écart, pas l’allongement. En O, le ressort garde déjà de l’énergie.", "Quel est l’allongement du ressort en *z* ?"],
          ["½·*K*·(Δ*ℓ*_{0}² + *z*²)", false, "Le carré d’une somme n’est pas la somme des carrés.", "Essaie avec 1 et 2 : que valent (1 + 2)² et 1² + 2² ?"],
        ]),
      } },
    { cle: "epp-signe", beat: 4, scene: "mobile", set: R({ z: ZM, axe: 1, ec: 1, tit: "L’énergie du poids", sub: "*E*_{pp} = 0 en O" }), sujet: "le signe de l’énergie potentielle de pesanteur",
      text: ["On choisit : *E*_{pp} est nulle en O, à l’équilibre. L’axe *z* est orienté vers le bas."],
      pari: {
        label: "*E*_{pp} = ?",
        ...VF([
          ["−*m*·*g*·*z*", true, "Oui : quand *z* augmente, le solide descend et *E*_{pp} diminue."],
          ["*m*·*g*·*z*", false, "Cette formule vaut pour un axe vers le haut.", "Quand le solide descend, *E*_{pp} augmente-t-elle ou diminue-t-elle ?"],
          ["−*m*·*g*·(Δ*ℓ*_{0} + *z*)", false, "Tu as compté depuis le ressort à vide. L’énoncé compte depuis O.", "Que doit valoir *E*_{pp} quand *z* = 0 ?"],
        ]),
      } },
    { cle: "somme", beat: 4, scene: "courbe", set: C("cuvettes", { pe: 1, pp: 1, so: 1, rep: 1, tit: "La somme des deux", sub: "la cuvette est centrée sur O" }), sujet: "l’énergie potentielle totale",
      text: ["On développe *E*_{pe}, puis on ajoute *E*_{pp}."],
      deriv: [
        { tex: tx`E_{pe}=\tfrac12 K\,\Delta\ell_0^{\,2}+K\,\Delta\ell_0\,z+\tfrac12 K\,z^2`, alt: "E_pe = ½·K·Δℓ₀² + K·Δℓ₀·z + ½·K·z²", r: "le carré développé" },
        { tex: tx`E_{pp}=-\,m\,g\,z`, alt: "E_pp = −m·g·z", r: "l’axe est orienté vers le bas" },
        { tex: tx`K\,\Delta\ell_0=m\,g`, alt: "K·Δℓ₀ = m·g", r: "l’équilibre : à toi de l’utiliser" },
      ],
      pari: {
        label: "*E*_{p} = *E*_{pe} + *E*_{pp} = ?",
        ...VF([
          ["½·*K*·(*z*² + Δ*ℓ*_{0}²)", true, "Oui : *K*·Δ*ℓ*_{0}·*z* et *m*·*g*·*z* se compensent. Ce n’est plus *E*_{pe} seule, c’est la somme."],
          ["½·*K*·(*z*² + Δ*ℓ*_{0}²) + 2*m*·*g*·*z*", false, "Tu as ajouté *m*·*g*·*z*. Ici, *E*_{pp} porte un signe moins.", "Quel est le signe de *E*_{pp} dans la deuxième ligne ?"],
          ["½·*K*·(*z* + Δ*ℓ*_{0})²", false, "C’est *E*_{pe} seule. Il manque l’énergie du poids.", "As-tu ajouté la deuxième ligne ?"],
        ]),
        apres: { html: "<p>½·*K*·Δ*ℓ*_{0}² est une constante : elle soulève la cuvette, sans la déplacer.</p><p>Sans frottement, *E*_{m} = ½·*m*·*ż*² + *E*_{p} se conserve. Quand on la dérive, la constante disparaît, et l’on retrouve *z̈* + (*K*/*m*)·*z* = 0.</p>" },
      } },
    { cle: "reference", beat: 4, scene: "courbe", set: C("cuvettes", { pe: 1, pp: 1, so: 1, rep: 1, tit: "Un autre choix de départ", sub: "l’énoncé choisit où chaque énergie est nulle" }), sujet: "lire les états de référence",
      text: ["Certains sujets choisissent autrement : *E*_{pe} est nulle <b>à l’équilibre</b>, comme *E*_{pp}. On retire donc à *E*_{pe} la valeur qu’elle avait en O."],
      pari: {
        label: "Alors *E*_{p} = ?",
        reveal: [{ p: { ref: 1 }, d: 1300 }],
        ...VF([
          ["½·*K*·*z*²", true, "Oui : on a retiré ½·*K*·Δ*ℓ*_{0}², la valeur en O."],
          ["½·*K*·(*z*² + Δ*ℓ*_{0}²)", false, "C’est l’ancien choix. Ici, *E*_{p} doit être nulle en O.", "Remplace *z* par 0. Que doit valoir *E*_{p} ?"],
          ["½·*K*·*z*² − *m*·*g*·*z*", false, "Tu as compté le poids deux fois : il a déjà compensé *K*·Δ*ℓ*_{0}·*z*.", "Reprends la somme de l’étape précédente. Quelle constante faut-il retirer ?"],
        ]),
        apres: { html: "<p>Les deux formules diffèrent d’une constante. La vitesse calculée est la même. SM 2015 et SM 2018, sessions normales, font ce choix : lis toujours les deux états de référence.</p>" },
      } },
    { cle: "rappel", beat: 4, scene: "mobile", set: R({ ...PENTE, tit: "Une autre pente", sub: "le solide est au repos" }), sujet: "calculer un allongement sur une pente",
      text: ["De mémoire, sans relire la leçon.", `Un solide de ${gr(RAP.m)} est au repos sur une pente de ${RAP.a}°, sans frottement. Le ressort est fixé en haut : *K* = ${fr(RAP.K, 0)} ${uk}. On prend *g* = ${G} N·kg⁻¹.`],
      verifie: {
        label: "Δ*ℓ*_{0} = ?",
        ...VF([
          [`${fr(RAP_OK, 1)} cm`, true, `Oui : ${fr(RAP.m, 1)} × ${G} × sin ${RAP.a}°/${fr(RAP.K, 0)} = ${fr(RAP_OK / 100, 3)} m.`],
          [`${fr(RAP_COS, 1)} cm`, false, "Tu as pris le cosinus : c’est la part du poids qui appuie sur la pente.", "Quelle part du poids tire le long de la pente ?"],
          [`${fr(RAP_TOUT, 1)} cm`, false, "Tu as pris le poids entier : c’est le cas vertical.", "Quelle part du poids tire le long de la pente ?"],
        ]),
      } },

    /* ===== 5. Au bac ===== */
    { cle: "sm24-a", beat: 5, scene: "mobile", cadreToile: CADRE, tag: sms, set: R({ ...FIG4, tit: "SM 2024 N, la figure 4", sub: "m = 100 g · α = 30° · g = 10 m.s^{−2}" }), sujet: "démarrer la question de l’équilibre",
      text: ["Le ressort est fixé en bas de la pente. « A l'équilibre, l'abscisse de G est nulle ».", `Question 1 (${pts(S24.bareme.q1)} pt) : « Montrer que l'expression de l'allongement Δl₀ du ressort à l'équilibre s'écrit : <span class="nw">Δl₀ = − m.g.sin α/K</span> . » Le sujet écrit Δl₀ pour notre Δ*ℓ*_{0}.`],
      pari: {
        label: "Ton premier geste : écrire…",
        reveal: [{ p: { P: 1, T: 1, R: 1 }, d: 900 }],
        ...VF([
          ["la somme des forces nulle, selon la pente", true, "Oui : la question parle du repos, et d’un allongement."],
          ["la deuxième loi, pour *x* quelconque", false, "Elle servira à la question 2-1, quand le solide bouge.", "La question porte sur quel moment : le repos, ou le mouvement ?"],
          ["la conservation de l’énergie mécanique", false, "Elle donne une vitesse. Ici, rien ne bouge.", "La question porte sur quel moment : le repos, ou le mouvement ?"],
        ]),
        apres: { html: "<p>Sur ta copie, trois lignes :</p><ol class=\"ri-copie\"><li>À l’équilibre : *P⃗* + *R⃗* + *F⃗* = 0⃗.</li><li>Sur l’axe *x*, vers le bas de la pente : <span class=\"ri-nc\">m·g·sin α + 0 + K·Δl₀ = 0.</span></li><li>Donc <span class=\"ri-nc\">Δl₀ = −m·g·sin α/K.</span> Il est négatif : le ressort est comprimé.</li></ol>" },
      } },
    { cle: "sm24-b", beat: 5, scene: "mobile", cadreToile: CADRE, tag: sms, set: R({ ...FIG4, ec: 1, z: 2, tit: "SM 2024 N, la figure 4", sub: "le solide bouge, *x* change" }), sujet: "établir l’équation différentielle sur une pente",
      text: [`Question 2-1 (${pts(S24.bareme.q21)} pt) : « Etablir, en appliquant la deuxième loi de Newton, l'équation différentielle du mouvement vérifiée par l'abscisse x de G. »`],
      deriv: [{ tex: tx`m\,g\sin\alpha+K\,(\Delta l_0-x)=m\,\ddot x`, alt: "m·g·sin α + K·(Δl₀ − x) = m·ẍ", r: "la deuxième loi, projetée sur *x*" }],
      pari: {
        label: "Avec la question 1, on obtient :",
        ...VF([
          ["*ẍ* + (K/m)·*x* = 0", true, "Oui : m·g·sin α + K·Δl₀ = 0, c’est la question 1."],
          ["*ẍ* + (K/m)·*x* = g·sin α", false, "Tu as oublié K·Δl₀ : il compense m·g·sin α.", "Que vaut m·g·sin α + K·Δl₀, d’après la question 1 ?"],
          ["*ẍ* − (K/m)·*x* = 0", false, "Regarde le signe de K·*x* dans la ligne de départ, puis change-le de côté.", "Il reste −K·*x* = m·*ẍ*. Passe tout du même côté."],
        ]),
        apres: { html: `<p>La question 2-3 (${pts(S24.bareme.q23)} pt) demande la résultante des forces : c’est leur somme, −K·*x*(*t*)·*i⃗*. Tu n’as besoin que de K et de *x*(*t*).</p>` },
      } },
    calcul({ cle: "sm24-c", beat: 5, scene: "courbe", tag: sms, set: C("sm24", { tit: "SM 2024 N, la figure 5", sub: "la vitesse *v*_{x} de G" }), sujet: "tirer l’amplitude d’une courbe de vitesse",
      text: ["« La solution de l'équation différentielle s'écrit sous la forme : <span class=\"nw\">x(t) = X_{m}.cos(2π/T₀ t + φ)</span> ».", `Question 2-2 (${pts(S24.bareme.q22)} pt) : « Trouver la valeur de X_{m} , de φ et celle de K . »`, "Lis sur la figure la vitesse la plus grande et la période. Calcule X_{m}."] }),
    { cle: "sm24-d", beat: 5, scene: "courbe", tag: sms, set: C("sm24", { tit: "SM 2024 N, la figure 5", sub: "que se passe-t-il à *t* = 0 ?" }), sujet: "trouver φ sur une courbe de vitesse",
      text: ["On dérive x(t) : *v*_{x}(*t*) = −V_{max}·sin(2π*t*/T₀ + φ), avec V_{max} la vitesse la plus grande.", "À *t* = 0, la figure donne V_{max}/2, et la courbe descend."],
      pari: {
        label: "φ = ?",
        reveal: [{ p: { rw: 1 }, d: 700 }],
        ...VF([
          ["−π/6", true, "Oui : sin φ = −½, et *v*_{x} diminue, donc *x*(0) est positif et cos φ > 0."],
          ["π/6", false, "Avec cette valeur, la vitesse de départ serait négative.", "Remplace *t* par 0 dans *v*_{x}. Quel signe faut-il à sin φ ?"],
          ["−5π/6", false, "Le sinus est bon. Mais cos φ serait négatif, et la vitesse commencerait par augmenter.", "Deux angles ont ce sinus. Lequel fait diminuer *v*_{x} au départ ?"],
        ]),
        apres: { html: `<p>Pourquoi ce signe ? *v*_{x} diminue, donc *ẍ* est négatif. Or *ẍ* = −(K/m)·*x* : *x*(0) est positif.</p><p>La résultante de la question 2-3 est donc −${fr(S24.F, 2)}·cos(5π*t* − π/6)·*i⃗*, en newtons.</p>` },
      } },
    calcul({ cle: "sm24-e", beat: 5, scene: "mobile", cadreToile: CADRE, tag: sms, set: R({ ...FIG4, tit: "SM 2024 N, l’énergie", sub: `K = ${fr(S24.K, 0)} N.m^{−1} · X_{m} = ${fr(S24.X, 1)} cm` }), sujet: "calculer une énergie mécanique avec deux énergies potentielles",
      text: [`E_{pe} est nulle quand le ressort est « non déformé », E_{pp} est nulle en O. La question <span class="nw">2-4-1</span> (${pts(S24.bareme.q241)} pt) fait montrer l’expression de E_{m} : on part de E_{pe} et E_{pp}, puis on développe.`, `Question <span class="nw">2-4-2</span> (${pts(S24.bareme.q242)} pt) : « Calculer la valeur de E_{m} . » Calcule d’abord Δl₀.`],
      tex: [[tx`E_{pe}=\tfrac12 K(\Delta l_0-x)^2\ ;\ E_{pp}=-m g x\sin\alpha`, "E_pe = ½·K·(Δl₀ − x)² ; E_pp = −m·g·x·sin α"], [tx`E_m=\tfrac12 m\left(\tfrac{dx}{dt}\right)^2+\tfrac12 K(x^2+\Delta l_0^{\,2})`, "E_m = ½·m·(dx/dt)² + ½·K·(x² + Δl₀²)"]] }),
    calcul({ cle: "sm17", beat: 5, scene: "courbe", tag: sms, set: C("sm17", { tit: "SM 2017 R, la figure 4", sub: "un ressort vertical, le solide fixé au-dessus" }), sujet: "tirer K d’une cuvette soulevée",
      text: ["Le ressort est vertical, sous le solide. L’axe *z* descend, O est l’équilibre. E_{pe} est nulle quand le ressort n’est pas déformé, E_{pp} est nulle en O.", `Question 2-3-1 (${pts(S17.bareme)} pt) : « Trouver la valeur de Δℓ₀ et celle de K . »`, "Commence par K. L’axe vertical ne part pas de zéro."] }),
    { cle: "sm25-a", beat: 5, scene: "mobile", tag: loin, set: R({ jeu: "saut", d: 20, cote: 2, tit: "SM 2025 N, le saut", sub: "la corde agit comme un ressort" }), sujet: "l’allongement quand l’origine est ailleurs",
      html: () => passer("bac-redige"),
      text: ["Une corde de longueur à vide ℓ₀ freine une personne de taille L. L’axe *z* est orienté vers le bas. Son origine n’est pas l’équilibre.", "« la cote de G est <span class=\"nw\">z = L/2</span> lorsque <span class=\"nw\">ℓ = ℓ₀</span> »"],
      pari: {
        label: "À la cote z, l’allongement de la corde est…",
        ...VF([
          ["z − L/2", true, "Oui : il est nul quand z = L/2, puis il grandit avec z."],
          ["z", false, "En z = 0, la corde n’est pas encore à sa longueur à vide.", "Que doit valoir l’allongement quand z = L/2 ?"],
          ["z + L/2", false, "Avec cette formule, l’allongement ne serait pas nul en z = L/2.", "Que doit valoir l’allongement quand z = L/2 ?"],
        ]),
        apres: { html: `<p>E_{pe} et E_{pp} sont nulles toutes les deux quand la corde n’est pas déformée. La question 2-1 (${pts(S25.bareme.q21)} pt) en découle : « Montrer que l'expression de l'énergie potentielle s'écrit : <span class="nw">E_{p} = ½K(z − L/2)²</span> <span class="nw">− m.g(z − L/2)</span> . »</p>` },
      } },
    { cle: "sm25-b", beat: 5, scene: "mobile", tag: loin, set: R({ jeu: "saut", d: 0, cote: 1, tit: "SM 2025 N, le saut", sub: "la corde commence à se tendre" }), sujet: "l’énergie mécanique au point le plus bas",
      html: () => passer("bac-redige"),
      text: ["Quand la corde commence à se tendre, la vitesse est v₀ et les deux énergies potentielles sont nulles : E_{m} = ½·m·v₀².", "d est l’allongement maximal. Au point le plus bas, la personne s’arrête un instant."],
      pari: {
        label: "Au point le plus bas, E_{m} = ?",
        reveal: [{ p: { d: 30 }, d: 2000 }],
        ...VF([
          ["½·K·d² − m·g·d", true, "Oui : la vitesse est nulle, il reste les deux énergies potentielles."],
          ["½·K·d²", false, "Tu as oublié la pesanteur : la personne est descendue de d.", "Quelle énergie change quand la personne descend ?"],
          ["½·K·d² + m·g·d", false, "La personne est plus bas que la référence : E_{pp} est négative.", "Le point le plus bas est-il au-dessus ou au-dessous de la référence ?"],
        ]),
        apres: { html: `<p>On écrit que les deux valeurs de E_{m} sont égales, puis on multiplie par 2. C’est la question 2-2-1 (${pts(S25.bareme.q221)} pt) : « En exploitant la conservation de l'énergie mécanique, vérifier que : <span class="nw">m.v₀² = K.d² − 2m.g.d</span> . »</p>` },
      } },
    calcul({ cle: "sm25-c", beat: 5, scene: "mobile", tag: loin, set: R({ jeu: "saut", d: 0, cote: 1, tit: "SM 2025 N, le saut", sub: "h = 102 m · m = 70 kg · L = 1,70 m · g = 9,8 m.s^{−2}" }), sujet: "calculer l’allongement maximal de la corde",
      saut: "bac-redige",
      text: [`La question 2-2-2 (${pts(S25.bareme.q222)} pt) donne d. <span class="nw">On a v₀ = 20 m.s⁻¹.</span>`, `Question 2-2-3 (${pts(S25.bareme.q223)} pt) : « Montrer que, pour une corde de constante de raideur <span class="nw">K = 50N.m⁻¹ ,</span> le sportif atteint le sol lors de sa chute. » Calcule d.`],
      tex: [[tx`d=\dfrac{m.g}{K}+\sqrt{\dfrac{m^2.g^2}{K^2}+\dfrac{m.v_0^{\,2}}{K}}`, "d = m.g/K + √(m².g²/K² + m.v₀²/K)"]] }),
    calcul({ cle: "sm25-d", beat: 5, scene: "mobile", tag: loin, set: R({ jeu: "saut", d: 0, cote: 1, tit: "SM 2025 N, le saut", sub: "h = 102 m · m = 70 kg · L = 1,70 m · g = 9,8 m.s^{−2}" }), sujet: "la raideur minimale pour un saut sûr",
      saut: "bac-redige",
      text: [`Question 2-3 (${pts(S25.bareme.q23)} pt) : « Déterminer la valeur minimale de la raideur K qui permet un saut sécurisé. »`, "Cas limite : la tête frôle le sol. Trouve d’abord le plus grand d possible, puis reprends <span class=\"nw\">m·v₀² = K·d² − 2m·g·d</span>, avec v₀ = 20 m.s⁻¹."] }),
    { cle: "bac-redige", beat: 5, scene: "mobile", cadreToile: CADRE, tag: sms, set: R({ al: 32, tige: 1, dl: (100 * P * Math.sin((32 * Math.PI) / 180)) / K, axe: 1, ang: 1, tit: "SM 2018 N, un solide sur une tige", sub: "la tige est fixée en haut, sans frottement" }), sujet: "rédiger l’équilibre et l’équation (sujet 2018)",
      text: ["Le solide (S) « peut glisser sans frottement sur une tige (T) inclinée d'un angle α par rapport à la verticale ». À l’équilibre, G est en O.",
        `Question 1 (${pts(S18.bareme[0])} pt) : « Exprimer ℓ_{e} , la longueur du ressort à l'équilibre, en fonction de ℓ₀ , m, K , α et g l'intensité de la pesanteur. »`,
        `Question 2-1 (${pts(S18.bareme[1])} pt) : « Etablir, en appliquant la deuxième loi de Newton, l'équation différentielle vérifiée par l'abscisse x(t) . »`],
      etats: [{ p: { P: 1, T: 1, R: 1 } }],
      redige: { sur: 0.75, p: { P: 1, T: 1, R: 1 }, consigne: "Écris les deux réponses, puis compare.",
        indices: ["Regarde bien d’où l’angle α est compté sur la figure. Quelle part du poids tire le long de la tige ?", "Pour la question 2-1, écris l’allongement en *x*, puis utilise ta relation de l’équilibre."],
        lignes: [
          { t: "J’ai projeté l’équilibre sur la tige, avec cos α : <span class=\"ri-nc\">ℓ_{e} = ℓ₀ + m·g·cos α/K.</span>", p: 0.25 },
          { t: "J’ai projeté la deuxième loi, avec l’allongement entier : <span class=\"ri-nc\">m·g·cos α − K·(ℓ_{e} − ℓ₀ + *x*)</span> <span class=\"ri-nc\">= m·*ẍ*.</span>", p: 0.25 },
          { t: "J’ai utilisé l’équilibre, et j’ai l’équation : *ẍ* + (K/m)·*x* = 0.", p: 0.25 },
        ],
        note: `Le sujet compte ${pts(S18.bareme[0])} point pour la question 1 et ${pts(S18.bareme[1])} pour la question 2-1. Le partage ligne par ligne est le nôtre. Si tu as écrit sin α, tu as compté l’angle depuis l’horizontale : ici, il part de la verticale.` } },

    /* ===== 6. Retour et bilan ===== */
    { cle: "retour", beat: 6, scene: "mobile", set: R({ vide: 1, eq: 1, tit: "Le même montage, sur la Lune", sub: `là-bas, *g* est environ ${LUNE === 6 ? "six" : LUNE} fois plus petite` }), sujet: "ce que la pesanteur change",
      text: ["On emporte le montage vertical sur la Lune. Le solide et le ressort sont les mêmes. L’intensité *g* est environ six fois plus petite.", "Deux grandeurs nous intéressent : Δ*ℓ*_{0} et *T*_{0}."],
      pari: {
        label: "Sur la Lune, ce qui change, c’est…",
        reveal: [{ p: { dl: DL_LUNE }, d: 1500 }],
        ...VF([
          ["Δ*ℓ*_{0} seulement", true, "Oui : Δ*ℓ*_{0} = *m*·*g*/*K* suit *g*, mais *T*_{0} = 2π·√(*m*/*K*) ne contient pas *g*."],
          ["*T*_{0} seulement", false, "Il n’y a pas de *g* dans 2π·√(*m*/*K*).", "Écris les deux formules. Où vois-tu *g* ?"],
          ["Δ*ℓ*_{0} et *T*_{0}", false, "Δ*ℓ*_{0} change, oui. Mais *T*_{0} ne contient pas *g*.", "Écris les deux formules. Où vois-tu *g* ?"],
        ]),
        apres: { html: `<p>Δ*ℓ*_{0} passe de ${fr(DL, 0)} cm à ${fr(DL_LUNE, 1)} cm. La période reste ${fr(T0, 2)} s.</p><p class="say fort">Le poids déplace l’équilibre, pas le rythme.</p>` },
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
      return /\u00a0[=≈×÷+−/]\u00a0/.test(mot) && o === f && !/<\/?(p|div)\b/.test(mot) ? `<span class="ri-nc">${mot}</span>` : mot;
    }
    return mot.split(/(?=\u00a0[=≈]\u00a0)/).map((m) => (long(m) <= 30 ? m : m.replace(/\u00a0([×÷+−])\u00a0/g, "\u00a0<wbr>$1\u00a0"))).join("").replace(/\u00a0([=≈])\u00a0/g, "\u00a0<wbr>$1\u00a0");
  }).join(" ");
  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? souder(s.replace(/<i>T<\/i> /g, "<i class=\"ri-t\">T</i> ").replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|m\.s⁻¹|m\.s⁻²|N·m⁻¹|N\.m⁻¹|N·kg⁻¹|rad|cm|mJ|kg|g|m|s|N|J|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2"))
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
  const mots = {};

  /* ---------- les calculs à taper : la valeur, ce qui s'affiche une fois trouvée, les erreurs qu'on reconnaît à leur résultat ---------- */
  S.calc = {};
  const P2 = 2 * Math.PI, Kd = (d) => (S25.m * (S25.v0 ** 2 + 2 * S25.g * d)) / d ** 2;
  const CALC = {
    "mesure-k": { nom: "*T*_{0}", unite: "s", ex: "1,4", val: MES_T, p: { P: 1, T: 1 },
      bon: `Au repos, *K* = *m*·*g*/Δ*ℓ*_{0} = ${fr(MES.m * G, 1)}/${fr(MES.dl / 100, 2)} = ${fr(MES_K, 0)} ${uk}. Puis *T*_{0} = 2π·√(${fr(MES.m, 1)}/${fr(MES_K, 0)}) = <b>${fr(MES_T, 2)} s</b>.`,
      pieges: [[P2 * (MES.m / MES_K), "Tu as oublié la racine carrée : *T*_{0} = 2π·√(*m*/*K*)."], [T0, `C’est la période de l’ancien ressort, avec *K* = ${fr(K, 0)} ${uk}. Celui-ci s’allonge moins : calcule sa raideur.`], [P2 * Math.sqrt(MES_K / MES.m), "Tu as retourné la fraction sous la racine : c’est *m*/*K*."], [Math.sqrt(MES.m / MES_K), "Il manque 2π."], [MES_K, "C’est la raideur *K*. Il reste à calculer la période."]],
      sinon: "Trouve d’abord *K* avec l’équilibre, Δ*ℓ*_{0} en mètres. Puis utilise *T*_{0} = 2π·√(*m*/*K*)." },
    "sm24-c": { nom: "X_{m}", unite: "cm", ex: "3,5", val: S24.X, p: { rv: 1 },
      bon: `La vitesse la plus grande est V_{max} = 2 × 0,158 = ${fr(S24.V, 3)} m.s⁻¹, et T₀ = ${fr(S24.T, 1)} s. V_{max} = 2π·X_{m}/T₀, donc X_{m} = ${fr(S24.V, 3)} × ${fr(S24.T, 1)}/(2π) = 0,020 m = <b>${fr(S24.X, 1)} cm</b>. Et K = 4π²·m/T₀² = 40 × 0,1/0,16 = ${fr(S24.K, 0)} ${uk}.`,
      pieges: [[S24.X / 2, "Vérifie tes deux lectures. La vitesse à *t* = 0 n’est pas la plus grande, et 0,2 s n’est qu’une demi-période."], [100 * S24.V * S24.T, "Il manque la division par 2π."], [100 * S24.V, "C’est la vitesse la plus grande. Il reste à passer à l’amplitude avec la période."], [(100 * S24.V * P2) / S24.T, "Tu as multiplié par 2π/T₀. Il faut diviser : V_{max} = (2π/T₀)·X_{m}."], [S24.X * 2, "Relis la période : c’est la durée entre deux passages par zéro dans le même sens."]],
      sinon: "Lis V_{max} et T₀ sur la figure. Puis V_{max} = (2π/T₀)·X_{m} : isole X_{m}." },
    "sm24-e": { nom: "E_{m}", unite: "mJ", ex: "35", val: 10, p: {},
      bon: `Δl₀ = −0,1 × 10 × 0,5/25 = −0,020 m. Au bout de la course, la vitesse est nulle et x = X_{m} : E_{m} = ½ × 25 × (0,02² + 0,02²) = 0,010 J = <b>10 mJ</b>.`,
      pieges: [[5, "Tu as oublié un des deux termes : il faut X_{m}² <b>et</b> Δl₀²."], [20, "Vérifie deux choses : le facteur ½, et sin α (pas cos α) dans Δl₀."], [0, "Δl₀ est négatif, mais il est au carré : les deux termes s’ajoutent."], [25, "Tu as utilisé sin α = 1 dans Δl₀ : le poids entier. Il faut m·g·sin α."]],
      sinon: "Calcule Δl₀ en mètres. Puis prends le bout de la course : la vitesse y est nulle, et x = X_{m}." },
    "sm17": { nom: "K", unite: "N.m⁻¹", ex: "35", val: S17.K, p: { rv: 1 },
      bon: `En z = 2 cm, E_{p} dépasse le fond de la cuvette de ${S17.bord} − ${S17.bas} = 10 mJ. Donc ½·K·z² = 0,010 J, et K = 2 × 0,010/0,02² = <b>${fr(S17.K, 0)} N.m⁻¹</b>. Le fond vaut ½·K·Δℓ₀² = 40 mJ, donc |Δℓ₀| = ${fr(-S17.dl, 1)} cm. Le ressort est comprimé : Δℓ₀ = ${fr(S17.dl, 1)} cm.`,
      pieges: [[S17.fBas, "Tu as pris les 50 mJ en entier. Retire le fond de la cuvette : 40 mJ viennent de Δℓ₀."], [S17.fDemi, "Le facteur ½ est oublié : ½·K·z² = 10 mJ."], [200, "Tu as pris le fond de la cuvette. Ce qui dépend de z, c’est ce qui dépasse du fond."], [45, "Compte les graduations : le fond de la cuvette est à 40 mJ, pas à 41."], [75, "L’axe vertical commence à 35 mJ, mais le fond de la cuvette est à 40 mJ."], [S17.K / 4, "Compte z depuis O, pas d’un bord à l’autre."], [1, "z doit être au carré, et en mètres."]],
      sinon: "E_{p} = ½·K·z² + constante. Lis de combien la courbe monte entre z = 0 et z = 2 cm, puis isole K." },
    "sm25-c": { nom: "d", unite: "m", ex: "28", rel: 0.015, val: S25.d, p: { d: S25.dMax },
      bon: `m.g/K = ${fr(S25.p, 2)} m et m.v₀²/K = ${fr((S25.m * S25.v0 ** 2) / S25.K, 0)} m², donc d = <b>${fr(S25.d, 1)} m</b>. La tête descendrait jusqu’à ℓ₀ + d + L = ${fr(S25.l0, 0)} + ${fr(S25.d, 1)} + ${fr(S25.L, 2)} = ${fr(S25.tot, 1)} m. C’est plus que h = ${fr(S25.h, 0)} m : la personne atteint le sol.`,
      pieges: [[2 * S25.p, "Il manque un terme : soit celui avec v₀, sous la racine, soit m.g/K, devant la racine."], [S25.fSans, "Tu as oublié la pesanteur : les termes avec m.g/K."], [S25.p + Math.sqrt(S25.p + (S25.m * S25.v0 ** 2) / S25.K), "Sous la racine, m.g/K doit être au carré."], [S25.p * S25.p + (S25.m * S25.v0 ** 2) / S25.K + S25.p, "Tu as oublié la racine carrée."]],
      sinon: "Calcule m.g/K, puis m.v₀²/K. Ensuite, la racine de (m.g/K)² + m.v₀²/K." },
    "sm25-d": { nom: "K", unite: "N.m⁻¹", ex: "28", rel: 0.015, val: S25.Kmin, p: { d: S25.dMax },
      bon: `Le plus grand allongement permis : d = h − ℓ₀ − L = ${fr(S25.h, 0)} − ${fr(S25.l0, 0)} − ${fr(S25.L, 2)} = ${fr(S25.dMax, 1)} m. Alors K = m·(v₀² + 2g·d)/d² = <b>${fr(S25.Kmin, 1)} N.m⁻¹</b>. Une corde plus raide s’allonge moins : c’est bien un minimum.`,
      pieges: [[S25.fPes, "Tu as oublié la pesanteur : le terme 2m·g·d."], [S25.fV0, "Tu as oublié la vitesse de départ : le terme m·v₀²."], [Kd(S25.h - S25.l0), "Tu as oublié la taille L : c’est la tête qui touche en premier."], [S25.K, "Avec 50 N.m⁻¹, la personne atteint le sol : c’est la question précédente. Vérifie aussi ton d : la tête est à L des pieds, pas à L/2."], [(S25.m * S25.g) / S25.dMax, "Tu as écrit l’équilibre du poids. Au point le plus bas, la personne n’est pas à l’équilibre : elle repart."]],
      sinon: "Trouve d avec h, ℓ₀ et L. Puis isole K dans m·v₀² = K·d² − 2m·g·d." },
  };
  STEPS.forEach((st) => { const c = CALC[st.cle]; if (c && Object.keys(c.p).length) st.etats = [{ p: c.p }]; });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const Pa = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = Pa.filter((s) => bet(s.cle) != null);
    const Q = [["allongement", "l’allongement quand le solide est écarté"], ["ed", "la deuxième loi, projetée"], ["pente", "l’équilibre sur une pente"], ["force-bas", "le signe de la force, ressort en bas"], ["somme", "les deux énergies potentielles ensemble"], ["reference", "lire les états de référence"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["trois-pari", "tu avais prévu le même rythme pour les trois montages", "le même rythme pour les trois montages t’avait surpris"], ["ecarte", "tu avais vu que le ressort tire plus fort en bas", "la force du ressort, plus grande en bas, t’avait surpris"], ["cuvette-haute", "tu avais placé le fond de la cuvette à l’équilibre", "le fond de la cuvette à l’équilibre t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/ressort-incline/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>L’allongement au repos et son signe : exercice 1.</li><li>L’équation, ligne par ligne : exercice 2.</li><li>La force du ressort en un point : exercice 3.</li><li>Lire une courbe *z*(*t*) : exercice 4.</li><li>Lire une énergie : exercice 5.</li><li>Un saut à l’élastique : exercice 6.</li><li>Mesurer une raideur : exercice 7.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : déplacer le solide ---------- */
  S.riHaut = false; S.riBas = false;                                   // les deux positions trouvées
  const CTL = {
    curseur: {
      html: () => `<div class="ctl"><p class="ri-res" id="ri-res" aria-live="polite"></p>
<p class="small" id="ri-etat" aria-live="polite"></p>
<div class="nw-cur"><label><span><i>z</i></span><input id="ri-z" type="range" min="${-REG.zmax}" max="${REG.zmax}" step="${REG.pas}" value="0" aria-label="Écart du solide, en centimètres, compté vers le bas"><output id="ri-zo" for="ri-z"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="ri-pas">Déplace-le de 1 cm</button></div>
<p class="say fort" id="ri-fort" hidden>La somme des forces ramène toujours vers O.</p></div>`,
      init(st) {
        const s = scenes.mobile, iz = $("#ri-z"), et = $("#ri-etat"), fort = $("#ri-fort");
        if (!iz) return;
        let sens = 1;
        const maj = () => {
          const z = Number(iz.value), so = somme(z), a = Math.abs(so);
          $("#ri-zo").textContent = `${fr(z, 1)} cm`;
          $("#ri-res").innerHTML = `<span class="ri-nc"><i>P</i> = ${fr(P, 2)} N</span> · <span class="ri-nc"><i>F</i> = ${fr(tension(z), 2)} N</span><br><span class="ri-nc">somme : ${a < 0.005 ? "0 N" : `${fr(a, 2)} N vers le ${so < 0 ? "haut" : "bas"}`}</span>`;
          Object.assign(s.p, { ...st.pre, z }); s.render();
          if (Math.abs(a - REG.cible) < 0.005) { if (so < 0) S.riHaut = true; else S.riBas = true; }
          et.textContent = S.riHaut && S.riBas ? "Les deux positions sont trouvées." : S.riHaut ? `Trouvé. Cherche maintenant ${fr(REG.cible, 2)} N vers le bas.` : S.riBas ? `Trouvé. Cherche maintenant ${fr(REG.cible, 2)} N vers le haut.` : "";
          fort.hidden = !(S.riHaut && S.riBas); ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        iz.addEventListener("input", geste);
        $("#ri-pas").addEventListener("click", () => { let z = Math.round(Number(iz.value)) + sens; if (Math.abs(z) > REG.zmax) { sens = -sens; z += 2 * sens; } iz.value = String(z); geste(); });
        maj();
      },
    },
    // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
    calc: {
      html: (st) => { const c = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${ix(c.nom)} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${c.ex}"><span class="unite">${c.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>${st.saut ? passer(st.saut) : ""}`; },
      init(st) {
        const c = CALC[st.cle], e = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 });
        const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (t) => { fb.innerHTML = ctx.html(pct(ix(t))); ctx.renderMath(fb); };
        // ctx.stop() coupe l'arrivée de la figure : on repose d'abord toutes les valeurs de l'étape
        const fini = (d) => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; root.querySelectorAll(".saut").forEach((b) => { b.hidden = true; }); ctx.stop(); Object.assign(sc.p, st.pre, d ? {} : c.p); sc.render(); if (d) ctx.tween(sc, c.p, d); ctx.majNav(); };
        const anime = c.p.d ? 1600 : 0;
        if (e.ok) { inp.value = e.val; dire(c.bon); fini(0); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const v = lireNombre(inp.value.replace(/\s*(cm|mJ|m|s|N[·.\s/]?m?.*)\s*$/i, ""));
          if (!Number.isFinite(v)) { fb.innerHTML = ctx.html(pct(ix(`Écris seulement un nombre, en ${c.unite}. Par exemple ${c.ex}.`))); return; }
          if (proche(v, c.val, { rel: c.rel || 0.03 })) { e.ok = true; e.val = inp.value; ctx.memoriser(); dire(`Oui. ${c.bon}`); fini(anime); $("#next").focus(); }
          else { e.essais++; ctx.memoriser(); const dix = Math.log10(Math.abs(v / c.val)), n10 = Math.round(dix), p = v > 0 && n10 && Math.abs(dix - n10) < 0.013 ? [0, "Tes chiffres sont bons, pas la puissance de dix. Reprends les unités."] : c.pieges.filter(([x]) => proche(v, x, { rel: c.rel || 0.03 })).sort((a, b) => Math.abs(v - a[0]) - Math.abs(v - b[0]))[0]; dire(`<b>Pas tout à fait.</b> ${p ? p[1] : c.sinon}`); }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (k) => { if (k.key === "Enter" && inp.value.trim()) { k.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { e.ok = e.vu = true; ctx.memoriser(); dire(c.bon); fini(anime); ctx.voir(fb); $("#next").focus(); });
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
    etat: () => ({ calc: S.calc, haut: S.riHaut, bas: S.riBas }),
    retablir(o) { S.calc = (o && o.calc) || {}; S.riHaut = !!(o && o.haut); S.riBas = !!(o && o.bas); },
    reset() { S.riHaut = false; S.riBas = false; S.calc = {}; },
    plain: (s) => s.replace(/⃗/g, "").replace(/z\u0308/g, "z seconde").replace(/ẍ/g, "x seconde").replace(/ż/g, "z point").replace(/Δ[ℓl](₀|_0|0)?/g, "delta l zéro ").replace(/ℓ/g, "l").replace(/→/g, " vers ").replace(/m[·.]s⁻²/g, " mètres par seconde carrée ").replace(/m[·.]s⁻¹/g, " mètres par seconde ").replace(/N[·.]m⁻¹/g, " newtons par mètre ").replace(/N·kg⁻¹/g, " newtons par kilogramme "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
