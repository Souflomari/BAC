/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Contrôler l'évolution d'un système » (route /pilote/controle-evolution), format vitrine (ADR 0054). Plan :
 * docs/refonte/specs/controle-evolution.md.
 *
 * Huit parties : l'énigme du parfumeur ; ce qu'il faut savoir ; l'anhydride d'acide ; le savon ; le catalyseur ; au laboratoire ;
 * au bac (PC 2017 N, 2010 R, 2025 N, puis une réponse écrite sur 2015 N) ; bilan.
 *
 * Les scènes : controle-evolution-scenes-{a,b}.js ; les données et les calculs : controle-evolution-outils.js. Aucun nombre affiché
 * n'est écrit à la main quand il se calcule : il vient du fichier -outils ou d'un sujet cité.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./controle-evolution-autrement";
import { lireNombre, proche } from "./exercices/nombre";
import { outilsCe, fr, N0, X_EQ, RESTE, OH_MAX, OH_ASSEZ, resteSoude, RDT, SAVON, RAP, TEB, B17, B10, B25, B15N } from "./controle-evolution-outils";
import { scenesA } from "./controle-evolution-scenes-a";
import { scenesB } from "./controle-evolution-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsCe(ctx);

scenesA(ctx, O);
scenesB(ctx, O);

const BEATS = [
  { name: 'L’énigme', court: 'Énigme' }, { name: 'Ce qu’il faut savoir', court: 'Savoir' }, { name: 'L’anhydride d’acide', court: 'Anhydride' },
  { name: 'Avec une base : le savon', court: 'Savon' }, { name: 'Le catalyseur', court: 'Catalyse' }, { name: 'Au laboratoire', court: 'Labo' },
  { name: 'Au bac', court: 'Au bac' }, { name: 'Bilan', court: 'Bilan' }];

/* ---------- raccourcis ---------- */
const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, juste: !!j, vrai: !!j })) });
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: x, ok, fb, indice })) });
// la figure-clé : un état complet, pour qu'aucune étape n'hérite d'une courbe d'avant
const EVO = (o = {}) => ({ jeu: 'controle', tit: '', sub: '', ac: 0, gh: 0, pal: 0, an: 0, ret: 0, hy: 0, sa: 0, b: OH_ASSEZ, res: 0, c2: 0, lect: 0, td: 0, fin: 0, ...o });
const SUJ = (jeu, sub, o = {}) => EVO({ jeu, tit: jeu === 'b17' ? 'Sujet PC 2017, normale' : 'Sujet PC 2025, normale', sub, ...o });
const md = (mode) => ({ mode, rv: 0 });
const sch = (jeu, ti = '', su = '') => ({ jeu, rv: 0, ti, su });
const REV = { reveal: [{ p: { rv: 1 }, d: 1000 }] };
const n1 = fr(N0, 2), ne = fr(X_EQ, 2);
const P = (x) => x.toFixed(0);

S.calc = {}; S.oh = 0; S.ohOk = false;

/* ---------- les calculs tapés ---------- */
const CALC = {
  rendement: {
    nom: '<i>r</i>', unite: '%', ex: '50', val: RDT.r, rel: .012, p: { rv: 1 },
    bon: `L’éthanol est limitant : au mieux, ${fr(RDT.nAl, 2)} mol d’ester. <i>r</i> = ${fr(RDT.nE, 3)} / ${fr(RDT.nAl, 2)} = <b>${P(RDT.r)} %</b>. La réaction est pourtant totale : l’ester qui manque a été perdu pendant la purification.`,
    pieges: [[RDT.rExces, 'Tu as divisé par l’anhydride, qui est <b>en excès</b>. Quel réactif s’épuise le premier ?'],
      [RDT.rTotal, 'Tu as divisé par le total des réactifs. On divise par l’ester qu’on aurait au mieux.'],
      [RDT.r / 100, 'C’est la fraction. Multiplie par 100 pour avoir un pourcentage.']],
    sinon: 'Ce n’est pas la bonne valeur. Combien d’ester aurait-on au mieux ? Divise par ce nombre.',
  },
  'savon-masse': {
    nom: '<i>m</i>(savon)', unite: 'g', ex: '50', val: SAVON.mS, rel: .015, p: { rv: 1 },
    bon: `<i>n</i>(corps gras) = ${fr(SAVON.m, 1)} / ${P(SAVON.M)} = ${fr(SAVON.n, 3)} mol. Chaque mole donne 3 mol de savon : ${fr(SAVON.nS, 3)} mol. <i>m</i> = ${fr(SAVON.nS, 3)} × ${P(SAVON.Ms)} ≈ <b>${P(SAVON.mS)} g</b>.`,
    pieges: [[SAVON.un, 'Tu as compté un seul ion de savon par corps gras. Combien de groupes ester porte la molécule ?'],
      [SAVON.tiers, 'Tu as divisé par trois. Une mole de corps gras donne <b>plus</b> d’une mole de savon.'],
      [SAVON.m, 'C’est la masse du corps gras. Le savon a une autre masse molaire : passe par les moles.']],
    sinon: 'Ce n’est pas la bonne valeur. Calcule les moles de corps gras, puis les moles de savon, puis la masse.',
  },
  'bac17-demi': {
    nom: '<i>t</i><sub>1/2</sub>', unite: 'min', ex: '20', val: B17.t1, rel: .13, p: { lect: 1, td: 1 },
    bon: `Le palier est à ${fr(B17.x1, 2)} mol. On cherche la moitié, ${fr(B17.x1 / 2, 2)} mol : la courbe (1) y passe vers <b>${P(B17.t1)} min</b>. Pour la courbe (2), la moitié est ${fr(B17.x2 / 2, 2)} mol, vers ${P(B17.t2)} min : la deuxième réaction est la plus rapide.`,
    pieges: [[B17.tmax / 2, 'Tu as pris la moitié de la durée du cadre. C’est l’<b>avancement</b> qu’on divise par deux.'],
      [B17.tFaux, `Tu as lu à ${fr(B17.x2 / 2, 2)} mol. C’est la moitié du palier de l’autre courbe.`],
      [B17.t2, 'C’est la valeur de la courbe (2). La première expérience est la courbe (1).']],
    sinon: 'Ce n’est pas la bonne valeur. Lis le palier de la courbe (1), prends sa moitié, puis descends sur l’axe du temps.',
  },
  'bac17-tau': {
    nom: 'τ<sub>1</sub>', unite: '', ex: '0,50', val: B17.tau1, rel: .03, p: { lect: 1 },
    bon: `τ<sub>1</sub> = ${fr(B17.x1, 2)} / ${fr(B17.n0, 2)} ≈ <b>${fr(B17.tau1, 2)}</b>. Pour la deuxième, τ<sub>2</sub> = ${fr(B17.x2, 2)} / ${fr(B17.n0, 2)} = ${P(B17.tau2)} : c’est elle qui est totale.`,
    pieges: [[B17.x1, 'C’est l’avancement final, en mol. Le taux le compare à l’avancement <b>maximal</b>.'],
      [100 * B17.tau1, 'La valeur est juste en pourcentage. Écris-la entre 0 et 1.'],
      [1, 'Un taux de 1 voudrait dire que tout l’éthanol a réagi. Le palier de la courbe (1) est-il à 0,30 mol ?'],
      [1 / B17.tau1, 'Le rapport est renversé : un taux d’avancement ne dépasse jamais 1.']],
    sinon: 'Ce n’est pas la bonne valeur. Divise l’avancement final par l’avancement maximal.',
  },
  'bac10-r2': {
    nom: '<i>r</i><sub>2</sub>', unite: '%', ex: '50', val: B10.r, rel: .012, p: { rv: 0 },
    bon: `<i>n</i>(ROH) = 13,8/138 = ${fr(B10.nAS, 3)} mol ; <i>n</i>(anhydride) = 1,08 × 19,0/102 = ${fr(B10.nAn, 3)} mol : ROH est limitant. <i>n</i>(AH) = 15,3/180 = ${fr(B10.nAH, 4)} mol, donc <i>r</i><sub>2</sub> = <b>${P(B10.r)} %</b>.`,
    pieges: [[B10.rExces, 'Tu as divisé par l’anhydride, qui est <b>en excès</b>. Compare les deux quantités de départ.'],
      [B10.rMasse, 'Tu as divisé des masses, et le résultat dépasse 100 %. Un rendement compare des <b>moles</b>.'],
      [B10.r / 100, 'C’est la fraction. Multiplie par 100 pour avoir un pourcentage.']],
    sinon: 'Ce n’est pas la bonne valeur. Calcule les trois quantités de matière, puis trouve le réactif limitant.',
  },
};

// dans ces retours tapés à la main, une valeur ne se sépare ni de son unité ni de son signe
const INS = (t) => t.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (mol|min|g)(?![a-zà-ÿ])/g, '$1\u00a0$2');
const UN = (t) => t.replace(/(\d) (mol|min|g|°C|%)(?![a-zà-ÿ])/g, '$1\u00a0$2');
for (const C of Object.values(CALC)) { C.bon = INS(C.bon); C.sinon = INS(C.sinon); C.pieges = C.pieges.map(([v, t]) => [v, INS(t)]); }

const CTL = {
  calc: {
    html: (st) => { const C = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${C.ex}">${C.unite ? `<span class="unite">${C.unite}</span>` : ''}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
    init(st) {
      const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, val: '' }), inp = $('#cin'), ok = $('#cok'), voir = $('#cvoir'), fb = $('#cfb'), sc = scenes[st.scene];
      const fini = () => { inp.placeholder = ''; inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, st.pre, C.p); sc.render(); ctx.majNav(); };
      if (c.ok) { inp.value = c.val; fb.innerHTML = C.bon; fini(); }
      inp.addEventListener('input', () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        const v = lireNombre(inp.value.replace(/\s*(mol|min|g|%)\.?\s*$/i, ''));
        if (!Number.isFinite(v)) { fb.innerHTML = `Écris un nombre, par exemple ${C.ex}.`; return; }
        if (proche(v, C.val, { rel: C.rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = `Oui. ${C.bon}`; fini(); $('#next').focus(); }
        else { const p = C.pieges.find(([x]) => proche(v, x, { rel: st.cle === 'bac17-demi' ? C.rel : Math.min(C.rel, .05) })); fb.innerHTML = `<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`; }
        ctx.voir(fb);
      };
      ok.addEventListener('click', tester);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener('click', () => { c.ok = true; ctx.memoriser(); fb.innerHTML = C.bon; fini(); ctx.voir(fb); $('#next').focus(); });
    },
  },
  soude: {
    html: () => `<div class="ctl"><label class="saisie"><span><i>n</i>(HO⁻)</span><input id="sl-b" type="range" min="0" max="${OH_MAX}" step="0.1" value="${S.oh}" aria-label="quantité d’ions hydroxyde versée, en moles"><output id="so-b" for="sl-b"></output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="plus-b">Ajoute 0,1 mol</button></div><p class="ctl-note" id="bfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.courbe, sl = $('#sl-b'), out = $('#so-b'), nt = $('#bfb');
      const maj = (v) => {
        S.oh = Math.round(10 * v) / 10; const r = resteSoude(S.oh);
        if (Math.abs(S.oh - N0) < 1e-6) S.ohOk = true;
        out.textContent = `${fr(S.oh, 1)} mol`;
        st.base.b = st.pre.b = S.oh; ctx.stop(); Object.assign(sc.p, st.pre, { b: S.oh }); sc.render();
        nt.innerHTML = S.ohOk ? `Il reste ${fr(r, 2)} mol d’ester. Il faut <b>${n1} mol</b> de HO⁻ pour ${n1} mol d’ester : HO⁻ est consommé, c’est un réactif.`
          : S.oh > N0 ? 'Il ne reste plus d’ester, mais tu as versé trop de HO⁻. Cherche la plus petite quantité qui suffit.' : `Il reste ${fr(r, 2)} mol d’ester.`;
        ctx.majNav();
      };
      sl.addEventListener('input', () => { maj(+sl.value); ctx.memoriser(); });
      $('#plus-b').addEventListener('click', () => { const v = S.oh >= OH_MAX - 1e-6 ? 0 : S.oh + 0.1; maj(v); sl.value = S.oh; ctx.memoriser(); });
      maj(S.oh);
    },
  },
};

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: 'reactif-pari', beat: 0, scene: 'courbe', set: EVO({ ac: 1, pal: 1, tit: 'Le ballon du parfumeur', sub: `${n1} mol de chaque réactif` }),
  text: [`Au chapitre d’avant, un parfumeur mélangeait ${n1} mol d’acide et ${n1} mol d’éthanol. Il s’arrêtait à ${ne} mol d’ester.`,
    'Maintenant, il veut transformer <b>tout</b> son éthanol, sans rien mettre en excès et sans retirer l’eau.',
    { t: 'Il a le droit de changer une seule chose. Il change…', fort: true }],
  pari: { tranche: 'anhydride-totale', ...BET([
    ['le catalyseur, pour un plus actif', 'Pari noté. La réponse arrive dans quelques étapes.'],
    ['l’acide, pour un autre réactif', 'Pari noté. La réponse arrive dans quelques étapes.', 1],
    ['la température, pour une plus haute', 'Pari noté. La réponse arrive dans quelques étapes.']]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: 'sav-limite', beat: 1, scene: 'courbe', set: EVO({ ac: 1, pal: 1, tit: 'La courbe du chapitre d’avant', sub: 'acide + alcool ⇄ ester + eau' }), sujet: 'pourquoi l’estérification est limitée',
  text: ['Avant de répondre, un rappel du chapitre d’avant.', `L’ester monte jusqu’à ${ne} mol, puis plus rien ne change. Il s’arrête là parce que…`],
  verifie: { ...VF([
    ['l’eau formée recoupe l’ester', true, 'Oui : au palier, l’eau défait autant d’ester que la réaction en forme.'],
    ['l’alcool est entièrement utilisé', false, `Il reste ${fr(RESTE, 2)} mol d’alcool, et autant d’acide. Ce n’est pas un manque de réactif.`, `${ne} mol d’alcool ont réagi sur ${n1} mol. En reste-t-il ?`],
    ['l’ester s’évapore à mesure', false, 'Dans un ballon fermé aussi, on trouve ce palier. L’ester n’est pas parti : il est défait.', 'La réaction a deux sens. Que fait le second ?']]),
    apres: { html: '<p class="small">Ce second sens est l’<b>hydrolyse</b>. C’est lui qui limite la réaction.</p>' } } },
{ cle: 'sav-base', beat: 1, scene: 'mol', set: md('base'), sujet: 'un acide carboxylique et une base forte',
  text: ['Second rappel. Dans une réaction acide-base, l’acide donne un H⁺ à la base.', 'CH₃–CO–OH + HO⁻ donne…'],
  verifie: { ...REV, ...VF([
    ['CH₃–CO–O⁻ + H₂O', true, 'Oui : l’acide perd un H⁺, et HO⁻ devient de l’eau.'],
    ['CH₃–CO–O⁻ + H₃O⁺', false, 'H₃O⁺ se forme quand l’eau reçoit le H⁺. Ici, c’est HO⁻ qui le reçoit.', 'Ajoute un H⁺ à HO⁻ : qu’obtiens-tu ?'],
    ['CH₃–CO–OH₂⁺ + O²⁻', false, 'Le H⁺ est parti dans le mauvais sens. C’est l’acide qui le donne.', 'Lequel des deux est l’acide ? C’est lui qui perd H⁺.']]),
    apres: { html: '<p class="small">CH₃–CO–O⁻ est l’ion éthanoate, un [[carboxylate|ion carboxylate]].</p>' } } },

/* ===== 2. l'anhydride d'acide ===== */
{ cle: 'anhydride-nom', beat: 2, scene: 'mol', set: md('nom'), sujet: 'nommer un anhydride',
  text: ['Prends deux molécules du même acide et retire-leur une molécule d’eau. Les deux restes se relient par un oxygène : c’est un <b>anhydride d’acide</b>.', 'Il garde le nom de l’acide. Celui-ci est…'],
  verifie: { ...REV, ...VF([
    ['l’anhydride propanoïque', true, 'Oui : chaque moitié a trois carbones, comme l’acide propanoïque.'],
    ['l’anhydride éthanoïque', false, 'Tu as oublié le carbone du groupe CO. Il compte dans le nom.', 'Compte les carbones d’une seule moitié, celui du CO compris.'],
    ['l’anhydride hexanoïque', false, 'Tu as compté les deux moitiés ensemble. Le nom vient d’un seul acide.', 'Le nom vient de l’acide de départ. Combien de carbones avait-il ?']]) } },
{ cle: 'anhydride-eq', beat: 2, scene: 'mol', set: md('anh'), sujet: 'l’équation anhydride + alcool',
  text: ['Voici l’anhydride éthanoïque et l’éthanol. Comme avant, l’alcool perd son H, en couleur.', 'Il se forme…'],
  verifie: { ...REV, ...VF([
    ['CH₃–CO–O–CH₂–CH₃ + CH₃–CO–OH', true, 'Oui : une moitié de l’anhydride fait l’ester, l’autre prend le H et redevient un acide.'],
    ['CH₃–CO–O–CH₂–CH₃ + H₂O', false, 'Il manque deux carbones à droite : la seconde moitié de l’anhydride a disparu.', 'Compte les carbones à gauche, puis à droite.'],
    ['2 CH₃–CO–O–CH₂–CH₃ + H₂O', false, 'Deux esters demandent deux molécules d’éthanol. Ici, il n’y en a qu’une.', 'Combien de groupes CH₂–CH₃ y a-t-il à gauche ?']]),
    apres: { html: '<p class="small">Compte les atomes : 6 carbones, 12 hydrogènes et 4 oxygènes de chaque côté.</p>' } } },
{ cle: 'anhydride-pari', beat: 2, scene: 'courbe', set: EVO({ ac: 1, gh: 1, pal: 1, tit: 'On remplace l’acide', sub: `${n1} mol de chaque réactif` }), sujet: 'jusqu’où va la réaction avec un anhydride',
  text: [`Le parfumeur mélange ${n1} mol d’anhydride éthanoïque et ${n1} mol d’éthanol. En tirets, sa courbe avec l’acide.`, 'La nouvelle courbe…'],
  pari: { apresScene: true, reveal: [{ p: { an: 1 }, d: 2400 }], ...BET([
    [`s’arrête aussi à ${ne} mol`, 'Pari noté. Regarde où la nouvelle courbe s’arrête.'],
    [`monte jusqu’à ${n1} mol`, 'Pari noté. Regarde où la nouvelle courbe s’arrête.', 1],
    [`dépasse ${n1} mol d’ester`, 'Pari noté. Regarde où la nouvelle courbe s’arrête.']]),
    apres: { html: `<p class="small">Tout l’éthanol est devenu de l’ester : ${n1} mol. Et la courbe monte bien plus vite qu’avec l’acide.</p>` } } },
{ cle: 'anhydride-totale', beat: 2, scene: 'courbe', set: EVO({ ac: 1, gh: 1, pal: 1, an: 1, tit: 'Deux réactifs, deux paliers', sub: 'avec l’acide, avec l’anhydride' }), sujet: 'pourquoi la réaction avec l’anhydride est totale',
  text: ['Regarde l’équation que tu viens d’écrire, puis cette figure.', 'Avec l’anhydride, la réaction va jusqu’au bout parce que…'],
  verifie: { reveal: [{ p: { ret: 1 }, d: 900 }], ...VF([
    ['il ne se forme pas d’eau', true, 'Oui : sans eau, rien ne recoupe l’ester. Il n’y a plus de retour.'],
    ['l’anhydride sert de catalyseur', false, 'L’anhydride est consommé : c’est un réactif. Et un catalyseur ne change pas le palier.', 'Un catalyseur a-t-il déjà fait monter un palier ?'],
    ['la réaction est très rapide', false, 'Rapide dit <b>quand</b> on arrive, pas <b>où</b> l’on s’arrête. Avec un catalyseur, on allait vite aussi, vers le même palier.', 'Qu’est-ce qui défaisait l’ester, au chapitre d’avant ? Est-ce encore là ?']]),
    apres: { html: '<p><b>Anhydride + alcool → ester + acide : une réaction rapide et totale.</b></p><p class="small">On l’écrit avec une flèche simple. Voilà la réponse à l’énigme : le parfumeur change de réactif. Un catalyseur ou la chaleur l’auraient seulement fait arriver plus tôt.</p>' } } },
{ cle: 'rendement', beat: 2, scene: 'carte', set: md('rdt'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'un rendement avec un réactif en excès',
  text: [`On fait réagir ${fr(RDT.nAl, 2)} mol d’éthanol et ${fr(RDT.nAn, 2)} mol d’anhydride. Après purification, on pèse l’ester : ${fr(RDT.nE, 3)} mol.`, 'Calcule le [[rendement]] <i>r</i>.'] },

/* ===== 3. avec une base : le savon ===== */
{ cle: 'base-pari', beat: 3, scene: 'courbe', set: EVO({ hy: 1, pal: 1, tit: 'On part de l’ester', sub: `${n1} mol au départ` }), sujet: 'jusqu’où va l’hydrolyse avec une base',
  text: [`On part de ${n1} mol d’ester. Avec ${n1} mol d’eau, un tiers seulement réagit : c’est la courbe en tirets.`, 'On remplace l’eau par une solution de soude, avec assez d’ions HO⁻. L’ester…'],
  pari: { apresScene: true, reveal: [{ p: { sa: 1 }, d: 2400 }], ...BET([
    ['perd encore un tiers, pas plus', 'Pari noté. Regarde où descend la nouvelle courbe.'],
    ['disparaît entièrement', 'Pari noté. Regarde où descend la nouvelle courbe.', 1],
    ['ne réagit plus du tout', 'Pari noté. Regarde où descend la nouvelle courbe.']]),
    apres: { html: '<p class="small">L’ester a disparu. Cette hydrolyse par une base s’appelle la <b>saponification</b>. Reste à comprendre pourquoi elle va au bout.</p>' } } },
{ cle: 'sapo-eq', beat: 3, scene: 'mol', set: md('sapo'), sujet: 'l’équation d’une hydrolyse basique',
  text: ['PC 2025, rattrapage, 3-1 : « Écrire, en utilisant les formules semi-développées, l’équation de la réaction associée à l’hydrolyse basique de l’éthanoate d’éthyle. » (0,5 pt)', 'À droite de la flèche, on écrit…'],
  verifie: { ...REV, ...VF([
    ['CH₃–CO–O⁻ + CH₃–CH₂–OH', true, 'Oui : l’ion éthanoate et l’éthanol.'],
    ['CH₃–CO–OH + CH₃–CH₂–OH', false, 'La charge a disparu : il y a un moins à gauche, il en faut un à droite. Dans la soude, l’acide ne reste pas un acide.', 'Compte les charges de chaque côté de la flèche.'],
    ['CH₃–CO–OH + CH₃–CH₂–O⁻', false, 'Le H⁺ est du mauvais côté. Entre l’acide et l’alcool, c’est l’acide qui le perd.', 'Lequel donne son H⁺ : un acide carboxylique, ou un alcool ?']]) } },
{ cle: 'sapo-totale', beat: 3, scene: 'mol', set: md('retour'), sujet: 'pourquoi la saponification est totale',
  text: ['Voici ce que contient le ballon à la fin. Pour refaire l’ester, il faudrait un acide et un alcool.', 'Il manque…'],
  verifie: { ...REV, ...VF([
    ['l’acide éthanoïque', true, 'Oui : HO⁻ l’a transformé en ion éthanoate, et cet ion ne réagit pas avec l’alcool.'],
    ['l’éthanol', false, 'L’éthanol est bien là : c’est le second produit de la réaction.', 'Lis les deux formules de la figure : laquelle est un alcool ?'],
    ['l’ion éthanoate', false, 'L’ion éthanoate est là. Mais ce n’est pas un acide : il a déjà perdu son H⁺.', 'De quoi part une estérification ? Cherche ce réactif dans le ballon.']]),
    apres: { html: '<p><b>Pas de retour possible : la saponification est totale.</b></p><p class="small">C’est la même idée qu’avec l’anhydride. On écrit une flèche simple. On chauffe souvent, pour aller plus vite.</p>' } } },
{ cle: 'soude-curseur', beat: 3, scene: 'courbe', set: EVO({ sa: 1, res: 1, b: 0, tit: 'Verse de la soude', sub: `sur ${n1} mol d’ester` }), ctl: 'soude', needLabel: 'Trouve la quantité',
  text: [`Tu as ${n1} mol d’ester. Règle la quantité d’ions HO⁻ que tu verses.`, 'Trouve la plus petite quantité qui fait disparaître tout l’ester.'] },
{ cle: 'triglyceride', beat: 3, scene: 'mol', set: md('tri'), sujet: 'combien de HO⁻ pour un corps gras',
  text: ['L’huile et le beurre contiennent des <b>corps gras</b>. En voici un. La soude coupe chacun de ses groupes ester.', 'Pour saponifier 1 mol de ce corps gras, il faut…'],
  verifie: { ...REV, ...VF([
    ['3 mol de HO⁻', true, 'Oui : un HO⁻ par groupe ester.'],
    ['1 mol de HO⁻', false, 'Cela ne couperait qu’un seul groupe ester de chaque molécule.', 'Compte les groupes –O–CO– de la figure.'],
    ['6 mol de HO⁻', false, 'Un groupe ester ne prend qu’un HO⁻, pas deux.', 'Dans l’équation d’avant, combien de HO⁻ pour un groupe ester ?']]),
    apres: { html: '<p class="small">Corps gras + 3 HO⁻ → 3 R–CO–O⁻ + glycérol, un alcool à trois groupes OH. Avec Na⁺, ces ions R–CO–O⁻ sont le <b>savon</b>. En SVT, le cadre ne cite pas les corps gras : retiens surtout l’ion.</p>' } } },
{ cle: 'savon-masse', beat: 3, scene: 'carte', set: md('masse'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'la masse maximale de savon',
  text: [`On saponifie ${fr(SAVON.m, 1)} g de corps gras avec un excès de soude.`, 'Calcule la masse maximale de savon.'] },
{ cle: 'tete-queue', beat: 3, scene: 'schema', set: sch('savon', 'Un ion du savon'), sujet: 'partie hydrophile, partie hydrophobe',
  text: ['L’eau attire les ions. Elle n’attire pas les longues chaînes de carbone.', '[[hydrophile|Hydrophile]] veut dire « qui aime l’eau ». La partie hydrophile de cet ion est…'],
  verifie: { ...REV, ...VF([
    ['le groupe –CO–O⁻', true, 'Oui : c’est lui qui porte la charge, et l’eau attire les charges.'],
    ['la chaîne CH₃–(CH₂)₁₄–', false, 'Cette longue chaîne ne porte aucune charge : l’eau ne l’attire pas.', 'Où est la charge ?'],
    ['l’ion tout entier', false, 'Seul un bout porte la charge. Le reste est une longue chaîne de carbones.', 'La chaîne de carbones est-elle attirée par l’eau ?']]),
    apres: { html: '<p class="small">Ce bout s’appelle la <b>tête</b>. La chaîne, ou queue, est [[hydrophobe]] : elle fuit l’eau.</p>' } } },
{ cle: 'micelle-pari', beat: 3, scene: 'schema', set: sch('goutte', 'De l’huile dans l’eau savonneuse'), sujet: 'comment le savon enlève une tache',
  text: ['Une tache d’huile ne part pas à l’eau seule. On ajoute du savon.', 'Autour de la goutte d’huile, chaque ion se place…'],
  pari: { apresScene: true, reveal: [{ p: { rv: 1 }, d: 1600 }], ...BET([
    ['la tête dans l’huile, la chaîne dans l’eau', 'Pari noté. Regarde comment les ions se tournent.'],
    ['la chaîne dans l’huile, la tête dans l’eau', 'Pari noté. Regarde comment les ions se tournent.', 1],
    ['tout entier dans l’eau, loin de l’huile', 'Pari noté. Regarde comment les ions se tournent.']]),
    apres: { html: '<p class="small">La chaîne fuit l’eau et se mêle à l’huile ; la tête, la partie ronde, reste dans l’eau. La goutte, entourée de têtes, part avec l’eau de rinçage.</p>' } } },
{ cle: 'rappel', beat: 3, scene: 'carte', set: md('rappel'), d: 1, sujet: 'ce qui reste après une saponification',
  text: ['Pause. Sans relire la leçon, prends une feuille.', `On chauffe ${fr(RAP.ester, 2)} mol d’éthanoate d’éthyle avec une solution qui contient ${fr(RAP.oh, 2)} mol de HO⁻. Quand plus rien ne change, il reste…`],
  verifie: { fixe: true, ...REV, ...VF([
    [`${fr(RAP.tiers, 2)} mol d’ester`, false, 'Tu as arrêté la réaction aux deux tiers. Ce palier est celui de l’acide avec l’alcool.', 'Cette réaction a-t-elle un sens de retour ?'],
    [`${fr(RAP.reste, 2)} mol d’ester`, true, `Oui : HO⁻ est limitant. ${fr(RAP.ester, 2)} − ${fr(RAP.oh, 2)} = ${fr(RAP.reste, 2)} mol.`],
    ['plus du tout d’ester', false, 'La réaction est totale, mais elle s’arrête quand un réactif est épuisé. Il n’y a pas assez de HO⁻.', 'Lequel des deux réactifs s’épuise le premier ?']]) } },

/* ===== 4. le catalyseur ===== */
{ cle: 'briquet-pari', beat: 4, scene: 'schema', set: sch('briquet', 'Un briquet de 1823'), sujet: 'ce que devient un catalyseur',
  text: ['En 1823, Döbereiner envoie un jet d’hydrogène sur de la mousse de platine, dans l’air. L’hydrogène s’enflamme, sans étincelle.', 'Après des centaines d’allumages, la masse de platine…'],
  pari: { apresScene: true, ...REV, ...BET([
    ['a diminué', 'Pari noté. Regarde la masse.'],
    ['est la même', 'Pari noté. Regarde la masse.', 1],
    ['a augmenté', 'Pari noté. Regarde la masse.']]),
    apres: { html: '<p class="small">Le platine est un [[catalyseur]] : il accélère la réaction, et on le retrouve à la fin. Il n’est donc ni un réactif, ni un produit : on l’écrit <b>au-dessus de la flèche</b>.</p>' } } },
{ cle: 'cat-double', beat: 4, scene: 'courbe', set: EVO({ jeu: 'doses', tit: 'L’acide avec l’éthanol, catalysés', sub: 'une dose, puis deux' }), sujet: 'doubler la dose de catalyseur',
  text: [`Retour à l’acide et à l’éthanol, ${n1} mol de chaque. En tirets : avec quelques gouttes d’acide sulfurique.`, 'On met deux fois plus d’acide sulfurique. Ce qui change, c’est…'],
  verifie: { reveal: [{ p: { c2: 1 }, d: 2400 }], ...VF([
    ['la durée seulement', true, `Oui : on arrive un peu plus tôt, toujours à ${ne} mol.`],
    ['le palier seulement', false, 'Le catalyseur accélère les deux sens autant l’un que l’autre : le palier ne bouge pas.', 'Au chapitre d’avant, le catalyseur avait-il déplacé le palier ?'],
    ['la durée et le palier', false, 'La durée, oui. Mais le palier dépend de <i>K</i>, et un catalyseur ne change pas <i>K</i>.', 'Quelle grandeur fixe la hauteur du palier ? La dose la change-t-elle ?']]) } },
{ cle: 'selectif-pari', beat: 4, scene: 'schema', set: sch('selectif', 'Un réactif, deux réactions possibles'), sujet: 'le rôle sélectif du catalyseur',
  text: ['L’éthanol chaud peut réagir de deux façons. Sur de l’alumine, il donne surtout de l’éthène et de l’eau.', 'On remplace l’alumine par du cuivre. On obtient surtout…'],
  pari: { apresScene: true, ...REV, ...BET([
    ['encore de l’éthène, mais plus vite', 'Pari noté. Regarde quelle flèche grossit.'],
    ['l’autre produit, l’éthanal', 'Pari noté. Regarde quelle flèche grossit.', 1],
    ['autant de l’un que de l’autre', 'Pari noté. Regarde quelle flèche grossit.']]),
    apres: { html: '<p><b>Un catalyseur choisit quelle réaction il accélère : il est sélectif.</b></p><p class="small">En SVT, tu connais déjà des catalyseurs très sélectifs : les enzymes.</p>' } } },

/* ===== 5. au laboratoire ===== */
{ cle: 'reflux-pari', beat: 5, scene: 'schema', set: sch('reflux', 'Une heure d’ébullition'), sujet: 'pourquoi un chauffage à reflux',
  text: ['Une estérification est lente à froid. On veut faire bouillir le mélange pendant une heure, mais le ballon ouvert se vide en vapeurs.', 'Pour garder tout le mélange, on va…'],
  pari: { apresScene: true, ...REV, ...BET([
    ['boucher le ballon', 'Pari noté. Regarde le montage du chimiste.'],
    ['refroidir les vapeurs', 'Pari noté. Regarde le montage du chimiste.', 1],
    ['chauffer plus fort', 'Pari noté. Regarde le montage du chimiste.']]),
    apres: { html: '<p class="small">Les vapeurs touchent le [[refrigerant|réfrigérant]] froid, redeviennent liquides et retombent. Bouché, le ballon pourrait éclater : la pression monte.</p><p><b>Le chauffage à reflux accélère la réaction sans perdre de matière.</b></p><p class="small">Quelques grains de pierre ponce, dans le ballon, rendent l’ébullition régulière.</p>' } } },
{ cle: 'reflux-eau', beat: 5, scene: 'schema', set: sch('refluxEau', 'Le même montage'), sujet: 'le rôle du réfrigérant',
  text: ['Un élève monte le tout, mais il oublie d’ouvrir l’eau froide du réfrigérant. Le mélange bout.', 'Que se passe-t-il ?'],
  verifie: { ...REV, ...VF([
    ['les vapeurs sortent par le haut', true, 'Oui : sans eau froide, rien ne les rend liquides. Le ballon se vide.'],
    ['la pression monte dans le ballon', false, 'Le montage est ouvert en haut : les vapeurs peuvent sortir. La pression ne monte pas.', 'Le haut du réfrigérant est-il fermé ?'],
    ['le mélange cesse de bouillir', false, 'C’est le chauffe-ballon qui fait bouillir. L’eau du réfrigérant ne touche pas le mélange.', 'Quelle partie du montage chauffe le mélange ?']]),
    apres: { html: '<p class="small">PC 2017, normale, 2.1 : « Quel est l’intérêt d’un chauffage à reflux ? » (0,5) Rédigé : « Il accélère la réaction. Les vapeurs condensées retombent : on ne perd ni réactif ni produit. »</p>' } } },
{ cle: 'montage-choix', beat: 5, scene: 'schema', set: sch('montages', 'Deux montages'), sujet: 'choisir un montage pour séparer deux liquides',
  text: [`Après la réaction, on a deux liquides mélangés : l’ester bout à ${TEB.ester} °C, l’acide à ${TEB.acide} °C. On veut les séparer.`, 'On choisit…'],
  verifie: { ...REV, ...VF([
    [`B : l’ester arrive d’abord`, true, `Oui : le plus facile à vaporiser, à ${TEB.ester} °C, monte le premier et part dans le récipient.`],
    [`B : l’acide arrive d’abord`, false, `L’acide ne bout qu’à ${TEB.acide} °C. L’ester s’est vaporisé bien avant.`, 'En chauffant peu à peu, quelle température atteint-on en premier ?'],
    [`A : l’ester reste en haut`, false, 'Dans le montage A, tout retombe dans le ballon : on ne sépare rien.', 'Suis les flèches du montage A : où finissent les vapeurs ?']]),
    apres: { html: '<p class="small">Le montage B est une <b>distillation fractionnée</b> : elle sépare des liquides qui ne bouillent pas à la même température. Le montage A est le reflux.</p>' } } },
{ cle: 'cristalliser', beat: 5, scene: 'schema', set: sch('cristaux', 'Purifier un solide'), sujet: 'la cristallisation',
  text: ['Parfois le produit est un solide, mêlé à un peu d’impuretés. Dans un liquide bien choisi, le nôtre se dissout très bien à chaud, et presque pas à froid. Ses impuretés, elles, restent dissoutes.', 'Pour le purifier, on va…'],
  verifie: { ...REV, ...VF([
    ['dissoudre à chaud, puis refroidir', true, 'Oui : à froid, il ne peut plus rester dissous. Il forme des cristaux, sans les impuretés.'],
    ['dissoudre à froid, puis chauffer', false, 'À froid, il ne se dissout presque pas. Et en chauffant, il se dissoudrait au lieu de cristalliser.', 'À quelle température ce solide se dissout-il bien ?'],
    ['chauffer à sec, puis refroidir', false, 'Sans liquide, les impuretés n’ont nulle part où aller : elles restent dans le solide.', 'Où les impuretés doivent-elles rester à la fin ?']]),
    apres: { html: '<p class="small">Cette méthode s’appelle la <b>cristallisation</b>.</p>' } } },
{ cle: 'filtrer', beat: 5, scene: 'schema', set: sch('filtre', 'La filtration sous vide'), sujet: 'à quoi sert la filtration sous vide',
  text: ['Les cristaux baignent encore dans le liquide froid. Sous le filtre, on aspire l’air : c’est la <b>filtration sous vide</b>.', 'Par rapport à un filtre ordinaire, on gagne…'],
  verifie: { ...REV, ...VF([
    ['du temps, et des cristaux plus secs', true, 'Oui : l’air aspiré entraîne le liquide à travers le filtre.'],
    ['du temps, et des cristaux plus gros', false, 'La taille des cristaux est déjà fixée. Aspirer ne les fait pas grossir.', 'Qu’est-ce qui traverse le filtre quand on aspire ?'],
    ['du temps, et un liquide bien pur', false, 'Le liquide emporte les impuretés dissoutes. C’est le solide qu’on veut pur.', 'Où sont passées les impuretés, à l’étape d’avant ?']]) } },
{ cle: 'protocole', beat: 5, scene: 'schema', set: sch('protocole', 'Préparer un ester solide'), sujet: 'justifier l’ordre d’un protocole',
  text: ['Un élève prépare un ester solide avec ce protocole. À la fin, il n’a presque rien sur son filtre.', 'Pourquoi ?'],
  verifie: { ...REV, ...VF([
    ['il a filtré avant de refroidir', true, 'Oui : à chaud, l’ester est encore dissous. Il a traversé le filtre avec le liquide.'],
    ['il a chauffé avant de filtrer', false, 'Il faut bien chauffer d’abord : c’est là que l’ester se forme.', 'À quelle étape l’ester devient-il un solide ?'],
    ['il a refroidi après avoir chauffé', false, 'Refroidir après avoir chauffé est juste : c’est le froid qui forme les cristaux. Regarde ce qu’il a fait entre les deux.', 'Que contient le ballon quand il filtre : des cristaux, ou un liquide ?']]),
    apres: { html: '<p class="small">Chaque étape a sa raison : le reflux forme l’ester, le froid le rend solide, le filtre le recueille.</p>' } } },
{ cle: 'securite', beat: 5, scene: 'schema', set: sch('diluer', 'Diluer de la soude concentrée'), sujet: 'les règles de sécurité avec la soude',
  text: ['La soude concentrée est corrosive : on porte des gants et des lunettes. Mêlée à l’eau, elle chauffe fort et peut éclabousser.', 'Pour la diluer sans danger, on verse…'],
  verifie: { ...REV, ...VF([
    ['la soude, peu à peu, dans l’eau', true, 'Oui : la grande quantité d’eau absorbe la chaleur.'],
    ['l’eau, peu à peu, dans la soude', false, 'Le peu d’eau versé chaufferait d’un coup, et la soude pourrait éclabousser.', 'Où la chaleur se répartit-elle le mieux : dans un peu d’eau, ou dans beaucoup ?'],
    ['les deux, d’un seul coup, ensemble', false, 'Toute la chaleur sortirait en même temps. On verse peu à peu.', 'Vaut-il mieux dégager la chaleur d’un coup, ou petit à petit ?']]) } },

/* ===== 6. au bac ===== */
{ cle: 'bac17-demi', beat: 6, scene: 'courbe', set: SUJ('b17', 'deux expériences'), ctl: 'calc', needLabel: 'Lis d’abord', sujet: 'lire un temps de demi-réaction',
  text: ['2.2 : « Déterminer pour chaque expérience, la valeur du temps de demi-réaction <i>t</i><sub>1/2</sub>. En déduire la réaction la plus rapide. » (0,75)', 'Commence par la première expérience, courbe (1).'],
  html: () => '<p class="small">Courbe (1) : acide butanoïque et éthanol, avec un catalyseur. Courbe (2) : anhydride butanoïque et éthanol. 0,3 mol de chaque réactif, à reflux.</p>' },
{ cle: 'bac17-tau', beat: 6, scene: 'courbe', set: SUJ('b17', 'deux expériences', { lect: 1 }), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'le taux d’avancement final',
  text: ['2.3 : « Déterminer pour chaque expérience, le taux d’avancement final de la réaction. En déduire laquelle des deux réactions chimiques est totale. » (0,75)', `On part de ${fr(B17.n0, 1)} mol de chaque réactif. Calcule le taux de la première expérience.`] },
{ cle: 'bac17-eq', beat: 6, scene: 'mol', set: md('b17'), sujet: 'l’équation d’un anhydride au bac',
  text: ['2.4 : « En utilisant les formules semi-développées, écrire l’équation de la réaction chimique qui se produit lors de la deuxième expérience. » (0,75)', 'Pour aller vite, on note R = CH₃–CH₂–CH₂. On complète par…'],
  verifie: { ...REV, ...VF([
    ['→ R–CO–O–CH₂–CH₃ + R–CO–OH', true, 'Oui : un ester, un acide, et une flèche simple.'],
    ['⇄ R–CO–O–CH₂–CH₃ + R–CO–OH', false, 'Les produits sont justes, pas la flèche. La courbe (2) monte jusqu’à 0,30 mol : le taux de cette réaction vaut 1.', 'Cette réaction est-elle limitée ou totale ?'],
    ['→ R–CO–O–CH₂–CH₃ + H₂O', false, 'La seconde moitié de l’anhydride a disparu : compte les groupes R.', 'Combien de groupes R à gauche ? Et à droite ?']]),
    apres: { html: '<p class="small">Sur ta copie, écris les formules entières : CH₃–CH₂–CH₂–CO–O–CO–CH₂–CH₂–CH₃ + CH₃–CH₂–OH → CH₃–CH₂–CH₂–CO–O–CH₂–CH₃ + CH₃–CH₂–CH₂–CO–OH.</p>' } } },
{ cle: 'bac10-r2', beat: 6, scene: 'carte', set: md('b10'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'un rendement à partir de masses et d’un volume',
  text: ['PC 2010, rattrapage : deux groupes préparent de l’aspirine. Le deuxième utilise l’anhydride éthanoïque.', '« Trouver le rendement <i>r</i><sub>2</sub> de cette transformation en se basant sur le tableau descriptif. » (0,75 pt)'],
  html: () => '<p class="small">Texte français : une traduction de professeurs, pas l’édition du ministère.</p>' },
{ cle: 'bac10-choix', beat: 6, scene: 'carte', set: md('b10'), sujet: 'choisir une synthèse et le justifier',
  text: [`Le premier groupe avait pris l’acide éthanoïque : il trouve <i>r</i><sub>1</sub> ≈ ${fr(B10.r1, 1)} %. Le deuxième trouve ${P(B10.r)} %.`, '1-3 : « Déterminer l’expérience la plus adéquate à la synthèse commerciale de l’aspirine, justifier votre réponse. » (0,5 pt)', 'La bonne justification :'],
  verifie: { ...VF([
    ['la deuxième : rapide et totale', true, `Oui : un anhydride réagit vite, et jusqu’au bout. Les ${P(100 - B10.r)} % qui manquent sont des pertes, pas une réaction qui s’arrête.`],
    ['la première : lente donc complète', false, 'Lente ne veut pas dire complète : avec l’acide, la réaction est limitée.', 'Compare les deux rendements.'],
    ['les deux : même catalyseur utilisé', false, 'Le catalyseur est le même, mais il ne fixe pas le rendement. Le réactif a changé.', 'Qu’est-ce qui diffère entre les deux expériences ?']]) } },
{ cle: 'bac25-vf', beat: 6, scene: 'courbe', set: SUJ('b25', 'trois expériences'), sujet: 'avancement final et conditions expérimentales',
  text: ['2-3 : « Répondre, en justifiant, par vrai ou faux à l’affirmation suivante: "La valeur de l’avancement final <i>x</i><sub>f</sub> de la réaction sera la même pour les trois conditions expérimentales". » (0,75 pt)'],
  html: () => '<p class="small">Le même mélange trois fois : (1) à θ₁ ; (2) à θ₂, plus haute ; (3) à θ₂, avec un catalyseur.</p>',
  verifie: { reveal: [{ p: { fin: 1 }, d: 900 }], ...VF([
    ['vrai : seule la durée change', true, 'Oui : ni le catalyseur ni, pour cette réaction, la température ne déplacent le palier.'],
    ['faux : trois hauteurs finales', false, 'Les courbes (b) et (c) sont coupées par le cadre : elles montent encore. Ce ne sont pas des paliers.', 'Au bord droit, chaque courbe est-elle devenue plate ?'],
    ['faux : (3) donnera plus d’ester', false, 'Le catalyseur fait arriver plus tôt, au même palier.', 'Qu’a changé la double dose de catalyseur : la durée, ou le palier ?']]),
    apres: { html: '<p class="small">Rédigé : « Vrai. Les quantités de départ sont les mêmes. La température et le catalyseur changent la vitesse. <i>K</i> ne dépend pas du catalyseur, et presque pas de la température pour une estérification : <i>x</i><sub>f</sub> est le même. » Sur la figure, (a) est l’expérience (3), (b) la (2), (c) la (1).</p>' } } },
{ cle: 'bac-redige', beat: 6, scene: 'carte', set: md('b15'), sujet: 'rendement et changement de réactif, rédigés',
  text: ['PC 2015, normale. « On obtient à la fin de la réaction une quantité de masse <i>m</i><sub>e</sub> = 2,25 g de benzoate d’éthyle. Calculer le rendement de cette réaction. » (1 pt)',
    '« Pour améliorer le rendement de synthèse de benzoate d’éthyle, on remplace l’acide benzoïque par un autre réactif. Donner le nom de ce réactif et écrire da formule semi-développée. » (0,5 pt)'],
  redige: { sur: 1.5, consigne: 'Prends une feuille et réponds aux deux questions. Ensuite, on compare. Les données sont sur la carte ; « da » est une coquille du sujet.',
    indices: ['Pour le rendement, compare d’abord les quantités des deux réactifs. Un volume donne une masse avec ρ.', 'Pour le réactif, pense à ce que le parfumeur a changé.'],
    lignes: [
      { t: `J’ai 2,44/122 = 2,00·10⁻² mol d’acide et 0,78 × 10/46 = ${fr(B15N.nB, 2)} mol d’éthanol, et j’ai écrit que l’acide est limitant.`, p: 0.5 },
      { t: `J’ai la masse maximale d’ester : 2,00·10⁻² × 150 = ${fr(B15N.mMax, 2)} g.`, p: 0.25 },
      { t: `J’ai la valeur : <i>r</i> = 2,25/3,00 = ${P(B15N.r)} %.`, p: 0.25 },
      { t: 'J’ai nommé l’anhydride benzoïque.', p: 0.25 },
      { t: 'J’ai écrit sa formule : C₆H₅–CO–O–CO–C₆H₅.', p: 0.25 }],
    note: 'Le sujet compte 1 point pour le rendement et 0,5 point pour le réactif. Le partage ligne par ligne est le nôtre. Un calcul mené en moles compte autant qu’un calcul en masses.' } },

/* ===== 7. bilan ===== */
{ cle: 'retour', beat: 7, scene: 'carte', set: md('retour'), sujet: 'choisir le réactif qui mène au bout',
  text: [`Dernière question. Un laboratoire a ${n1} mol d’un ester rare et veut en récupérer tout l’alcool.`, 'Il fait réagir l’ester avec…'],
  verifie: { ...VF([
    ['assez de soude, chauffée à reflux', true, 'Oui : la saponification est totale. L’ester disparaît, tout l’alcool est libéré.'],
    ['de l’eau et de l’acide sulfurique', false, 'Avec l’eau, l’hydrolyse est limitée. Le catalyseur fait arriver plus tôt au même palier.', 'Le catalyseur change-t-il l’endroit où l’hydrolyse s’arrête ?'],
    ['de l’eau, chauffée à reflux', false, 'Le reflux fait gagner du temps, sans pertes. Mais avec l’eau, l’hydrolyse reste limitée.', 'Quand l’eau coupe l’ester, l’acide formé peut-il encore refaire de l’ester ?']]),
    apres: { html: '<p class="small">La même idée, dans les deux sens : pour aller au bout, on choisit un réactif qui empêche le retour.</p>' } } },
{ cle: 'fin', beat: 7, scene: 'end', seq: [{ p: { n: 7 }, d: 3600, w: 300 }],
  text: ['Fin de la leçon. Tu sais maintenant accélérer une réaction, et tu sais la mener au bout.'],
  html: () => profileHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  carboxylate: { t: 'ion carboxylate', d: 'Un acide carboxylique qui a perdu son H⁺ : R–CO–O⁻. Il ne réagit pas avec un alcool.' },
  rendement: { t: 'rendement', d: 'La quantité obtenue, divisée par la quantité qu’on obtiendrait si la réaction était totale et sans pertes. On le donne souvent en pourcentage.' },
  hydrophile: { t: 'hydrophile', d: 'Attiré par l’eau.' },
  hydrophobe: { t: 'hydrophobe', d: 'Qui fuit l’eau. Une longue chaîne de carbones est hydrophobe.' },
  catalyseur: { t: 'catalyseur', d: 'Une espèce qui accélère une réaction et qu’on retrouve à la fin. Elle ne figure pas dans le bilan.' },
  refrigerant: { t: 'réfrigérant', d: 'Un tube entouré d’eau froide. Les vapeurs qui le touchent redeviennent liquides.' },
};

/* ---------- la fin ---------- */
const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return !st || j == null ? null : !!st.pari.opts[j].juste; };
function profileHTML() {
  const { phrase } = ctx.bilan();
  const Q = [
    [ctx.juste('anhydride-eq'), 'l’anhydride donne un ester et un acide, pas d’eau', 'l’exercice 1'],
    [ctx.juste('sapo-totale'), 'la saponification est totale', 'l’exercice 2'],
    [ctx.juste('tete-queue'), 'la tête aime l’eau, la chaîne la fuit', 'l’exercice 5'],
    [ctx.juste('cat-double'), 'un catalyseur ne déplace pas le palier', 'l’exercice 6'],
    [ctx.juste('montage-choix'), 'à chaque montage son usage', 'l’exercice 8']];
  const rows = Q.map(([ok, t, exo]) => `<li class="${ok === true ? 'ok' : ok === false ? 'ko' : ''}">${ok === true ? '✓' : ok === false ? '✗' : '·'} ${t}${ok === false ? ` : refais ${exo}` : ''}</li>`).join('');
  const bets = [];
  const b1 = bet('reactif-pari'); if (b1 != null) bets.push(b1 ? 'à l’énigme, tu avais choisi de changer de réactif' : 'à l’énigme, tu avais choisi un geste qui fait seulement gagner du temps');
  const b2 = bet('base-pari'); if (b2 != null) bets.push(b2 ? 'tu avais prévu que la soude ferait disparaître l’ester' : 'la soude t’a surpris');
  const b3 = bet('micelle-pari'); if (b3 != null) bets.push(b3 ? 'tu avais bien tourné les ions du savon' : 'tu avais tourné les ions du savon autrement');
  return `<p class="res">${phrase}</p><a class="lien-exos" href="/pilote/controle-evolution/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><div class="pari-k">Les pièges</div><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(' ; ')}.</p>` : ''}<div class="next"><div class="pari-k">Dans les exercices</div><ol><li>Un anhydride et un alcool.</li><li>Un ester et une base.</li><li>Du corps gras au savon.</li><li>Calculer un rendement.</li><li>Un ion du savon.</li><li>Ce que change un geste.</li><li>Lire deux courbes.</li><li>Choisir une technique.</li></ol></div></details>`;
}

STEPS.forEach((st) => {
  // un nombre ne se sépare pas de son unité en fin de ligne (les options gardent leur texte : le catalogue les cite)
  if (Array.isArray(st.text)) st.text = st.text.map((t) => (typeof t === 'string' ? UN(t) : t));
  [st.verifie, st.pari].forEach((v) => v && (v.opts || []).forEach((o) => { if (typeof o.fb === 'string') o.fb = UN(o.fb); }));
  if (st.redige) st.redige.lignes.forEach((l) => { l.t = UN(l.t); });
  if (typeof st.html === 'function' && st.cle !== 'fin') { const h = st.html; st.html = () => INS(h()); }
  if (st.ctl === 'calc') { st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); st.etats = [{ p: CALC[st.cle].p }]; }
  if (st.ctl === 'soude') { st.need = () => S.ohOk; st.etats = [{ p: { b: 0.1 } }, { p: { b: 0.7 } }, { p: { b: OH_MAX } }]; }
});

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  etat: () => ({ calc: S.calc, oh: S.oh, ohOk: S.ohOk }),
  retablir(o) { S.calc = o.calc || {}; S.oh = Number.isFinite(o.oh) ? o.oh : 0; S.ohOk = !!o.ohOk; },
  reset() { S.calc = {}; S.oh = 0; S.ohOk = false; },
  plain: (s) => s.replace(/⇄/g, ' double flèche ').replace(/ ?%/g, ' pour cent').replace(/–/g, ' ').replace(/₁₄/g, ' 14').replace(/₂/g, ' 2').replace(/₃/g, ' 3').replace(/→/g, ' flèche ').replace(/⁻/g, ' moins').replace(/⁺/g, ' plus'),
  quitter() {}, demonter() {},
};
});
}
