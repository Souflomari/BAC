/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Estérification et hydrolyse » (route /pilote/esterification), format vitrine (ADR 0054). Plan :
 * docs/refonte/specs/esterification.md.
 *
 * Huit parties : l'énigme du parfumeur ; ce qu'il faut savoir ; la réaction ; lente et limitée ; la constante K ;
 * plus vite ou plus loin ; au bac (PC 2023 N, 2013 R, 2012 N, puis une réponse écrite sur 2015 R) ; bilan.
 *
 * Les scènes : esterification-scenes-{a,b}.js ; les données et les calculs : esterification-outils.js ; les gestes :
 * gestes.js (tenir pour faire passer le temps, tracer la courbe qu'on prévoit). Aucun nombre affiché n'est écrit à la
 * main : il vient du fichier -outils ou d'un sujet cité.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./esterification-autrement";
import { lireNombre, proche } from "./exercices/nombre";
import {
  outilsEh, fr, K, N0, X_EQ, RESTE, T_FIN, JOUR, xt, X_JOUR, XEQ_03, XEQ_03_SANS_RACINE, N_RAPPEL, X_RAPPEL, PCT_RAPPEL,
  PCT_SANS_RACINE, PCT_RESTE, X_EXCES, X_EXCES_2, B_EXCES, R_EXCES, R_FAUX_EXCES, R_FAUX_TOTAL, QR_AJOUT, QR_AJOUT_OUBLI,
  AJOUT, R_CURSEUR, X_4, B_MAX_CURSEUR, B23, B13, B12, B15, COPIE, T_FROID, T_CHAUD,
} from "./esterification-outils";
import { scenesA } from "./esterification-scenes-a";
import { scenesB } from "./esterification-scenes-b";
import { tenir, traceur } from "./gestes";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { E, clamp, scenes, S, RM } = ctx;
const $ = ctx.$;
const tx = String.raw;
const O = outilsEh(ctx);

scenesA(ctx, O);
scenesB(ctx, O);

const BEATS = [
  { name: 'L’énigme', court: 'Énigme' }, { name: 'Ce qu’il faut savoir', court: 'Savoir' }, { name: 'La réaction', court: 'Réaction' },
  { name: 'Lente et limitée', court: 'Limitée' }, { name: 'La constante K', court: 'K' }, { name: 'Plus vite, ou plus loin', court: 'Leviers' },
  { name: 'Au bac', court: 'Au bac' }, { name: 'Bilan', court: 'Bilan' }];

/* ---------- raccourcis ---------- */
const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, juste: !!j, vrai: !!j })) });
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: x, ok, fb, indice })) });
// la courbe de la leçon : un état complet, pour qu'aucune étape n'hérite d'une courbe d'avant
const EST = (o = {}) => ({ jeu: 'est', tit: 'Le ballon du parfumeur', sub: '1,00 mol d’acide + 1,00 mol d’alcool', t: 1, pal: 1, pts: 0, b2: 0, dyn: 0, eg: 0, ghost: 0, tr: 0, cat: 0, tc: 0, ch: 0, exc: 0, xv: 0, bx: B_EXCES, eau: 0, lect: 0, deux: 0, ...o });
const BAC = (jeu, sub, o = {}) => ({ jeu, tit: jeu === 'b23' ? 'Sujet PC 2023, normale' : 'Sujet PC 2013, rattrapage', sub, lect: 0, deux: 0, ...o });
const ct = (mode) => ({ mode, rv: 0 });
const n1 = fr(N0, 2), ne = fr(X_EQ, 2), nr = fr(RESTE, 2);
const P = (x) => x.toFixed(0);

/* ---------- les gestes : ce que l'élève a fait de ses mains ---------- */
S.tps = 0; S.trace = null; S.calc = {}; S.bx = 1; S.bxOk = false;
let geste = null;

const FORMES = [
  ['Plus vite, plus haut', (u) => 0.88 * (1 - Math.exp(-u * 14))],
  ['Plus vite, même niveau', (u) => X_EQ * (1 - Math.exp(-u * 14))],
  ['Aussi vite, plus haut', (u) => 0.88 * (1 - Math.exp(-u * 3))],
];

/* ---------- les calculs tapés ---------- */
const CALC = {
  'calcul-xeq': {
    nom: '<i>x</i><sub>éq</sub>', unite: 'mol', ex: '0,15', val: XEQ_03, rel: .03, p: { rv: 1 },
    bon: `La racine carrée des deux côtés : <i>x</i>/(0,30 − <i>x</i>) = 2, donc <i>x</i><sub>éq</sub> = <b>${fr(XEQ_03, 2)} mol</b>. L’autre racine, −2, donnerait une quantité négative.`,
    pieges: [[XEQ_03_SANS_RACINE, 'Tu as écrit <i>x</i>/(0,30 − <i>x</i>) = 4. Le 4 est la valeur du <b>carré</b> : prends d’abord la racine.'],
      [0.3, 'C’est l’avancement maximal : tout l’acide aurait réagi. La réaction est limitée.'],
      [0.3 - XEQ_03, 'Tu as donné ce qui reste, 0,30 − <i>x</i>. La question demande <i>x</i>.'],
      [XEQ_03 * XEQ_03, 'Tu as élevé au carré au lieu de prendre la racine.']],
    sinon: 'Ce n’est pas la bonne valeur. Prends la racine carrée des deux côtés, puis isole <i>x</i>.',
  },
  rendement: {
    nom: '<i>r</i>', unite: '%', ex: '50', val: 100 * X_EXCES, rel: .012, p: { rv: 1 },
    bon: `Le réactif limitant est l’acide : une réaction totale donnerait <b>${n1} mol</b> d’ester. <i>r</i> = ${fr(X_EXCES, 2)} / ${n1} ≈ <b>${R_EXCES} %</b>.`,
    pieges: [[100 * X_EXCES / B_EXCES, 'Tu as divisé par les moles d’alcool, le réactif <b>en excès</b>. Une réaction totale s’arrête quand l’acide est épuisé.'],
      [100 * X_EXCES / (N0 + B_EXCES), 'Tu as divisé par le total des réactifs. On divise par l’ester d’une réaction totale.'],
      [X_EXCES, 'C’est la fraction. Multiplie par 100 pour avoir un pourcentage.']],
    sinon: 'Ce n’est pas la bonne valeur. Combien d’ester aurait-on si la réaction était totale ? Divise par ce nombre.',
  },
  'bac23-compo': {
    nom: '<i>x</i><sub>éq</sub>', unite: 'mol', ex: '0,45', val: B23.x, rel: .05, p: { lect: 1 },
    bon: `L’acide passe de ${fr(B23.n0, 2)} à ${fr(B23.neq, 2)} mol : <i>x</i><sub>éq</sub> = <b>${fr(B23.x, 2)} mol</b>. Composition : ${fr(B23.neq, 2)} mol d’acide, ${fr(B23.neq, 2)} mol de méthanol, ${fr(B23.x, 2)} mol d’ester, ${fr(B23.x, 2)} mol d’eau. La suite du sujet : 3-4, à <i>t</i><sub>1/2</sub>, <i>x</i> = <i>x</i><sub>éq</sub>/2 ; sur C<sub>2</sub>, on lit environ ${fr(B23.tDemi, 1)} h. 3-5, <i>r</i> = <i>x</i><sub>éq</sub>/${fr(B23.n0, 2)} ≈ ${fr(B23.r, 1)} %.`,
    pieges: [[B23.neq, 'C’est ce qui <b>reste</b> d’acide. L’avancement, c’est ce qui a disparu.'], [B23.n0, 'C’est la quantité de départ : la réaction serait totale, et la courbe irait jusqu’à zéro.']],
    sinon: `Ce n’est pas la bonne valeur. Lis le palier sur C<sub>2</sub>, puis fais la différence avec la quantité de départ.`,
  },
};

const CTL = {
  temps: {
    html: () => `<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>Tiens : le temps passe</span></button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.courbe, b = $('#tenir'), fb = $('#tfb');
      st.base.t = st.pre.t = sc.p.t = S.tps; sc.render();
      const note = () => {
        const t = S.tps * T_FIN;
        if (t < JOUR) return '';
        if (S.tps >= 1) return `Après un jour : ${fr(X_JOUR, 2)} mol. Après des mois : <b>${ne} mol</b>, et cela ne monte plus.`;
        return `Après un jour : ${fr(X_JOUR, 2)} mol. Après ${t < 1.05 ? 'un mois' : fr(Math.floor(t), 0) + ' mois'} : ${fr(xt(t), 2)} mol.`;
      };
      const sync = (tenu) => {
        const fini = S.tps >= 1;
        b.disabled = fini && !tenu; b.firstElementChild.textContent = fini ? (tenu ? 'Relâche' : 'C’est fait') : 'Tiens : le temps passe';
        fb.innerHTML = note(); ctx.majNav();
      };
      let dernier = 0;
      geste = tenir(b, {
        RM, bref: 2000,
        debut() { ctx.stop(); Object.assign(sc.p, st.pre, { t: S.tps }); },
        image(dt) {
          S.tps = Math.min(1, S.tps + dt / 6000);
          sc.p.t = st.base.t = st.pre.t = S.tps; sc.p.pal = st.base.pal = st.pre.pal = S.tps >= 1 ? 1 : 0;
          sc.p.pts = S.tps > JOUR / T_FIN ? 1 : 0; sc.render();
          if (Math.abs(S.tps - dernier) > 0.04 || S.tps >= 1) { dernier = S.tps; fb.innerHTML = note(); }
          return S.tps < 1;
        },
        fin() { sync(true); ctx.memoriser(); },
        lache() { sync(false); const n = $('#next'); if (b.disabled && n && !n.disabled) { n.focus({ preventScroll: true }); ctx.voir(b, fb); } },
      });
      sync(false);
    },
  },
  trace: {
    html: () => `<p class="ctl-note" id="trfb" aria-live="polite">${S.trace ? 'C’est ta courbe. Tu peux la retracer, ou passer à la suite.' : 'Ou choisis une forme :'}</p><div class="ctl-btns formes">${FORMES.map(([n], i) => `<button type="button" class="ctl-btn alt" data-f="${i}">${n}</button>`).join('')}<button type="button" class="ctl-btn alt" id="efface" hidden disabled>Effacer</button></div>`,
    init(st) {
      const sc = scenes.courbe, z = sc.zone, fb = $('#trfb'), ef = $('#efface');
      z.style.pointerEvents = 'all';
      const X0 = sc.X(0), XM = sc.X(T_FIN), Y0 = sc.Y(0), Y1 = sc.Y(1);
      const T = traceur({
        zone: z, depart: 0, vers: (e) => { const q = ctx.svgPt(e); return { u: (q.x - X0) / (XM - X0), v: (Y0 - q.y) / (Y0 - Y1) }; },
        surTrace(v, c) { ctx.stop(); Object.assign(sc.p, st.pre, { tr: 1 }); sc.trVals = v; ef.hidden = ef.disabled = c < .05; if (c < .97) S.trace = null; sc.render(); ctx.majNav(); },
        surFin(v, c) {
          const der = v.reduce((a, x, i) => (x != null ? i : a), 0);
          if (c > .55 && der >= v.length * .8) {
            for (let i = 0, d = 0; i < v.length; i++) { if (v[i] == null) v[i] = d; d = v[i]; }
            S.trace = [...v]; st.base.tr = st.pre.tr = 1; sc.render();
            fb.textContent = 'C’est ta courbe. Tu peux la retracer, ou passer à la suite.'; ctx.memoriser();
          } else fb.textContent = 'Va jusqu’au bout, à droite. Ou choisis une forme :';
          ctx.majNav();
        },
      });
      if (S.trace) { S.trace.forEach((x, i) => { T.vals[i] = x; }); ef.hidden = ef.disabled = false; st.base.tr = st.pre.tr = 1; sc.p.tr = 1; }
      sc.trVals = T.vals; sc.render();
      ef.addEventListener('click', () => { T.effacer(); S.trace = null; fb.textContent = 'Ou choisis une forme :'; ctx.memoriser(); ctx.majNav(); root.querySelector('[data-f]').focus(); });
      root.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { T.poser(FORMES[+b.dataset.f][1]); }));
      geste = { stop() { T.demonter(); z.style.pointerEvents = ''; } };
    },
  },
  calc: {
    html: (st) => { const C = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${C.ex}">${C.unite ? `<span class="unite">${C.unite}</span>` : ''}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
    init(st) {
      const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, val: '' }), inp = $('#cin'), ok = $('#cok'), voir = $('#cvoir'), fb = $('#cfb'), sc = scenes[st.scene];
      const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, st.pre, C.p); sc.render(); ctx.majNav(); };
      if (c.ok) { inp.value = c.val; fb.innerHTML = C.bon; fini(); }
      inp.addEventListener('input', () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        const v = lireNombre(inp.value.replace(/\s*(mol|%)\.?\s*$/i, ''));
        if (!Number.isFinite(v)) { fb.innerHTML = `Écris un nombre, par exemple ${C.ex}.`; return; }
        if (proche(v, C.val, { rel: C.rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = `Oui. ${C.bon}`; fini(); $('#next').focus(); }
        else { const p = C.pieges.find(([x]) => proche(v, x, { rel: C.rel })); fb.innerHTML = `<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`; }
        ctx.voir(fb);
      };
      ok.addEventListener('click', tester);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener('click', () => { c.ok = true; ctx.memoriser(); fb.innerHTML = C.bon; fini(); ctx.voir(fb); $('#next').focus(); });
    },
  },
  alcool: {
    html: () => `<div class="ctl"><label class="saisie"><span><i>n</i>(alcool)</span><input id="sl-b" type="range" min="1" max="${B_MAX_CURSEUR}" step="0.5" value="${S.bx}" aria-label="quantité d’alcool au départ, en moles"><output id="so-b" for="sl-b"></output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="plus-b">Ajoute 1 mol d’alcool</button></div><p class="ctl-note" id="bfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.courbe, sl = $('#sl-b'), out = $('#so-b'), nt = $('#bfb');
      const maj = (v) => {
        S.bx = +v; const r = R_CURSEUR(S.bx);
        if (r > 90) S.bxOk = true;
        out.textContent = `${fr(S.bx, 1)} mol`;
        sc.p.bx = st.base.bx = st.pre.bx = S.bx; sc.render();
        nt.innerHTML = `Rendement : <b>${r} %</b>.${S.bxOk ? ' Il s’approche de 100 % sans l’atteindre : il reste toujours un peu d’acide.' : ''}`;
        ctx.majNav();
      };
      const poser = (v) => { ctx.stop(); Object.assign(sc.p, st.pre); maj(v); ctx.memoriser(); };
      sl.addEventListener('input', () => poser(sl.value));
      const plus = $('#plus-b');
      plus.addEventListener('click', () => { const v = S.bx >= B_MAX_CURSEUR ? 1 : Math.min(B_MAX_CURSEUR, S.bx + 1); sl.value = v; poser(v); });
      maj(S.bx);
    },
  },
};

/* un bouton « passer » : seulement quand les deux questions d'entrée sont réussies du premier coup */
const saut = () => ({ premier: true, get html() { return ctx.juste('sav-acide') && ctx.juste('sav-critere') ? '<button type="button" class="ctl-btn alt saut" data-aller="groupes">Je le sais : passer à la suite →</button>' : '<p class="small">La suite reprend tout cela sur la réaction de l’estérification.</p>'; } });

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: 'quatre-leviers', beat: 0, scene: 'leviers', set: { rang: 0 },
  text: [`Un parfumeur mélange ${n1} mol d’acide et ${n1} mol d’alcool pour obtenir un [[ester]] qui sent bon. Après des mois, il a ${ne} mol d’ester, et plus rien ne bouge.`,
    'Il peut chauffer, ajouter un [[catalyseur]], doubler l’alcool, ou enlever l’eau à mesure qu’elle se forme.',
    { t: 'Pour avoir plus d’ester à la fin, il peut…', fort: true }],
  pari: { tranche: 'plus-vite-plus-loin', ...BET([
    ['chauffer, ou ajouter un catalyseur', 'Pari noté. La réponse arrive après les expériences.'],
    ['doubler l’alcool, ou enlever l’eau', 'Pari noté. La réponse arrive après les expériences.', 1],
    ['faire l’un des quatre, au choix', 'Pari noté. La réponse arrive après les expériences.']]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: 'sav-acide', beat: 1, scene: 'mol', set: { mode: 'acide', rv: 0 }, sujet: 'nommer un acide carboxylique',
  text: ['Avant de répondre, un rappel de première.', 'Cette molécule est…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['l’acide propanoïque', true, 'Oui : trois carbones, en comptant celui du groupe –CO₂H.'],
    ['l’acide éthanoïque', false, 'Deux carbones : tu as oublié celui du groupe –CO₂H. Il compte dans le nom.', 'Compte tous les carbones, y compris celui du groupe acide.'],
    ['le propan-1-ol', false, 'Un alcool porte –OH sur un carbone ordinaire. Ici le même carbone porte aussi un =O : c’est un acide.', 'Quel groupe est au bout de la molécule ?']]),
    apres: { html: '<p class="small">Les quatre premiers noms : méthan- (1 carbone), éthan- (2), propan- (3), butan- (4). Le carbone du groupe –CO₂H compte.</p>' } } },
{ cle: 'sav-critere', beat: 1, scene: 'qr', set: { mode: 'critere', rv: 0 }, sujet: 'le sens d’évolution : comparer Q_r et K',
  text: ['Dans un mélange, la constante d’équilibre vaut <i>K</i> = 4,0 et le quotient de réaction vaut <i>Q</i><sub>r</sub> = 1,0.', 'Le système évolue…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['dans le sens direct', true, 'Oui : <i>Q</i><sub>r</sub> est sous <i>K</i>, il monte vers <i>K</i> en formant des produits.'],
    ['dans le sens inverse', false, 'Le sens inverse fait baisser <i>Q</i><sub>r</sub>. Or <i>Q</i><sub>r</sub> est sous <i>K</i> : il doit monter.', 'Vers quelle valeur va le quotient, et dans quel sens doit-il changer ?'],
    ['dans aucun sens', false, 'Le système n’est à l’équilibre que si <i>Q</i><sub>r</sub> = <i>K</i>. Ici les deux valeurs diffèrent.', 'Compare les deux nombres : sont-ils égaux ?']]),
    apres: saut() } },

/* ===== 2. la réaction ===== */
{ cle: 'groupes', beat: 2, scene: 'mol', set: { mode: 'groupes', rv: 0 }, sujet: 'reconnaître le groupe ester',
  text: ['Voici trois molécules. Regarde ce qui entoure le carbone relié à l’oxygène.', 'L’ester est…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['CH₃–CO–O–CH₂–CH₃', true, 'Oui : un groupe CO, puis un O relié à un carbone des deux côtés.'],
    ['CH₃–CH₂–CO–OH', false, 'Ici l’oxygène porte un H : c’est le groupe carboxyle, donc un acide.', 'Dans un ester, l’oxygène est entre deux carbones. Est-ce le cas ?'],
    ['CH₃–CO–O–CO–CH₃', false, 'Cette molécule a <b>deux</b> groupes CO autour du O : c’est un anhydride, pas un ester.', 'Compte les groupes CO autour de l’oxygène.']]),
    apres: { html: '<p class="small">La troisième est un [[anhydride]] : deux groupes CO. On le retrouvera dans le chapitre suivant.</p>' } } },
{ cle: 'equation', beat: 2, scene: 'mol', set: { mode: 'equation', rv: 0 }, sujet: 'écrire l’équation d’estérification',
  text: ['Quand un acide rencontre un alcool, l’acide perd son groupe <b>OH</b> et l’alcool perd son <b>H</b>.', 'Il se forme…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['CH₃–CO–O–CH₂–CH₃ + H₂O', true, 'Oui : le OH de l’acide et le H de l’alcool font une molécule d’eau.'],
    ['CH₃–CO–O–CH₂–CH₃ + H₂', false, 'L’acide perd OH, pas seulement H : avec le H de l’alcool, cela fait H₂O, de l’eau.', 'Ajoute ce que perd l’acide à ce que perd l’alcool.'],
    ['CH₃–CH₂–CO–O–CH₃ + H₂O', false, 'Les deux chaînes ont changé de place. La chaîne de l’acide reste contre le CO.', 'La chaîne qui était sur le CO reste-t-elle du même côté ?']]),
    apres: { html: '<p class="small">On écrit : acide + alcool ⇄ ester + eau. Cette réaction est l’<b>estérification</b>.</p>' } } },
{ cle: 'nommer', beat: 2, scene: 'mol', set: { mode: 'nommer', rv: 0 }, sujet: 'nommer un ester',
  text: ['Le nom d’un ester a deux mots. La partie qui porte CO vient de l’acide et se termine en <b>-oate</b> ; l’autre partie vient de l’alcool et se termine en <b>-yle</b>.', 'CH₃–CH₂–CO–O–CH₃ est le…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['propanoate de méthyle', true, 'Oui : trois carbones du côté du CO, un seul après le O.'],
    ['méthanoate de propyle', false, 'Les deux parties sont échangées. La partie avec le CO donne le mot en -oate.', 'Quelle partie porte le CO ? C’est elle qui donne le premier mot.'],
    ['éthanoate de méthyle', false, 'Tu as compté deux carbones du côté acide. Le carbone du CO en fait partie : il y en a trois.', 'Recompte le côté acide, carbone du CO compris.']]) } },
{ cle: 'remonter', beat: 2, scene: 'mol', set: { mode: 'remonter', rv: 0 }, sujet: 'retrouver l’acide et l’alcool d’un ester',
  text: ['On peut lire un ester à l’envers. H–CO–O–CH₂–CH₃ vient de…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['l’acide méthanoïque et l’éthanol', true, 'Oui : le côté du CO n’a qu’un carbone, l’autre côté en a deux.'],
    ['l’acide éthanoïque et le méthanol', false, 'Les deux parties sont échangées. Le côté qui porte le CO donne l’acide.', 'Le carbone du CO appartient à l’acide : compte le côté qui le porte.'],
    ['l’acide propanoïque et le méthanol', false, 'Aucun côté n’a trois carbones. On coupe entre le CO et le O.', 'Coupe d’abord la molécule entre le CO et le O, puis compte chaque morceau.']]),
    apres: { html: '<p class="small">Le geste : couper entre CO et O ; rendre OH au côté acide, H au côté alcool.</p>' } } },
{ cle: 'hydrolyse', beat: 2, scene: 'mol', set: { mode: 'hydrolyse', rv: 0 }, sujet: 'écrire une hydrolyse',
  text: ['Un ester réagit avec l’eau : c’est l’<b>hydrolyse</b>.', 'CH₃–CH₂–CO–O–CH₃ + H₂O donne…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['CH₃–CH₂–CO–OH + CH₃–OH', true, 'Oui : l’eau coupe la molécule entre CO et O, et redonne l’acide et l’alcool.'],
    ['CH₃–CO–OH + CH₃–CH₂–OH', false, 'La coupure est entre CO et O : les trois carbones du côté CO restent ensemble.', 'Où l’eau coupe-t-elle la molécule ? Ne déplace aucun carbone d’un côté à l’autre.'],
    ['CH₃–CH₂–OH + H–CO–OH', false, 'Tu as coupé entre deux carbones. L’eau coupe entre le CO et le O.', 'Quelle liaison est coupée : une liaison entre carbones, ou celle du O ?']]),
    apres: { html: '<p><b>L’hydrolyse est l’estérification lue à l’envers.</b></p>' } } },

/* ===== 3. lente et limitée ===== */
{ cle: 'temps', beat: 3, scene: 'courbe', set: EST({ t: 0, pal: 0 }), ctl: 'temps', needLabel: 'Tiens le bouton',
  text: [`Reprenons le ballon du parfumeur : ${n1} mol d’acide éthanoïque et ${n1} mol d’éthanol.`, 'Garde le doigt sur le bouton : le temps passe, et l’ester se forme.'] },
{ cle: 'lente-limitee', beat: 3, scene: 'courbe', set: EST({ pts: 1 }), sujet: 'lente et limitée',
  text: ['La courbe montre la quantité d’ester au fil des mois : un début modeste, puis un palier.', 'Cette réaction est…'],
  verifie: { ...VF([
    ['lente et limitée', true, `Oui : il faut des mois, et l’ester s’arrête à ${ne} mol, sur ${n1} possible.`],
    ['lente et totale', false, `Totale voudrait dire ${n1} mol d’ester. La courbe s’arrête à ${ne} mol.`, 'Jusqu’où la courbe monte-t-elle, comparé à ce qu’on pourrait obtenir ?'],
    ['rapide et limitée', false, 'Il faut des mois pour atteindre le palier : c’est tout sauf rapide.', 'Regarde l’axe du temps : en quelle unité est-il gradué ?']]),
    apres: { html: '<p class="small">Deux informations séparées : la durée, lue sur l’axe du temps, et le palier, lu sur l’axe de l’ester.</p>' } } },
{ cle: 'composition', beat: 3, scene: 'tableau', set: ct('compo'), sujet: 'la composition à l’équilibre',
  text: [`Au palier, l’[[avancement]] vaut <i>x</i> = ${ne} mol. Le tableau suit les quatre espèces.`, 'Dans le ballon, il reste alors…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    [`${nr} mol d’acide`, true, `Oui : ${n1} − ${ne} = ${nr} mol.`],
    [`${ne} mol d’acide`, false, `${ne} mol, c’est l’ester formé. L’acide, lui, a <b>diminué</b> : ${n1} − <i>x</i>.`, 'Dans le tableau, quelle expression donne l’acide restant ?'],
    ['0 mol d’acide', false, 'Il n’en resterait aucun seulement si la réaction était totale. Elle s’arrête au palier.', 'Le palier est-il égal à la quantité de départ ?']]) } },
{ cle: 'depart-ester', beat: 3, scene: 'courbe', set: EST(), sujet: 'partir de l’ester et de l’eau',
  text: [`Un second ballon : ${n1} mol d’ester et ${n1} mol d’eau, sans acide ni alcool. On attend longtemps.`, 'À la fin, on trouve…'],
  pari: { apresScene: true, reveal: [{ p: { b2: 1 }, d: 2400 }], ...BET([
    ['presque plus d’ester : l’eau le coupe', 'Pari noté. Regarde le second ballon.'],
    ['les mêmes quantités que dans l’autre ballon', 'Pari noté. Regarde le second ballon.', 1],
    ['presque toujours 1 mol d’ester', 'Pari noté. Regarde le second ballon.']]),
    apres: { html: `<p class="small">Les deux ballons arrivent au même mélange : ${ne} mol d’ester et ${ne} mol d’eau, ${nr} mol d’acide et ${nr} mol d’alcool. En 1862, Berthelot et Péan de Saint-Gilles ont montré que l’estérification n’est jamais complète : elle s’arrête à un équilibre.</p>` } } },
{ cle: 'dynamique', beat: 3, scene: 'courbe', set: EST({ b2: 1 }), sujet: 'l’équilibre est dynamique',
  text: ['Au palier, les quantités ne changent plus.', 'Dans le ballon…'],
  verifie: { reveal: [{ p: { dyn: 1, b2: 0 }, d: 900 }, { p: { eg: 1 }, d: 700 }], ...VF([
    ['les deux réactions se compensent', true, 'Oui : autant d’ester se forme que l’eau n’en coupe.'],
    ['les deux réactions sont arrêtées', false, 'Les molécules bougent toujours et se rencontrent. Les deux sens continuent, à la même vitesse.', 'Une quantité constante veut-elle dire qu’il ne se passe rien ? Pense à une baignoire qui se remplit et se vide.'],
    ['les molécules ne se rencontrent plus', false, 'Rien n’empêche les rencontres : acide, alcool, ester et eau sont toujours mélangés.', 'Les quatre espèces sont dans le même ballon : qu’est-ce qui les empêcherait de se rencontrer ?']]),
    apres: { html: '<p class="small">C’est un [[equilibre|équilibre dynamique]] : l’estérification et l’hydrolyse continuent ensemble.</p>' } } },

/* ===== 4. la constante K ===== */
{ cle: 'eau-compte', beat: 4, scene: 'tableau', set: ct('quatre'), sujet: 'l’eau compte dans K',
  text: ['Le mélange contient quatre espèces, dont un peu d’eau <b>formée</b> par la réaction : ici l’eau n’est pas le [[solvant]].', 'Toutes occupent le même volume, qui se simplifie. Alors <i>K</i> s’écrit…'],
  verifie: { ...VF([
    ['n(ester) × n(eau) / (n(acide) × n(alcool))', true, 'Oui : les deux produits en haut, les deux réactifs en bas.'],
    ['n(ester) / (n(acide) × n(alcool))', false, 'L’eau est ici un produit comme les autres, pas le solvant : elle a sa place au numérateur.', 'Combien de produits la réaction forme-t-elle ?'],
    ['n(acide) × n(alcool) / (n(ester) × n(eau))', false, 'Le quotient est renversé : les produits vont en haut, les réactifs en bas.', 'Quelles espèces sont les produits de l’estérification ?']]),
    apres: { html: '<p class="small">Dans un acide ou une base en solution, l’eau est le solvant et n’apparaît pas. Ici elle est un produit : elle compte.</p>' } } },
{ cle: 'k-quatre', beat: 4, scene: 'tableau', set: ct('kq'), sujet: 'calculer K',
  text: ['Au palier, on connaît les quatre quantités. On calcule <i>K</i>.'],
  deriv: [
    { tex: tx`K=\dfrac{n_{\text{ester}}\cdot n_{\text{eau}}}{n_{\text{acide}}\cdot n_{\text{alcool}}}`, alt: 'K = n(ester)·n(eau) / (n(acide)·n(alcool))', r: 'Le volume s’est simplifié.' },
    { tex: tx`K=\dfrac{\frac23\times\frac23}{\frac13\times\frac13}`, alt: 'K = (2/3 × 2/3) / (1/3 × 1/3)', r: 'Les quantités du palier : deux tiers et un tiers de mole.' }],
  verifie: { ...VF([
    ['<i>K</i> = 4', true, 'Oui : (2/3)² / (1/3)² = (4/9) / (1/9).'],
    ['<i>K</i> = 2', false, 'Tu as divisé les deux tiers par le tiers, une seule fois. Il y a un carré en haut et un carré en bas.', 'Chaque quantité apparaît deux fois : en haut, et en bas.'],
    ['<i>K</i> = 0,25', false, 'Le quotient est renversé : les produits, deux tiers, vont en haut.', 'Quelles quantités sont au numérateur ?']]),
    apres: { tex: [[tx`K=4`, 'K = 4']], html: '<p class="small">Pour l’acide éthanoïque et l’éthanol, <i>K</i> vaut environ 4, à la température ambiante.</p>' } } },
{ cle: 'k-hydrolyse', beat: 4, scene: 'tableau', set: ct('hydro'), sujet: 'la constante de l’hydrolyse',
  text: ['Lisons l’équation à l’envers : ester + eau ⇄ acide + alcool, à la même température.', 'La constante de cette hydrolyse vaut…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ['0,25', true, 'Oui : le quotient est renversé, donc <i>K</i>′ = 1/<i>K</i> = 1/4.'],
    ['4', false, 'C’est la constante de l’estérification. À l’envers, les produits deviennent les réactifs.', 'Écris le quotient de la nouvelle équation : qu’y a-t-il en haut ?'],
    ['−4', false, 'Une constante d’équilibre est un quotient de quantités : elle est toujours positive.', 'Un rapport de quantités de matière peut-il être négatif ?']]) } },
{ cle: 'calcul-xeq', beat: 4, scene: 'tableau', set: ct('c03'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'trouver x à l’équilibre avec K',
  text: ['Nouveau mélange : 0,30 mol d’acide et 0,30 mol d’alcool, avec <i>K</i> = 4,0.', 'Le tableau donne l’équation. Calcule <i>x</i><sub>éq</sub>.'],
  tex: [[tx`\left(\dfrac{x}{0{,}30-x}\right)^{2}=4{,}0`, '(x / (0,30 − x))² = 4,0']] },
{ cle: 'rappel', beat: 4, scene: 'tableau', set: ct('rappel'), sujet: 'quel pourcentage a réagi',
  text: ['Pause. Sans relire la leçon, prends une feuille.', `On mélange ${fr(N_RAPPEL, 1)} mol d’acide et ${fr(N_RAPPEL, 1)} mol d’alcool, avec <i>K</i> = 4,0.`, 'Quel pourcentage de l’acide a réagi à l’équilibre ?'],
  verifie: { fixe: true, reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    [`${PCT_RESTE} %`, false, `${PCT_RESTE} %, c’est la part d’acide qui <b>reste</b>. La question demande la part qui a réagi.`, 'As-tu calculé ce qui a réagi, ou ce qui reste ?'],
    [`${PCT_RAPPEL} %`, true, `Oui : <i>x</i> = ${fr(X_RAPPEL, 2)} mol sur ${fr(N_RAPPEL, 1)} mol, soit ${PCT_RAPPEL} %.`],
    [`${PCT_SANS_RACINE} %`, false, 'Tu as posé <i>x</i>/(2,0 − <i>x</i>) = 4, sans prendre la racine carrée de <i>K</i>.', 'Que vaut x/(2,0 − x), si son carré vaut 4 ?']]),
    apres: { html: '<p class="small">Avec autant d’acide que d’alcool, la proportion qui réagit ne dépend pas de la quantité mise : seul <i>K</i> la fixe.</p>' } } },

/* ===== 5. plus vite, ou plus loin ===== */
{ cle: 'protocole', beat: 5, scene: 'carte', set: ct('exp'), sujet: 'comparer deux mélanges à l’équilibre',
  text: ['Un ami affirme : « Avec de l’acide sulfurique, on obtient plus d’ester. » Tu prépares deux ballons identiques et tu n’ajoutes le catalyseur qu’à un.', 'Quand compares-tu les quantités d’ester ?'],
  verifie: { ...VF([
    ['quand aucune des deux ne change plus', true, 'Oui : seules les valeurs finales disent combien d’ester la réaction peut donner.'],
    ['au bout d’un jour, pour les deux ballons', false, 'Après un jour, le mélange le plus rapide est en avance. Tu mesurerais la vitesse, pas la quantité finale.', 'Au bout d’un jour, les deux réactions ont-elles fini ?'],
    ['dès que le ballon catalysé ne change plus', false, 'L’autre ballon n’a peut-être pas fini. Comparer alors, c’est comparer deux moments différents de l’histoire.', 'Que se passe-t-il dans le second ballon à ce moment-là ?']]) } },
{ cle: 'trace-cata', beat: 5, scene: 'courbe', set: EST({ ghost: 1, pal: 1 }), ctl: 'trace', needLabel: 'Trace d’abord',
  text: ['La courbe sans catalyseur est en pointillé. On ajoute quelques gouttes d’acide sulfurique concentré au même mélange.', 'Trace avec le doigt la courbe que tu prévois.'] },
{ cle: 'catalyseur-pari', beat: 5, scene: 'courbe', set: EST({ ghost: 1, tr: 1 }), sujet: 'ce que fait un catalyseur',
  text: ['Regarde ta courbe. Avec le catalyseur, la vraie courbe…'],
  pari: { apresScene: true, reveal: [{ p: { cat: 1 }, d: 2400 }], ...BET([
    ['monte plus vite, et finit plus haut', 'Pari noté. Regarde le palier de la nouvelle courbe.'],
    ['monte plus vite, et finit au même niveau', 'Pari noté. Regarde le palier de la nouvelle courbe.', 1],
    ['monte aussi vite, et finit plus haut', 'Pari noté. Regarde le palier de la nouvelle courbe.']]),
    apres: { html: `<p class="small">Le catalyseur accélère autant les deux sens : le palier reste ${ne} mol. Il n’est pas consommé.</p>` } } },
{ cle: 'chauffer', beat: 5, scene: 'courbe', set: EST({ ghost: 0, tc: 1, tit: 'On chauffe', sub: `le même mélange, à ${T_FROID} °C puis à ${T_CHAUD} °C` }), sujet: 'ce que fait la chaleur',
  text: [`Sans catalyseur cette fois, on chauffe à ${T_CHAUD} °C. Pour cette réaction, <i>K</i> ne varie presque pas avec la température.`, `À ${T_CHAUD} °C…`],
  verifie: { reveal: [{ p: { ch: 1 }, d: 2400 }], ...VF([
    ['on arrive plus tôt au même palier', true, 'Oui : <i>K</i> est resté le même, donc le palier aussi. Seule la vitesse change.'],
    ['on arrive plus tôt, et plus haut', false, 'Plus haut voudrait dire un <i>K</i> plus grand. Ici <i>K</i> ne change presque pas.', 'Quelle grandeur fixe la hauteur du palier ?'],
    ['on arrive en même temps, mais plus haut', false, 'La chaleur accélère la réaction, et elle ne change presque pas <i>K</i> : elle agit sur la durée, pas sur le palier.', 'Sur quoi agit la température : la vitesse, ou la valeur de K ?']]),
    apres: { html: '<p class="small">Pour d’autres réactions, <i>K</i> change avec la température. Ici, non.</p>' } } },
{ cle: 'exces-pari', beat: 5, scene: 'courbe', set: EST({ tc: 0, ch: 0, ghost: 0, tit: 'Le ballon du parfumeur', sub: 'on double l’alcool' }), sujet: 'un réactif en excès',
  text: [`Toujours ${n1} mol d’acide, mais ${fr(B_EXCES, 2)} mol d’alcool.`, 'À la fin, il y a…'],
  pari: { apresScene: true, reveal: [{ p: { exc: 1 }, d: 2400 }], ...BET([
    [`toujours ${ne} mol d’ester`, 'Pari noté. Regarde où la nouvelle courbe s’arrête.'],
    [`entre ${ne} et ${n1} mol d’ester`, 'Pari noté. Regarde où la nouvelle courbe s’arrête.', 1],
    ['1,33 mol d’ester, soit le double', 'Pari noté. Regarde où la nouvelle courbe s’arrête.']]),
    apres: { html: `<p class="small">Il n’y a que ${n1} mol d’acide : on ne peut pas faire plus de ${n1} mol d’ester.</p>` } } },
{ cle: 'exces-qr', beat: 5, scene: 'qr', set: { mode: 'ajout', rv: 0 }, sujet: 'ajouter un réactif déplace Q_r',
  text: [`Au palier, on a ${nr} mol d’acide, ${nr} mol d’alcool, ${ne} mol d’ester et ${ne} mol d’eau. On ajoute ${fr(AJOUT, 2)} mol d’alcool.`, 'Juste après, <i>Q</i><sub>r</sub> vaut…'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 1100 }], ...VF([
    [`<i>Q</i><sub>r</sub> = ${fr(QR_AJOUT, 1)}`, true, `Oui : ${ne}² / (${nr} × ${fr(RESTE + AJOUT, 2)}) = ${fr(QR_AJOUT, 1)}.`],
    [`<i>Q</i><sub>r</sub> = ${fr(K, 1)}`, false, '4,0, c’est <i>K</i> : la valeur <b>à l’équilibre</b>. Juste après l’ajout, le mélange n’y est plus.', '<i>Q</i><sub>r</sub> se calcule avec les quantités présentes. Lesquelles viennent de changer ?'],
    [`<i>Q</i><sub>r</sub> = ${fr(QR_AJOUT_OUBLI, 1)}`, false, 'Tu as oublié l’alcool déjà présent. On additionne ce qui restait et ce qu’on ajoute.', 'Combien d’alcool y a-t-il dans le ballon maintenant, en tout ?']]),
    apres: { html: `<p class="small"><i>Q</i><sub>r</sub> = ${fr(QR_AJOUT, 1)} est sous <i>K</i> = ${fr(K, 1)} : le système repart dans le sens direct. <i>K</i> n’a pas changé, <i>Q</i><sub>r</sub> si.</p>` } } },
{ cle: 'exces-calcul', beat: 5, scene: 'tableau', set: ct('exces'), sujet: 'choisir la racine qui a un sens',
  text: [`Avec ${n1} mol d’acide et ${fr(B_EXCES, 2)} mol d’alcool, on écrit <i>K</i> et on résout.`],
  deriv: [
    { tex: tx`\dfrac{x^{2}}{(1{,}00-x)(2{,}00-x)}=4{,}0`, alt: 'x² / ((1,00 − x)(2,00 − x)) = 4,0', r: 'Le quotient à l’équilibre vaut K.' },
    { tex: tx`3x^{2}-12x+8=0`, alt: '3x² − 12x + 8 = 0', r: 'On développe et on rassemble.' },
    { tex: tx`x\approx 0{,}85\quad\text{ou}\quad x\approx 3{,}15`, alt: 'x ≈ 0,85 ou x ≈ 3,15', r: 'Les deux racines.' }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    [`${fr(X_EXCES, 2)} mol : x ne dépasse pas 1,00`, true, 'Oui : il n’y a que 1,00 mol d’acide, l’avancement ne peut pas aller au-delà.'],
    [`${fr(X_EXCES_2, 2)} mol : la plus grande`, false, `Avec ${fr(X_EXCES_2, 2)} mol, l’acide tomberait sous zéro : c’est impossible.`, 'Calcule ce qui resterait d’acide avec chaque valeur.'],
    ['les deux : elles vérifient l’équation', false, 'Une solution de l’équation n’a de sens que si toutes les quantités restent positives.', 'Toute racine de l’équation donne-t-elle des quantités positives ?']]),
    apres: { html: `<p class="small">Le palier passe à ${fr(X_EXCES, 2)} mol : c’est le même état que celui qu’on atteint après avoir ajouté l’alcool à l’équilibre.</p>` } } },
{ cle: 'rendement', beat: 5, scene: 'carte', set: ct('rdt'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'le rendement sur le réactif limitant',
  text: ['Le [[rendement]] <i>r</i> est la quantité d’ester obtenue, divisée par celle qu’on aurait si la réaction était totale.', `Ici : ${n1} mol d’acide, ${fr(B_EXCES, 2)} mol d’alcool, ${fr(X_EXCES, 2)} mol d’ester. Calcule <i>r</i>.`] },
{ cle: 'curseur', beat: 5, scene: 'courbe', set: EST({ exc: 1, xv: 1, bx: 1, pal: 0, t: 0, tit: 'De plus en plus d’alcool', sub: `pour ${n1} mol d’acide` }), ctl: 'alcool', needLabel: 'Dépasse 90 %',
  text: ['Fais varier la quantité d’alcool avec le curseur.', 'Dépasse 90 % de rendement, puis essaie d’atteindre 100 %.'] },
{ cle: 'copie-k', beat: 5, scene: 'carte', set: ct('copie'), sujet: 'ne pas oublier l’eau dans K',
  text: ['Un élève résout un exercice sur une autre fiole. Quelle est la première ligne fausse de sa copie ?'],
  verifie: { fixe: true, reveal: [{ p: { rv: 1 }, d: 800 }], ...VF([
    ['La ligne 1', false, `Cette ligne est juste : ${fr(COPIE.n, 2)} − ${fr(COPIE.x, 2)} = ${fr(COPIE.reste, 2)} mol. Cherche plus loin.`, 'Vérifie le compte avec le tableau : ce qui reste, c’est le départ moins ce qui a réagi.'],
    ['La ligne 2', false, 'Cette ligne est juste : une mole d’ester se forme avec une mole d’eau. Cherche plus loin.', 'Ester et eau naissent ensemble : leurs quantités sont-elles égales ?'],
    ['La ligne 3', true, 'Oui : l’eau, produit de la réaction, manque au numérateur.']]) } },
{ cle: 'eau-pari', beat: 5, scene: 'courbe', set: EST({ exc: 0, t: 1, pal: 1, tit: 'Le ballon du parfumeur', sub: 'on enlève l’eau à mesure' }), sujet: 'enlever un produit',
  text: [`Retour à ${n1} mol et ${n1} mol. Cette fois, on retire l’eau du ballon à mesure qu’elle se forme.`, 'La quantité d’ester…'],
  pari: { apresScene: true, reveal: [{ p: { eau: 1 }, d: 2400 }], ...BET([
    [`s’arrête encore à ${ne} mol`, 'Pari noté. Regarde la nouvelle courbe.'],
    [`dépasse ${ne} mol et monte vers 1 mol`, 'Pari noté. Regarde la nouvelle courbe.', 1],
    ['baisse, puisqu’on retire un produit', 'Pari noté. Regarde la nouvelle courbe.']]),
    apres: { html: '<p class="small">Sans eau, <i>Q</i><sub>r</sub> reste sous <i>K</i> : l’estérification continue. L’hydrolyse n’a plus rien pour défaire l’ester.</p>' } } },
{ cle: 'plus-vite-plus-loin', beat: 5, scene: 'leviers', set: { rang: 0 }, sujet: 'vitesse ou quantité finale',
  text: [`Le parfumeur a assez d’ester à ${ne} mol. Il veut seulement l’avoir plus tôt.`, 'Il va…'],
  verifie: { reveal: [{ p: { rang: 1 }, d: 1600 }], ...VF([
    ['chauffer et ajouter de l’acide sulfurique', true, 'Oui : ces deux gestes raccourcissent l’attente sans toucher au palier.'],
    ['doubler la quantité d’alcool au départ', false, 'Ce geste agit sur la quantité d’ester obtenue. Ici, le parfumeur veut gagner du temps.', 'Cherche les gestes qui ont gardé le même palier.'],
    ['retirer l’eau à mesure qu’elle se forme', false, 'Ce geste fait monter la quantité finale, pas la vitesse. Il faut un geste qui accélère.', 'Lequel des gestes essayés a rendu la courbe plus raide, sans la faire monter ?']]),
    apres: { html: '<p><b>Deux gestes font arriver plus tôt : chauffer, ajouter un catalyseur.</b></p><p class="small">Deux autres font aller plus loin : un réactif en excès, l’eau enlevée. Voilà la réponse à l’énigme.</p>' } } },

/* ===== 6. au bac ===== */
{ cle: 'bac23-geste', beat: 6, scene: 'courbe', set: BAC('b23', 'deux mélanges, deux courbes'), sujet: 'repérer le catalyseur sur une courbe',
  text: ['PC 2023 : « L’une des deux courbes est obtenue en utilisant un catalyseur pour l’un des deux mélanges. » Pour 3-2, indique laquelle. Par quoi commences-tu ?'],
  html: () => `<p class="eh-cit">Énoncé : « On réalise deux mélanges équimolaires de l’acide éthanoïque avec du méthanol CH₃OH : <i>n</i>₀(CH₃COOH) = <i>n</i>₀(CH₃OH) = 0,9 mol. »</p>`,
  verifie: { reveal: [{ p: { deux: 1 }, d: 1000 }], ...VF([
    ['voir quelle courbe atteint son palier d’abord', true, 'Oui : le catalyseur change la durée. C’est la courbe qui arrive au palier la première.'],
    ['voir quelle courbe a le palier le plus bas', false, 'Les deux courbes ont le même palier : un catalyseur ne le déplace pas.', 'Compare les hauteurs à droite : sont-elles différentes ?'],
    ['comparer les quantités de départ des courbes', false, 'Les deux mélanges sont identiques au départ : on ne peut rien en tirer.', 'Qu’est-ce qui diffère entre les deux courbes, et quand ?']]),
    apres: { html: '<p class="small"><b>C<sub>1</sub></b> est la courbe catalysée : elle atteint son palier la première. Les deux paliers sont égaux, le catalyseur ne change pas l’état d’équilibre.</p><p class="small">3-1, rédigée : CH₃–CO–OH + CH₃–OH ⇄ CH₃–CO–O–CH₃ + H₂O.</p>' } } },
{ cle: 'bac23-compo', beat: 6, scene: 'courbe', set: BAC('b23', 'la quantité d’acide restante'), ctl: 'calc', needLabel: 'Calcule d’abord', sujet: 'la composition à l’équilibre sur une courbe',
  text: ['3-3 : « Déterminer la composition du mélange réactionnel à l’équilibre. »', 'La courbe donne la quantité d’acide qui <b>reste</b>. Trouve d’abord l’avancement <i>x</i><sub>éq</sub>.'] },
{ cle: 'bac23-ajout', beat: 6, scene: 'carte', set: ct('b23aj'), sujet: 'ajouter un réactif à l’équilibre',
  text: ['3-6 : « Quand l’état d’équilibre est atteint, on ajoute à l’un des deux mélanges réactionnels la quantité de matière <i>n</i> = 0,1 mol d’acide éthanoïque. Sachant que la constante d’équilibre de la transformation chimique étudiée est <i>K</i> = 4, trouver la nouvelle valeur du rendement de cette transformation. »'],
  deriv: [
    { tex: tx`Q_r=\dfrac{0{,}60^{2}}{0{,}40\times0{,}30}=3{,}0<4`, alt: 'Q_r = 0,60² / (0,40 × 0,30) = 3,0 < 4', r: '<i>Q</i><sub>r</sub> est sous <i>K</i> : sens direct.' },
    { tex: tx`\begin{aligned}(0{,}60+y)^2&=4(0{,}40-y)(0{,}30-y)\\&\Rightarrow 3y^2-4y+0{,}12=0\end{aligned}`, alt: '(0,60 + y)² = 4(0,40 − y)(0,30 − y), soit 3y² − 4y + 0,12 = 0', r: 'y : l’avancement de ce second épisode.' },
    { tex: tx`y\approx 0{,}031\ \text{mol}`, alt: 'y ≈ 0,031 mol', r: 'L’autre racine dépasse 0,30 : on la rejette.' }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    [`environ ${P(B23.rNeuf)} %`, true, `Oui : <i>x</i> = ${fr(B23.xNeuf, 3)} mol, le méthanol est maintenant limitant : <i>r</i> = ${fr(B23.xNeuf, 3)}/${fr(B23.neq + B23.x, 2)} ≈ ${fr(B23.rNeuf, 1)} %.`],
    [`environ ${P(B23.r)} %`, false, 'Le rendement d’avant ne reste pas : l’ajout d’un réactif fait avancer la réaction. <i>K</i> est constant, pas <i>r</i>.', 'Après l’ajout, y a-t-il plus d’ester qu’avant ?'],
    [`environ ${P(B23.rFauxExces)} %`, false, 'Tu as divisé par la quantité d’acide, qui est en excès maintenant. Le méthanol est limitant.', 'Quel réactif sera épuisé le premier dans une réaction totale ?']]) } },
{ cle: 'bac13-k', beat: 6, scene: 'courbe', set: BAC('b13', 'l’avancement au cours du temps'), sujet: 'lire x_éq et calculer K',
  text: ['PC 2013 : « On pose un ballon, contenant une quantité de matière <i>n</i>₀ = 100 mmol d’acide méthanoïque, […] puis on lui ajoute une quantité de matière <i>n</i> = <i>n</i>₀ = 100 mmol d’éthanol. »', '2-5 : « Déterminer la constante d’équilibre <i>K</i> associée à cette réaction. »'],
  verifie: { reveal: [{ p: { lect: 1 }, d: 900 }], ...VF([
    [`<i>K</i> ≈ ${fr(B13.k, 1)}`, true, `Oui : <i>x</i><sub>éq</sub> = ${B13.xf} mmol, donc <i>K</i> = ${B13.xf}²/(${B13.n0} − ${B13.xf})² ≈ ${fr(B13.k, 1)}.`],
    [`<i>K</i> ≈ ${fr(B13.xf / (B13.n0 - B13.xf), 1)}`, false, 'Tu as oublié les carrés : il y a deux produits en haut et deux réactifs en bas.', 'Combien de quantités au numérateur, et au dénominateur ?'],
    [`<i>K</i> ≈ ${fr(1 / B13.k, 2)}`, false, 'Le quotient est renversé : l’ester et l’eau, qui se forment, vont en haut.', 'Quelles espèces sont les produits ?']]) } },
{ cle: 'bac13-exces', beat: 6, scene: 'carte', set: ct('b13ex'), sujet: 'vérifier un avancement avec K',
  text: ['2-4, une vitesse, se traite avec la cinétique. 2-6 : « S’assurer que la nouvelle valeur de l’avancement de la réaction à l’équilibre est <i>x</i>′<sub>éq</sub> = 78,5 mmol. »', 'La ligne qui le prouve :'],
  verifie: { reveal: [{ p: { rv: 1 }, d: 800 }], ...VF([
    ['78,5² / (71,5 × 21,5) ≈ 4,0', true, `Oui : on retrouve le <i>K</i> de 2-5 (${fr(B13.k2, 2)} contre ${fr(B13.k, 2)}), avec d’autres quantités de départ.`],
    ['78,5² / (21,5 × 21,5) ≈ 13', false, 'Tu as donné la même quantité restante aux deux réactifs. Il reste 150 − 78,5 d’acide, et 100 − 78,5 d’éthanol.', 'Calcule séparément ce qui reste de chaque réactif.'],
    ['78,5 / (71,5 × 21,5) ≈ 0,05', false, 'Il manque l’eau au numérateur : elle se forme autant que l’ester.', 'Combien de produits y a-t-il dans le quotient ?']]) } },
{ cle: 'bac12-rendement', beat: 6, scene: 'carte', set: ct('b12'), sujet: 'un rendement à partir de masses',
  text: ['PC 2012 : « Partant d’une masse <i>m</i><sub>A</sub> = 38,5 g d’alcool ROH, on obtient à la fin de la réaction une masse <i>m</i><sub>E</sub> = 2 g d’ester <i>E</i>. »', '2-3-a : « Calculer le rendement <i>r</i> de cette réaction. »'],
  verifie: { ...VF([
    [`<i>r</i> ≈ ${fr(B12.r, 1)} %`, true, `Oui : <i>n</i>(E) = ${fr(B12.nE, 4)} mol pour ${fr(B12.nA, 3)} mol d’alcool.`],
    [`<i>r</i> ≈ ${fr(B12.rMasse, 1)} %`, false, 'Tu as divisé des masses. Un rendement compare des quantités de matière : passe par <i>M</i>.', 'Un gramme d’alcool et un gramme d’ester contiennent-ils autant de molécules ?'],
    [`<i>r</i> ≈ ${PCT_RAPPEL} %`, false, 'C’est le résultat de l’éthanol, pas de cet alcool. Le sujet donne des masses : calcule.', 'As-tu utilisé les données de ce sujet ?']]),
    apres: { html: `<p class="small">Les deux tiers valent pour l’acide éthanoïque et un alcool simple comme l’éthanol. ROH, le linalol, est un alcool très encombré : le rendement est bien plus faible.</p>` } } },
{ cle: 'bac12-methodes', beat: 6, scene: 'carte', set: ct('b12m'), sujet: 'augmenter un rendement',
  text: ['2-3-b : « Proposer deux méthodes différentes permettant l’augmentation du rendement de cette réaction. »', 'Lesquelles conviennent ?'],
  verifie: { ...VF([
    ['un réactif en excès ; l’eau enlevée', true, 'Oui : les deux déplacent l’équilibre dans le sens direct.'],
    ['un catalyseur ; un chauffage plus fort', false, 'Ces deux gestes changent la durée. Le rendement, c’est le palier.', 'Lesquels des gestes essayés ont fait monter le palier ?'],
    ['un catalyseur ; un réactif en excès', false, 'Le catalyseur ne change pas la quantité d’ester à la fin : il faut deux gestes qui la changent.', 'Chaque méthode proposée change-t-elle la quantité finale ?']]),
    apres: { html: '<p class="small">On peut aussi remplacer l’acide par son anhydride : la réaction devient totale. C’est le chapitre suivant.</p>' } } },
{ cle: 'bac-redige', beat: 6, scene: 'carte', set: ct('b15'), sujet: 'composition et rendement, rédigés',
  text: ['Au rattrapage 2015 : « On mélange le volume <i>V</i><sub>A</sub> = 28,6 mL d’acide (A) pur, avec la quantité de matière <i>n</i><sub>B</sub> = 0,50 mol de l’alcool (B). […] on obtient une quantité de la phéromone (P), de masse <i>m</i><sub>P</sub> = 43,40 g. »',
    '2-3 b) « Déterminer, à l’aide du tableau descriptif, la composition molaire du mélange réactionnel à l’équilibre. » c) « Calculer le rendement r de la synthèse de la phéromone (P). »'],
  redige: { sur: 1.5, consigne: 'Prends une feuille. Écris le tableau, les calculs, puis le rendement. Ensuite, on compare. Les masses molaires sont sur la carte.',
    indices: ['Commence par la quantité de matière d’acide : une masse vient du volume et de ρ, puis de M.', 'La quantité de phéromone obtenue est l’avancement à l’équilibre.'],
    lignes: [
      { t: `J’ai calculé <i>n</i><sub>A</sub> = ρ<i>V</i><sub>A</sub>/<i>M</i> ≈ ${fr(B15.nA, 2)} mol.`, p: 0.25 },
      { t: `J’ai trouvé <i>x</i><sub>éq</sub> = <i>m</i><sub>P</sub>/<i>M</i>(P) ≈ ${fr(B15.x, 2)} mol.`, p: 0.25 },
      { t: `J’ai la composition : ${fr(B15.x, 2)} mol de phéromone et d’eau, ${fr(B15.acide, 2)} mol d’acide et ${fr(B15.alcool, 2)} mol d’alcool.`, p: 0.5 },
      { t: 'J’ai écrit <i>r</i> = <i>x</i><sub>éq</sub>/<i>x</i><sub>max</sub>, avec <i>x</i><sub>max</sub> la quantité du réactif limitant.', p: 0.25 },
      { t: `J’ai la valeur : <i>r</i> ≈ ${P(B15.r)} %.`, p: 0.25 }],
    note: 'Le sujet compte 1 point pour b) et 0,5 point pour c). Le partage ligne par ligne est le nôtre. Une autre méthode juste compte.' } },

/* ===== 7. bilan ===== */
{ cle: 'retour', beat: 7, scene: 'carte', set: ct('retour'), sujet: 'combiner les deux sortes de gestes',
  text: ['Dernière question, pour le chimiste : il n’a que 1,00 mol d’un acide cher et veut plus de 0,90 mol d’ester, sans attendre des mois.', 'Il prend…'],
  verifie: { ...VF([
    ['4 mol d’éthanol et de l’acide sulfurique', true, `Oui : un grand excès monte le palier à ${fr(X_4, 2)} mol, le catalyseur y mène vite.`],
    ['1 mol d’éthanol et de l’acide sulfurique', false, `Le palier reste ${ne} mol : le catalyseur fait seulement arriver plus tôt.`, 'Ce mélange monte-t-il le palier au-dessus de 0,90 ?'],
    ['4 mol d’éthanol à froid, sans catalyseur', false, 'Le palier est assez haut, mais il faudrait des mois pour l’atteindre.', 'Le palier est haut : et la durée ?']]),
    apres: { html: `<p class="small">Avec 4 mol d’éthanol, <i>x</i><sub>éq</sub> ≈ ${fr(X_4, 2)} mol. Un geste pour aller loin, un geste pour aller vite.</p>` } } },
{ cle: 'fin', beat: 7, scene: 'end', seq: [{ p: { n: 7 }, d: 3600, w: 300 }],
  text: ['Fin de la leçon. La courbe de ton parfumeur n’a plus de secret.'],
  html: () => profileHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  ester: { t: 'ester', d: 'Une molécule qui porte le groupe –CO–O– entre deux chaînes carbonées. Beaucoup sentent bon : on en met dans les parfums et les arômes.' },
  catalyseur: { t: 'catalyseur', d: 'Une espèce qui accélère une réaction sans figurer dans son bilan : on la retrouve à la fin.' },
  anhydride: { t: 'anhydride d’acide', d: 'Une molécule qui porte –CO–O–CO–. Il réagit avec un alcool plus vite et plus complètement que l’acide : chapitre suivant.' },
  equilibre: { t: 'équilibre dynamique', d: 'L’état où les quantités ne changent plus parce que les deux sens de la réaction vont à la même vitesse.' },
  avancement: { t: 'avancement', d: '<i>x</i>, en mol : la quantité qui a réagi depuis le début. Il sert à écrire le tableau.' },
  solvant: { t: 'solvant', d: 'L’espèce présente en très grande quantité qui dissout les autres, comme l’eau d’une solution. Ici l’eau est formée en petite quantité : ce n’est pas un solvant.' },
  rendement: { t: 'rendement', d: 'La quantité obtenue, divisée par la quantité qu’on obtiendrait si la réaction était totale. On le donne souvent en pourcentage.' },
};

/* ---------- la fin ---------- */
const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return !st || j == null ? null : !!st.pari.opts[j].juste; };
function profileHTML() {
  const { phrase } = ctx.bilan();
  const Q = [
    [ctx.juste('eau-compte'), 'l’eau compte dans K', 'l’exercice 4'],
    [ctx.juste('plus-vite-plus-loin'), 'un catalyseur ne donne pas plus d’ester', 'l’exercice 9'],
    [ctx.juste('exces-qr'), 'ajouter un réactif change <i>Q</i><sub>r</sub>, pas <i>K</i>', 'l’exercice 6'],
    [ctx.juste('bac12-rendement'), 'un rendement compare des moles', 'l’exercice 7']];
  const rows = Q.map(([ok, t, exo]) => `<li class="${ok === true ? 'ok' : ok === false ? 'ko' : ''}">${ok === true ? '✓' : ok === false ? '✗' : '·'} ${t}${ok === false ? ` : refais ${exo}` : ''}</li>`).join('');
  const bets = [];
  const b1 = bet('quatre-leviers'); if (b1 != null) bets.push(b1 ? 'à l’énigme, tu avais vu les deux bons gestes' : 'à l’énigme, chauffer ou le catalyseur t’avait tenté');
  const b2 = bet('catalyseur-pari'); if (b2 != null) bets.push(b2 ? 'tu avais prévu le même palier avec le catalyseur' : 'tu pensais que le catalyseur changeait le palier ou pas la vitesse');
  const b3 = bet('depart-ester'); if (b3 != null) bets.push(b3 ? 'tu avais prévu que les deux ballons se rejoignent' : 'le second ballon t’a surpris');
  return `<p class="res">${phrase}</p><a class="lien-exos" href="/pilote/esterification/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><div class="pari-k">Les pièges</div><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(' ; ')}.</p>` : ''}<div class="next"><div class="pari-k">Dans les exercices</div><ol><li>Reconnaître les groupes.</li><li>Nommer un ester.</li><li>Écrire l’équation.</li><li>Calculer K ou la composition.</li><li>Un réactif en excès.</li><li>Un ajout à l’équilibre.</li><li>Calculer un rendement.</li><li>Doser l’acide restant.</li><li>Le bon geste.</li></ol></div></details>`;
}

STEPS.forEach((st) => {
  if (st.ctl === 'temps') st.need = () => S.tps >= 1;
  if (st.ctl === 'trace') st.need = () => !!S.trace;
  if (st.ctl === 'calc') st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok);
  if (st.ctl === 'alcool') st.need = () => S.bxOk;
  st.etats = st.ctl === 'temps' ? [{ p: { t: 1, pal: 1, pts: 1 } }] : st.ctl === 'calc' ? [{ p: CALC[st.cle].p }] : st.ctl === 'trace' ? [{ p: { tr: 1 } }] : st.etats;
});

/* « Passer » : le bouton des deux questions d'entrée */
const surSaut = (e) => { const b = e.target.closest && e.target.closest('[data-aller]'); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
root.addEventListener('click', surSaut);

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  etat: () => ({ tps: S.tps, trace: S.trace && S.trace.map((x) => Math.round(x * 1000) / 1000), calc: S.calc, bx: S.bx, bxOk: S.bxOk }),
  retablir(o) {
    S.tps = Number.isFinite(o.tps) ? o.tps : 0; S.trace = Array.isArray(o.trace) && o.trace.length > 9 ? o.trace : null; scenes.courbe.trVals = S.trace;
    S.calc = o.calc || {}; S.bx = Number.isFinite(o.bx) ? o.bx : 1; S.bxOk = !!o.bxOk;
  },
  reset() { S.tps = 0; S.trace = null; S.calc = {}; S.bx = 1; S.bxOk = false; scenes.courbe.trVals = null; },
  plain: (s) => s.replace(/⇄/g, ' double flèche ').replace(/ ?%/g, ' pour cent').replace(/–/g, ' ').replace(/₂/g, ' 2').replace(/₃/g, ' 3').replace(/→/g, ' flèche '),
  quitter() { if (geste) { geste.stop(); geste = null; } },
  demonter() { if (geste) geste.stop(); root.removeEventListener('click', surSaut); },
};
});
}
