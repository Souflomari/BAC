/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes : compléments SM » (format v3) : zⁿ = a, le calcul trigonométrique, composer des transformations,
 * angles, barycentre et cocyclicité. Plan d'auteur : docs/refonte/specs/complexes-4.md ; règles :
 * docs/refonte/07-regles-du-format.md. Suite de la leçon `complexes-3` ; réservée aux filières SM.
 *
 * Neuf parties, 34 étapes : ce qu'il faut savoir (Moivre), l'énigme (z³ = 1 : combien de solutions ?), résoudre zⁿ = a, le
 * calcul trigonométrique (cos 3x, l'angle moitié et son signe, les formules de transformation), le retour à l'énigme (la
 * pause, le rappel, puis le sujet SM 2023, 3)a)), composer des transformations, angles et barycentre, au bac (SM 2021
 * commenté, SM 2017 à compléter), puis le bilan.
 *
 * Les scènes vivent dans complexes-4-scenes-{a,b,c}.js, les outils et les nombres dans complexes-4-outils.js (corps exact :
 * complexes-2-corps.js) ; le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune
 * valeur numérique affichée n'est tapée à la main : elle sort d'un calcul de complexes-4-outils.js.
 */
import { monterLecon } from "./noyau";
import * as T from "./complexes-4-outils";
import { scenesA } from "./complexes-4-scenes-a";
import { scenesB } from "./complexes-4-scenes-b";
import { scenesC } from "./complexes-4-scenes-c";

const { fr, ent, M, H, S, TX, EK, AH, AS, piS, expQ, fracC, exStr, SAV, POLY, UNITE, J, RA, DEV, MO, MS, TR, DI, RP, U, CR, RR, CT, CH, CP, AD, CC, BA, B21, B17, Q2, Q4, NS, NCRAN, LECT, SUBS, ZN } = T;
const NNB = " ";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {scenes,S:ST}=ctx;
const $=ctx.$;
const O=T.outilsScene(ctx);
const {ty}=O;

/* ---------- petits morceaux de texte ---------- */
const I='<i>i</i>', Z='<i>z</i>', X='<i>x</i>', Y='<i>y</i>', N='<i>n</i>', K='<i>k</i>', Zn=ZN.html;
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const ex=a=>sup('<i>e</i>',`<i>i</i>${a}`);                         // e^{ia}, l'argument a écrit en html
const exm=a=>sup('<i>e</i>',`−<i>i</i>${a}`);                      // e^{−ia}
const NW=s=>`<span class="nw">${s}</span>`;
const sv=h=>h.replace(/<i>(.*?)<\/i>/g,'*$1*').replace(/<sup>(.*?)<\/sup>/g,'^{$1}');   // html → balisage de scène
const V=(a,b)=>`<i>${a}</i>${b||''}`;
const PL0={vue:'u',axeI:1,lab:1,sub:'',pts:'',pv:0,segs:'',lines:'',circ:'',arcs:'',ar:0,rot:'',u:0,spir:-1,note:'',nv:0};
const PL=o=>({...PL0,...o});
const OD=o=>({f:'',fs:'',cb:0,sup:0,ti:'',sub:'',...o});
const SD=o=>({q:0,qr:0,r1:0,r2:0,r3:0,...o});
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
// un pari de prédiction : [texte, retour], aucune option juste : la suite tranche
const BET=t=>({opts:t.map(([x,fb])=>({t:x,fb}))});
const LAB_SOL='Les solutions ?';
const pi2=piS([1,2]);

/* les quatre copies du bilan (scène `quiz`) : la copie, puis ce que la révélation en dit */
const QR=`*u*^{*n*}`;
const COPIES=[
  {tag:'Copie 1 sur 4',big:`((*a* − *d*)/(*b* − *d*)) ÷ ((*a* − *c*)/(*b* − *c*)) = ${T.Q1.rap}`,r1:`quatre points alignés donnent aussi un réel`,r2:`*A*(0), *B*(1), *C*(2), *D*(3) : le quotient vaut ${fracC(Q4.alignes.rap,'svg')}`},
  {tag:'Copie 2 sur 4',big:`*z*′ − *i* = ${Q2.k}*i*(*z* − *i*)`,r1:`pour *z* = *i*, *z*′ = *i* : Ω est fixe`,r2:`${Q2.k}*i* = ${Q2.k}${T.expStr(6,'svg')} : rotation et homothétie`},
  {tag:'Copie 3 sur 4',big:`(*z* − *a*)/(*z* − *b*) imaginaire pur non nul`,r1:`angle droit en *M* : le cercle de diamètre [*AB*]`,r2:`le module 1 donnait la médiatrice`},
  {tag:'Copie 4 sur 4',big:`1 + ${T.expStr(Q4.k,'svg')} = 2cos(${AS(Q4.demi)})${T.expStr(Q4.demi,'svg')}`,r1:`2cos(${AS(Q4.demi)}) = ${exStr(T.R(0,-1)).replace('-','−')} < 0`,r2:`1 + ${T.expStr(Q4.k,'svg')} = ${S(Q4.z)}`}];
const FIN=[
  [`${ZN.svg} = *a*, *a* ≠ 0 : *n* solutions.`,['Les sommets d’un polygone régulier, de rayon |*a*|^{1/*n*}.']],
  [`cos 3*x* = 4cos^{3}*x* − 3cos *x*.`,['La formule de Moivre lue à l’envers : développer.']],
  [`1 + *e*^{*iθ*} = 2cos(*θ*/2)*e*^{*iθ*/2}, signe compris.`,['*e*^{*ix*} − *e*^{*iy*} porte le facteur 2*i*.']],
  [`Composer : les angles s’ajoutent, les rapports se multiplient.`,[]],
  [`(*z* − *a*)/(*z* − *b*) imaginaire pur non nul : le cercle de diamètre [*AB*], privé de *A* et de *B*.`,[]],
  [`Cocycliques : un quotient de quotients réel.`,['Et *A*, *B*, *C* non alignés.']]];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,COPIES,FIN);

/* ---------- le script ---------- */
const BEATS=[
  {name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’énigme',court:'Énigme'},{name:'Résoudre zⁿ = a',court:'zⁿ = a'},{name:'Le calcul trigonométrique',court:'Trigo'},{name:'Retour à l’énigme',court:'Retour'},{name:'Composer des transformations',court:'Composées'},{name:'Angles et barycentre',court:'Géométrie'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}
];
const HB=z=>H(z).replace('½','(1/2)');
const LAB_LIGNE=`La ligne suivante${NNB}?`;
const xy=`(${X} + ${Y})/2`, xmy=`(${X} − ${Y})/2`;
const EXY=ex(xy);

const STEPS=[
/* ===== 0. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:0,scene:'savoir',set:SD({q:1}),ctl:'saut',sujet:'la formule de Moivre',
  text:['Un test avant l’énigme. Réussi du premier coup, il te permet de passer le rappel.',{t:`${NW(`(${EK(SAV.k)})${sup('',SAV.n)} = ?`)}`,fort:true}],
  verifie:{...VF([
    [EK(SAV.ok),true,`Oui : l’exposant ${SAV.n} multiplie l’argument, ${AH(SAV.k)} × ${SAV.n} = ${AH(SAV.ok)}.`],
    [SAV.prod,false,`Tu as pris la puissance pour un produit par ${SAV.n} : le module reste 1, et c’est l’argument qui est multiplié.`,`(${EK(SAV.k)})${sup('',SAV.n)} = ${EK(SAV.k)} × ${EK(SAV.k)} × ${EK(SAV.k)} × ${EK(SAV.k)} : que deviennent les exposants ?`],
    [SAV.divS,false,`Tu as divisé l’argument par ${SAV.n} : la puissance le multiplie.`,`Moivre : l’argument est-il multiplié ou divisé par ${SAV.n} ?`]]),
    reveal:[{p:{qr:1},d:700}],
    apres:{tex:[[String.raw`(re^{i\theta})^n=r^ne^{in\theta}`,`(<i>r</i>${ex('θ')})<sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup>${ex('<i>n</i>θ')}`]]}}},
{cle:'sav-rappel',beat:0,scene:'savoir',set:SD({}),seq:[{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:600},{p:{r3:1},d:700,w:600}],
  text:['Trois faits serviront dans toute la leçon.',{t:`La formule de Moivre : ${NW(`(<i>r</i>${ex('θ')})<sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup>${ex('<i>n</i>θ')}`)}.`,a:0},{t:`Les formules d’Euler, de la leçon précédente : ${NW(`${ex('<i>a</i>')} + ${sup('<i>e</i>','−<i>ia</i>')} = 2cos <i>a</i>`)}.`,a:1},{t:`Le demi-tour autour de O : ${NW(`−${ex('α')} = ${ex('(α + π)')}`)}.`,a:2}]},

/* ===== 1. l'énigme ===== */
{cle:'polygone-pari',beat:1,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'z3',pv:1,segs:'z3',arcs:'z3',ar:0,sub:SUBS.z3}),sujet:'les solutions de z³ = 1',
  text:[`Dans ℝ, l’équation ${NW(`<i>x</i>${sup('',POLY.n)} = 1`)} n’a qu’une solution : 1.`,`Dans ℂ, cherche les nombres ${Z} tels que ${NW(`${Zn.replace('<i>n</i>',POLY.n)} = 1`)}.`,{t:'Combien de solutions ?',fort:true}],
  pari:{...BET([
    ['une seule',`C’est vrai dans ℝ. Dans ℂ, un point du cercle peut tourner ${POLY.n} fois et revenir à 1. Regarde.`],
    ['deux',`Tu as pensé à ${NW(`<i>x</i>² = 1`)}, qui en a deux. Ici ${NW(`(−1)${sup('',POLY.n)} = ${fr((-1)**POLY.n,0)}`)} : −1 n’est pas solution. Regarde.`],
    ['trois',`Avec ${NW(`${Z} = ρ${ex('α')}`)} : ${NW(`ρ${sup('',POLY.n)} = 1`)} et ${NW(`${POLY.n}α ≡ 0 [2π]`)}, donc ρ = 1. Reste à voir quels α, et pourquoi ${POLY.n} : regarde.`],
    ['une infinité',`Chaque α tel que ${NW(`${POLY.n}α ≡ 0 [2π]`)} convient, mais beaucoup donnent le même point. Regarde.`]]),
    reveal:[{p:{pv:2},d:900},{p:{pv:3},d:900},{p:{ar:1},d:1000},{p:{pv:4},d:900}],
    apres:{html:`${POLY.n===3?'Trois':POLY.n} solutions : 1 et deux points du cercle. Multiplier ${POLY.n} fois par l’un d’eux ramène à 1. Combien pour ${NW(`${Zn} = 1`)}, et à quels angles ?`}}},
{cle:'polygone-curseur',beat:1,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'r3',pv:1,segs:'r3',sub:LECT[3]}),ctl:'n',need:()=>!!(ST.nOk||ST.nMontre),needLabel:'Fais glisser n d’abord',sujet:'les solutions de zⁿ = 1',
  text:[`Fais glisser ${N} : les points sont les solutions de ${NW(`${Zn} = 1`)}.`]},

/* ===== 2. résoudre zⁿ = a ===== */
{cle:'racines-unite',beat:2,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'z6',pv:1,segs:'z6',sub:`${ZN.svg} = 1`}),sujet:'les solutions de zⁿ = 1',
  text:[`Cherche les solutions sous la forme ${NW(`${Z} = ρ${ex('α')}`)}, avec ρ > 0.`],
  deriv:[{tex:String.raw`z^n=\rho^ne^{in\alpha}`,alt:`${Zn} = ρ${sup('',N)}${ex('<i>n</i>α')}`,r:'La formule de Moivre.'},
    {tex:String.raw`z^n=1\iff\rho=1\ \text{et}\ n\alpha\equiv0\ [2\pi]`,alt:`${Zn} = 1 ⇔ ρ = 1 et ${N}α ≡ 0 [2π]`,r:`Deux complexes non nuls égaux ont même module et même argument, à 2π près. Et ρ${sup('',N)} = 1 avec ρ > 0 donne ρ = 1.`}],
  pari:{label:LAB_SOL,...VF([
    [UNITE.opts[0],true,`Oui : ${NW(`${N}α = 2${K}π`)} donne α = 2${K}π/${N}, et ${K} de 0 à ${N} − 1 donne ${N} valeurs distinctes.`],
    [UNITE.opts[1],false,`Tu as lu ${NW(`${N}α ≡ 0`)} à π près : ${NW(`(${ex(`${K}π/${N}`)})${sup('',N)} = ${ex(`${K}π`)}`)} vaut −1 pour ${K} impair. Un point sur deux n’est pas solution, et il en manque la moitié. Le pas est 2π/${N}.`,`Pour ${N} = ${UNITE.t.n} et ${K} = ${UNITE.t.k} : ${NW(`(${expQ([UNITE.t.k,UNITE.t.n])})${sup('',UNITE.t.n)}`)} = ? Vaut-il 1 ?`],
    [UNITE.opts[2],false,`Deux erreurs : le pas est 2π/${N}, et avec le bon pas ${K} = ${N} redonne ${K} = 0 ; il y a ${N} solutions, pas ${N} + 1.`,`Teste ${N} = ${UNITE.t.n}, ${K} = ${UNITE.t.k} : ${NW(`(${expQ([UNITE.t.k,UNITE.t.n])})${sup('',UNITE.t.n)}`)} vaut-il 1 ? Puis compte les valeurs de ${K} dans {0, …, ${N}}.`]]),
    reveal:[{p:{pv:6},d:2600},{p:{pv:7},d:900},{p:{pv:8},d:900}],
    apres:{tex:[[String.raw`z_k=e^{i\frac{2k\pi}{n}},\quad k\in\{0,1,\dots,n-1\}`,`${V('z')}<sub>${K}</sub> = ${ex(`2${K}π/${N}`)}, ${K} ∈ {0, 1, …, ${N} − 1}`]],html:`Chaque pas de ${K} ajoute 2π/${N} ; ${K} = ${N} fait un tour complet et revient à 1. Ce sont les [[racine-n|racines ${N}-ièmes de l’unité]] : les sommets d’un polygone régulier à ${N} côtés, inscrit dans le cercle de centre O et de rayon 1. <b>${Zn} = 1 a exactement ${N} solutions.</b>`}}},
{cle:'racines-j',beat:2,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'j',pv:1,segs:'j',sub:`${ZN.svg.replace('*n*',POLY.n)} = 1`}),sujet:'la somme 1 + j + j²',
  text:[`Pour ${N} = ${POLY.n}, on note ${NW(`<i>j</i> = ${EK(J.k)}`)} : les solutions de ${NW(`${Zn.replace('<i>n</i>',POLY.n)} = 1`)} sont 1, <i>j</i> et <i>j</i>².`,`Et ${NW(`<i>j</i>² = ${EK(-J.k)}`)}, le conjugué de <i>j</i>.`,{t:`${NW(`1 + <i>j</i> + <i>j</i>² = ?`)}`,fort:true}],
  pari:{...VF([
    [H(J.somme),true,`Oui : la somme d’un nombre et de son conjugué est réelle, et ici elle vaut ${H(J.jj2)}.`],
    [H(J.mal),false,`Tu as pris cos ${AH(J.k)} pour +½ : le point <i>j</i> est à gauche de l’axe des imaginaires, donc cos ${AH(J.k)} = −½.`,`cos ${AH(J.k)} : le point <i>j</i> est-il à droite ou à gauche de l’axe des imaginaires ?`],
    [H(J.diff),false,`Tu as pris la différence <i>j</i> − <span class="ov"><i>j</i></span> au lieu de la somme : <i>j</i> + <span class="ov"><i>j</i></span> est réel.`,`Un nombre et son conjugué : leur somme est réelle. Que vaut <i>j</i> + <span class="ov"><i>j</i></span> ?`]]),
    reveal:[{p:{pv:2},d:1200},{p:{pv:3},d:600}],
    apres:{html:`${NW(`<i>j</i> + <i>j</i>² = <i>j</i> + <span class="ov"><i>j</i></span> = 2cos ${AH(J.k)} = ${H(J.jj2)}`)}, donc ${NW('1 + <i>j</i> + <i>j</i>² = 0')}. C’est la question 1 du sujet SM 2022 : « Vérifier que : ${NW(`<i>j</i>${sup('',UNITE.t.n)} = 1`)} et ${NW('1 + <i>j</i> + <i>j</i>² = 0')} » (0,5).`}}},
{cle:'racines-a',beat:2,scene:'plan',d:1,set:PL({vue:'r2',circ:'r2',pts:'a',pv:1,segs:'a',sub:SUBS.ra}),sujet:'les solutions de z³ = 8i',
  text:['Même méthode, avec un second membre qui n’est pas 1.'],
  deriv:[{tex:String.raw`8i=8e^{i\frac{\pi}{2}}`,alt:`${RA.R}${I} = ${RA.R}${ex(pi2)}`,r:`|${RA.R}${I}| = ${RA.R}, et ${RA.R}${I} est sur la demi-droite des imaginaires positifs.`},
    {tex:String.raw`z^3=8i\iff\rho^3=8\ \text{et}\ 3\alpha\equiv\frac{\pi}{2}\ [2\pi]`,alt:`${Zn.replace('<i>n</i>',RA.n)} = ${RA.R}${I} ⇔ ρ${sup('',RA.n)} = ${RA.R} et ${RA.n}α ≡ ${pi2} [2π]`,r:'Même module, même argument.'}],
  pari:{label:LAB_SOL,...VF([
    [RA.opts[0],true,`Oui : ${NW(`ρ${sup('',RA.n)} = ${RA.R}`)} donne ρ = ${RA.rho}, et ${NW(`${RA.n}α = ${pi2} + 2${K}π`)} donne ${NW(`α = ${piS(T.RA.fausse.phi)} + 2${K}π/${RA.n}`)}.`],
    [RA.opts[1],false,`Tu as gardé ${pi2} comme argument : ${NW(`${RA.n}α ≡ ${pi2} [2π]`)} se divise par ${RA.n}, α = ${piS(RA.fausse.phi)} + 2${K}π/${RA.n}.`,`${NW(`${RA.n}α = ${pi2} + 2${K}π`)} : que vaut α ?`],
    [RA.opts[2],false,`Deux erreurs : ${NW(`ρ${sup('',RA.n)} = ${RA.R}`)} donne ρ = ${RA.rho}, pas ${RA.R} ; et l’argument ${pi2} se divise par ${RA.n}.`,`${NW(`ρ${sup('',RA.n)} = ${RA.R}`)} : que vaut ρ ? Et α, si ${NW(`${RA.n}α = ${pi2} + 2${K}π`)} ?`]]),
    reveal:[{p:{pv:2},d:1100},{p:{pv:3},d:700},{p:{pv:4},d:700},{p:{pv:5},d:700},{p:{pv:6},d:800}],
    apres:{tex:[[String.raw`z_k=R^{1/n}e^{i\frac{\Phi+2k\pi}{n}}\quad(a=Re^{i\Phi})`,`${V('z')}<sub>${K}</sub> = <i>R</i><sup>1/${N}</sup>${ex(`(Φ + 2${K}π)/${N}`)} pour <i>a</i> = <i>R</i>${ex('Φ')}`]],html:`Vérifie : ${NW(`(${H(RA.r[2])})${sup('',RA.n)} = −${RA.rho**RA.n}${I}${sup('',RA.n)} = ${H(RA.a)}`)}. Les solutions de ${Zn} = <i>a</i>, <i>a</i> ≠ 0, sont les sommets d’un polygone régulier à ${N} côtés, inscrit dans le cercle de centre O et de rayon |<i>a</i>|<sup>1/${N}</sup>.`}}},

/* ===== 3. le calcul trigonométrique ===== */
{cle:'developper',beat:3,scene:'onde',d:1,set:OD({f:'c3x',cb:1,fs:'dev3',sup:0,ti:`Cosinus de ${DEV.n}*x*`,sub:`la courbe de cos ${DEV.n}*x*`}),sujet:'développer cos 3x',
  text:[`Moivre se lit aussi dans l’autre sens : ${NW(`cos ${DEV.n}${X} + ${I} sin ${DEV.n}${X} = (cos ${X} + ${I} sin ${X})${sup('',DEV.n)}`)}.`,'Développe, puis garde la partie réelle.'],
  deriv:[{tex:String.raw`\begin{aligned}(\cos x+i\sin x)^3&=\cos^3x+3i\cos^2x\sin x\\&\quad+3i^2\cos x\sin^2x+i^3\sin^3x\end{aligned}`,alt:`(cos ${X} + ${I} sin ${X})³ = cos³${X} + 3${I} cos²${X} sin ${X} + 3${I}² cos ${X} sin²${X} + ${I}³ sin³${X}`,r:'Le cube d’une somme : (<i>a</i> + <i>b</i>)³ = <i>a</i>³ + 3<i>a</i>²<i>b</i> + 3<i>ab</i>² + <i>b</i>³.'}],
  pari:{label:`La partie réelle, donc cos ${DEV.n}${X} = ?`,...VF([
    [`cos³${X} − 3cos ${X} sin²${X}`,true,`Oui : ${I}² = −1 donne 3${I}²cos ${X} sin²${X} = −3cos ${X} sin²${X}, et ${I}³ = −${I} est imaginaire.`],
    [`cos³${X} + 3cos ${X} sin²${X}`,false,`Tu as oublié que ${I}² = −1 : le terme 3${I}²cos ${X} sin²${X} vaut −3cos ${X} sin²${X}.`,`${I}² = ? Que devient 3${I}²cos ${X} sin²${X} ?`],
    [`cos³${X}`,false,`Tu as pris la partie réelle d’un cube pour le cube de la partie réelle : les termes en ${I}² sont réels aussi.`,`Teste en ${X} = π/3 : cos π = −1. Et cos³(π/3) = ${DEV.val.pc} ?`]]),
    reveal:[{p:{sup:1},d:1400}],
    apres:{tex:[[String.raw`\begin{aligned}\cos 3x&=\cos^3x-3\cos x(1-\cos^2x)\\&=4\cos^3x-3\cos x\end{aligned}`,`cos 3${X} = cos³${X} − 3cos ${X}(1 − cos²${X}) = 4cos³${X} − 3cos ${X}`],[String.raw`\begin{aligned}\sin 3x&=3\cos^2x\sin x-\sin^3x\\&=3\sin x-4\sin^3x\end{aligned}`,`sin 3${X} = 3cos²${X} sin ${X} − sin³${X} = 3 sin ${X} − 4 sin³${X}`]],html:`<b>cos 3${X} = 4cos³${X} − 3cos ${X}.</b> [[developper|Développer]] : écrire cos(${N}${X}) ou sin(${N}${X}) avec des puissances de cos ${X} et de sin ${X}, le chemin inverse de la linéarisation. Au degré 4, le même geste donne cos 4${X} = 8cos⁴${X} − 8cos²${X} + 1.`}}},
{cle:'moitie',beat:3,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'mo1',pv:1,segs:'mo1',arcs:'mo1',ar:0,sub:SUBS.mo}),sujet:'le module et l’argument de 1 + e^{i2π/3}',
  text:[`Une somme, cette fois : ${NW(`1 + ${EK(MO.k)}`)}.`,'Les deux points sont sur le cercle de rayon 1.'],
  pari:{label:`Module et argument de ${NW(`1 + ${EK(MO.k)}`)} ?`,...VF([
    [`module ${MO.faux.somme.mod}, argument ${AH(MO.k)}`,false,`Tu as additionné les modules et les arguments (0 + ${AH(MO.k)}), comme si une somme suivait la règle du produit. Construis le parallélogramme : c’est un losange de côtés 1.`,`Le point ${NW(`1 + ${EK(MO.k)}`)} est-il à distance ${MO.faux.somme.mod} de O ? Construis le parallélogramme de côtés [O1] et [O${EK(MO.k)}].`],
    [`module ${MO.mod}, argument ${AH(MO.arg)}`,true,`Oui : le losange a deux côtés de 1 et un angle de ${AH(MO.k)} ; sa diagonale partage cet angle en deux.`],
    [`module ${MO.mod}, argument ${AH(MO.k)}`,false,`Le module, oui. La diagonale d’un losange partage l’angle en deux : ${AH(MO.arg)}, pas ${AH(MO.k)}.`,`Dans un losange, quel angle la diagonale fait-elle avec le côté [O1] ?`]]),
    reveal:[{p:{pv:2},d:1100},{p:{ar:1},d:1100}],
    apres:{tex:[[String.raw`1+e^{i\theta}=e^{i\theta/2}\left(e^{-i\theta/2}+e^{i\theta/2}\right)=2\cos\dfrac{\theta}{2}\,e^{i\theta/2}`,`1 + ${ex('θ')} = ${ex('θ/2')}(${exm('θ/2')} + ${ex('θ/2')}) = 2cos(θ/2)${ex('θ/2')}`]],html:`[[angle-moitie|L’angle moitié]] : ${ex('θ/2')} en facteur, puis Euler à l’angle θ/2, et le losange devient un calcul valable pour tout θ. Ici ${NW(`1 + <i>j</i> = ${EK(MO.arg)}`)}, le coefficient de ${NW(`${V('z')}′ = (1 + <i>j</i>)${V('z')}`)} du sujet SM 2022 : une rotation de centre O et d’angle ${AH(MO.arg)}. <b>${NW(`1 + ${ex('θ')} = 2cos(θ/2)${ex('θ/2')}.`)}</b>`}}},
{cle:'moitie-signe',beat:3,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'ms1',pv:1,segs:'ms1',sub:SUBS.ms}),sujet:'le signe de 2cos(θ/2)',
  text:[`Même geste pour ${NW(`θ = ${AH(MS.k)}`)} : ${NW(`1 + ${EK(MS.k)} = 2cos(${AH(MS.k/2)})${EK(MS.k/2)}`)}.`],
  pari:{label:`Module et argument de ${NW(`1 + ${EK(MS.k)}`)} ?`,...VF([
    [`module 1, argument ${AH(MS.arg)}`,true,`Oui : ${NW(`2cos ${AH(MS.k/2)} = ${fr(MS.coef,0)}`)} < 0, donc la somme est ${NW(`−${EK(MS.k/2)}`)} : module 1, argument ${AH(MS.k/2)} + π, soit ${AH(MS.arg)}.`],
    [`module ${fr(MS.coef,0)}, argument ${AH(MS.k/2)}`,false,`Tu as pris ${NW(`2cos ${AH(MS.k/2)} = ${fr(MS.coef,0)}`)} pour le module : un module est positif. Le signe passe dans l’argument, par un demi-tour.`,`Un module peut-il être négatif ? Que vaut 2cos ${AH(MS.k/2)} ?`],
    [`module 1, argument ${AH(MS.fauxArg)}`,false,`Tu as pris −${V('z')} pour le conjugué : arg(−${V('z')}) = arg ${V('z')} + π, et non −arg ${V('z')}.`,`${EK(MS.fauxArg)} = ${EK(MS.k)} : la somme serait égale à l’un de ses termes. Le demi-tour ajoute π à l’argument : ${AH(MS.k/2)} + π = ?`]]),
    reveal:[{p:{pv:2},d:1100},{p:{pv:3},d:900}],
    apres:{html:`${NW(`2cos ${AH(MS.k/2)} = ${fr(MS.coef,0)}`)} : ${NW(`1 + ${EK(MS.k)} = −${EK(MS.k/2)} = ${ex(`(${AH(MS.k/2)} + π)`)} = ${EK(MS.arg)}`)}. Avant de lire module et argument, regarde le signe de 2cos(θ/2). <b>2cos(θ/2) < 0 : module −2cos(θ/2), argument θ/2 + π.</b>`}}},
{cle:'transformation',beat:3,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'tr1',pv:1,segs:'tr1',arcs:'tr1',ar:0,sub:`*e*^{*ix*} + *e*^{*iy*}`}),sujet:'cos x + cos y',
  text:[`Deux points du cercle, cette fois : ${NW(`${ex(X)} + ${ex(Y)}`)}.`,'Mets en facteur l’angle moyen.'],
  deriv:[{tex:String.raw`e^{ix}+e^{iy}=e^{i\frac{x+y}{2}}\left(e^{i\frac{x-y}{2}}+e^{-i\frac{x-y}{2}}\right)`,alt:`${ex(X)} + ${ex(Y)} = ${EXY}(${ex(xmy)} + ${exm(xmy)})`,r:`${NW(`${EXY} × ${ex(xmy)} = ${ex(X)}`)}.`},
    {tex:String.raw`=2\cos\dfrac{x-y}{2}\,e^{i\frac{x+y}{2}}`,alt:`= 2cos(${xmy})${EXY}`,r:'Euler, à l’angle (<i>x</i> − <i>y</i>)/2.'}],
  pari:{label:`Les parties réelles : ${NW(`cos ${X} + cos ${Y} = ?`)}`,...VF([
    [`2cos(${xy})cos(${xmy})`,true,`Oui : la partie réelle de ${NW(`2cos(${xmy})${EXY}`)} est 2cos(${xmy}) × cos(${xy}).`],
    [`cos(${xy})cos(${xmy})`,false,`Tu as perdu le facteur 2 : la partie réelle de ${NW(`2cos(${xmy})${EXY}`)} est 2cos(${xmy}) × cos(${xy}).`,`Teste ${X} = ${AH(TR.x)}, ${Y} = ${AH(TR.y)} : cos ${X} + cos ${Y} = ${rS(T.radd(T.cosSin(TR.x)[0],T.cosSin(TR.y)[0]))}. Et cos ${AH(TR.m)} cos ${AH(TR.d)} = ${rS(T.rmul(T.cosSin(TR.m)[0],T.cosSin(TR.d)[0]))} ?`],
    [`2sin(${xy})cos(${xmy})`,false,`Tu as pris la partie imaginaire : la partie réelle de ${EXY} est cos(${xy}).`,`La partie réelle de ${EXY} : cos ou sin de ${xy} ?`]]),
    reveal:[{p:{pv:2},d:1300},{p:{ar:1},d:900}],
    apres:{tex:[[String.raw`\cos x+\cos y=2\cos\dfrac{x+y}{2}\cos\dfrac{x-y}{2}`,`cos ${X} + cos ${Y} = 2cos(${xy})cos(${xmy})`],[String.raw`\sin x+\sin y=2\sin\dfrac{x+y}{2}\cos\dfrac{x-y}{2}`,`sin ${X} + sin ${Y} = 2sin(${xy})cos(${xmy})`]],html:`Une somme devient un produit : ce sont des [[formules-transformation|formules de transformation]]. Ici, ${NW(`cos ${AH(TR.x)} + cos ${AH(TR.y)} = 2cos ${AH(TR.m)} cos ${AH(TR.d)} = ${rS(TR.cos)}`)}.`}}},
{cle:'difference',beat:3,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'di1',pv:1,segs:'di1',arcs:'di1',sub:`*e*^{*ix*} − *e*^{*iy*}`}),sujet:'e^{ix} − e^{iy}',
  text:['Une différence, maintenant.','Même geste : l’angle moyen en facteur.'],
  deriv:[{tex:String.raw`e^{ix}-e^{iy}=e^{i\frac{x+y}{2}}\left(e^{i\frac{x-y}{2}}-e^{-i\frac{x-y}{2}}\right)`,alt:`${ex(X)} − ${ex(Y)} = ${EXY}(${ex(xmy)} − ${exm(xmy)})`,r:'Le même facteur qu’à l’étape précédente.'}],
  pari:{label:`Ligne 2 : ${NW(`${ex(X)} − ${ex(Y)} = ?`)}`,...VF([
    [`2${I} sin(${xmy})${EXY}`,true,`Oui : ${NW(`${ex('<i>a</i>')} − ${exm('<i>a</i>')} = 2${I} sin <i>a</i>`)}, avec <i>a</i> = ${xmy}.`],
    [`2 sin(${xmy})${EXY}`,false,`Tu as perdu le ${I} : ${NW(`${ex('<i>a</i>')} − ${exm('<i>a</i>')}`)} est imaginaire pur, 2${I} sin <i>a</i>.`,`Euler : ${NW(`${ex('<i>a</i>')} − ${exm('<i>a</i>')} = ?`)} Teste <i>a</i> = ${pi2} : ${NW(`${EK(6)} − ${EK(-6)} = ${H(T.csub(T.fromPolar(1,6),T.fromPolar(1,-6)))}`)}.`],
    [`2cos(${xmy})${EXY}`,false,`Tu as traité la différence comme la somme : ${NW(`${ex('<i>a</i>')} + ${exm('<i>a</i>')} = 2cos <i>a</i>`)}. Ici, le signe entre les deux termes a changé.`,`${NW(`${ex('<i>a</i>')} + ${exm('<i>a</i>')} = 2cos <i>a</i>`)}. Ici, le signe entre les deux termes a changé.`]]),
    reveal:[{p:{pv:2},d:1000},{p:{pv:3},d:1100},{p:{pv:4},d:1100}],
    apres:{tex:[[String.raw`e^{ix}-e^{iy}=2i\sin\dfrac{x-y}{2}\,e^{i\frac{x+y}{2}}`,`${ex(X)} − ${ex(Y)} = 2${I} sin(${xmy})${EXY}`],[String.raw`\cos x-\cos y=-2\sin\dfrac{x+y}{2}\sin\dfrac{x-y}{2}`,`cos ${X} − cos ${Y} = −2sin(${xy})sin(${xmy})`],[String.raw`\sin x-\sin y=2\cos\dfrac{x+y}{2}\sin\dfrac{x-y}{2}`,`sin ${X} − sin ${Y} = 2cos(${xy})sin(${xmy})`],[String.raw`1-e^{i\theta}=-2i\sin\dfrac{\theta}{2}\,e^{i\theta/2}`,`1 − ${ex('θ')} = −2${I} sin(θ/2)${ex('θ/2')}`]],html:`<b>${NW(`${ex(X)} − ${ex(Y)} = 2${I} sin(${xmy})${EXY}.`)}</b> La différence est l’autre diagonale du losange, perpendiculaire à la première : c’est le facteur ${I}. C’est la question 1)b) du sujet SM 2021 : ${NW(`${I} − ${EK(DI.y)} = 2${I} sin(${AH(DI.d)})${EK(DI.m)} = 2sin(${AH(DI.d)})${EK(11)}`)}.`}}},

/* ===== 4. retour à l'énigme ===== */
{cle:'rappel',beat:4,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'z8',pv:1,segs:'z8'}),sujet:'les solutions de z⁸ = 1',
  text:['Mi-parcours : une pause, puis un rappel.',{t:`${NW(`${Zn.replace('<i>n</i>',RP.n)} = 1`)} : combien de solutions, et quel écart entre deux voisines ?`,fort:true}],
  verifie:{...VF([
    [`${RP.n} solutions, écart ${piS(RP.pas)}`,true,`Oui : ${NW(`${ex(`${K}${piS(RP.pas).replace(/^/,'')}`)}`)}, ${K} de 0 à ${RP.n-1} : ${RP.n} pas de ${piS(RP.pas)} font un tour.`],
    [`${RP.n} solutions, écart ${piS(RP.faux.pas)}`,false,`Tu as pris π/${N} pour le pas : ${RP.n} pas de ${piS(RP.faux.pas)} ne font qu’un demi-tour. Le pas est 2π/${N}.`,`${RP.n} pas égaux font un tour : ${RP.n} × ${piS(RP.faux.pas)} = ?`],
    [`${RP.faux.nbReel} solutions, écart ${piS(RP.faux.pasReel)}`,false,`Tu n’as compté que les solutions réelles, 1 et −1 : dans ℂ, ${NW(`${Zn.replace('<i>n</i>',RP.n)} = 1`)} en a ${RP.n}.`,`${NW(`(${EK(RP.pas[0]*12/RP.pas[1])})${sup('',RP.n)} = ?`)}`]]),
    reveal:[{p:{pv:2},d:1300}],
    apres:{html:`${NW(`${ex(`${K}${piS(RP.pas)}`)}`)}, ${K} de 0 à ${RP.n-1} : un octogone régulier. ${RP.n} pas de ${piS(RP.pas)} font 2π. Les réelles, 1 et −1, n’en sont que deux.`}}},
{cle:'retour',beat:4,scene:'plan',d:1,set:PL({vue:'sp',pts:'a0',pv:1,spir:-1,lines:'oa0',sub:`*A*_{*n*}, d’affixe *u*^{*n*}`}),sujet:'les n pour lesquels O, A₀ et Aₙ sont alignés',
  text:[`Dans l’énigme, tourner ${POLY.n} fois de ${piS([2,POLY.n])} ramenait à 1.`,`Sujet SM 2023, exercice 3 : on a montré en 1)d) que ${NW(`<i>u</i> = (${exStr(T.R(0,-1,0,1))})${EK(U.arg)}`)}, et A<sub><i>n</i></sub> est le point d’affixe <i>u</i><sup><i>n</i></sup>.`],
  html:()=>`<div class="lg-copie lg-enonce"><p>${ty(`<b>3) a)</b> (0,5) Déterminer les entiers <i>n</i> pour lesquels les points O, A<sub>0</sub> et A<sub><i>n</i></sub> sont alignés.`)}</p></div>`,
  pari:{...VF([
    [`${N} = ${U.mult.demi}${K}`,false,`Tu as cherché ${sup('<i>u</i>',N)} réel positif : le retour sur la demi-droite [OA<sub>0</sub>). Aligné permet aussi l’autre côté de O : l’argument vaut 0 ou π.`,`Cherche le plus petit ${N} > 0 pour lequel ${NW(`${N}π/${U.pas}`)} vaut π : où est alors A<sub>${N}</sub> ? Sur la droite (OA<sub>0</sub>) ?`],
    [`${N} = ${U.mult.bon}${K}`,true,`Oui : ${sup('<i>u</i>',N)} a pour argument ${N}π/${U.pas} ; O, A<sub>0</sub>, A<sub><i>n</i></sub> alignés ⇔ ${sup('<i>u</i>',N)} réel ⇔ ${NW(`${N}π/${U.pas} ≡ 0 [π]`)}.`],
    [`${N} = ${U.mult.bon}${K} + ${U.mult.tiers}`,false,`Pour ${N} = ${U.mult.tiers}, ${sup('<i>u</i>',U.mult.tiers)} est un imaginaire pur : (OA<sub>${U.mult.tiers}</sub>) est perpendiculaire à (OA<sub>0</sub>). Aligné demande ${sup('<i>u</i>',N)} réel.`,`${U.mult.tiers} × π/${U.pas} = ${pi2} : A<sub>${U.mult.tiers}</sub> est-il sur l’axe des réels ?`]]),
    reveal:[{p:{spir:12},d:2200},{p:{pv:2},d:900}],
    apres:{html:`${NW(`${sup('<i>u</i>',N)} = (${exStr(T.R(0,-1,0,1))})<sup>${N}</sup>${ex(`${N}π/${U.pas}`)}`)} : le module ne joue pas, l’argument tourne de π/${U.pas} à chaque pas. Aligné avec O et A<sub>0</sub> : argument 0 ou π, donc ${N} multiple de ${U.mult.bon}. Barème du sujet : 0,5. <b>Tourner ${N} fois de π/${U.pas} ramène sur la droite (OA<sub>0</sub>) quand ${NW(`${N}π/${U.pas} ≡ 0 [π]`)}.</b>`}}},

/* ===== 5. composer des transformations ===== */
{cle:'composee-regle',beat:5,scene:'plan',d:1,set:PL({vue:'tr',pts:'cr0',pv:1,rot:'cr0',u:0,arcs:'cr0',ar:0,sub:'Deux transformations à la suite'}),sujet:'le coefficient d’une composée',
  text:[`${NW(`<i>f</i> : ${V('z')}′ = <i>az</i> + <i>b</i>`)}, puis ${NW(`<i>g</i> : ${V('z')}″ = <i>a</i>′${V('z')}′ + <i>b</i>′`)}.`,`La [[composee|composée]] ${NW('<i>g</i> ∘ <i>f</i>')} envoie M sur M″.`],
  deriv:[{tex:String.raw`z''=a'(az+b)+b'`,alt:`${V('z')}″ = <i>a</i>′(<i>az</i> + <i>b</i>) + <i>b</i>′`,r:`On remplace ${V('z')}′.`},
    {tex:String.raw`=(a'a)z+(a'b+b')`,alt:`= (<i>a</i>′<i>a</i>)${V('z')} + (<i>a</i>′<i>b</i> + <i>b</i>′)`,r:'On développe.'}],
  pari:{label:`Le coefficient est <i>a</i>′<i>a</i>. Pour la composée, les angles et les rapports…`,...VF([
    ['les angles s’ajoutent, les rapports se multiplient',true,`Oui : arg(<i>a</i>′<i>a</i>) = arg <i>a</i>′ + arg <i>a</i>, et |<i>a</i>′<i>a</i>| = |<i>a</i>′| × |<i>a</i>|.`],
    ['les angles se multiplient, les rapports s’ajoutent',false,`Tu as interverti les rôles : un produit de complexes ajoute les arguments et multiplie les modules.`,`|<i>a</i>′<i>a</i>| = |<i>a</i>′| × |<i>a</i>| ou |<i>a</i>′| + |<i>a</i>| ? Et arg(<i>a</i>′<i>a</i>) ?`],
    ['les angles s’ajoutent, les rapports s’ajoutent',false,`Tu as additionné les rapports : la règle du produit multiplie les modules.`,'La règle du produit : que font les modules ?']]),
    reveal:[{p:{u:1},d:1200},{p:{pv:2},d:500},{p:{u:2},d:1200},{p:{pv:3},d:500},{p:{ar:1},d:900}],
    apres:{tex:[[String.raw`z''=(a'a)z+(a'b+b')`,`${V('z')}″ = (<i>a</i>′<i>a</i>)${V('z')} + (<i>a</i>′<i>b</i> + <i>b</i>′)`]],html:`Ici ${NW(`${V('z')}′ = ${H(CR.a)}${V('z')}`)} puis ${NW(`${V('z')}″ = ${H(CR.a2)}${V('z')}′`)} : ${NW(`${V('z')}″ = ${H(T.cmul(CR.a2,CR.a))}${V('z')}`)}, d’angle ${pi2} et de rapport 2.`}}},
{cle:'composee-rot',beat:5,scene:'plan',d:1,set:PL({vue:'cr',pts:'rr',pv:1,rot:'rr',u:0,segs:'cr',sub:'Deux rotations'}),sujet:'la composée de deux rotations d’angles opposés',
  text:[`${NW('<i>r</i><sub>1</sub>')} : rotation de centre O, d’angle ${AH(RR.k1)}.`,`${NW('<i>r</i><sub>2</sub>')} : rotation de centre A, d’angle ${`(${AH(RR.k2)})`}.`],
  deriv:[{tex:String.raw`r_1:z'=e^{i\frac{\pi}{3}}z\qquad r_2:z''-2=e^{-i\frac{\pi}{3}}(z'-2)`,alt:`<i>r</i><sub>1</sub> : ${V('z')}′ = ${EK(RR.k1)}${V('z')} ; <i>r</i><sub>2</sub> : ${V('z')}″ − ${H(RR.A)} = ${EK(RR.k2)}(${V('z')}′ − ${H(RR.A)})`,r:'L’écriture d’une rotation.'},
    {tex:String.raw`z''=e^{-i\frac{\pi}{3}}e^{i\frac{\pi}{3}}z+2-2e^{-i\frac{\pi}{3}}`,alt:`${V('z')}″ = ${EK(RR.k2)}${EK(RR.k1)}${V('z')} + 2 − 2${EK(RR.k2)}`,r:`On remplace ${V('z')}′.`}],
  pari:{label:`<i>r</i><sub>2</sub> ∘ <i>r</i><sub>1</sub> est…`,...VF([
    [`la translation de vecteur d’affixe ${NW(H(RR.v))}`,true,`Oui : les deux rotations ont des angles opposés, le coefficient vaut 1, et le terme constant est le vecteur.`],
    [`la translation de vecteur d’affixe ${NW(H(RR.faux.sens))}`,false,`Tu as calculé ${EK(RR.k2)} comme ${EK(RR.k1)} : le sens de <i>r</i><sub>2</sub> est inverse. ${NW(`2${EK(RR.k2)} = ${H(T.cscal(2,T.fromPolar(1,RR.k2)))}`)}.`,`${NW(`${EK(RR.k2)} = cos ${AH(RR.k1)} − ${I} sin ${AH(RR.k1)} = ${H(T.fromPolar(1,RR.k2))}`)}. Calcule ${NW(`2 − 2${EK(RR.k2)}`)}.`],
    [`la translation de vecteur d’affixe ${H(RR.faux.nul)}`,false,`Tu as pris les deux centres en O : ${NW(`${V('z')}″ = ${V('z')}`)}. Le terme ${NW(`2 − 2${EK(RR.k2)}`)} n’est pas nul.`,`Le coefficient vaut 1, mais le terme ${NW(`2 − 2${EK(RR.k2)}`)} est-il nul ?`]]),
    reveal:[{p:{u:1},d:1100},{p:{u:2},d:1300},{p:{pv:2},d:800}],
    apres:{html:`${NW(`${EK(RR.k2)}${EK(RR.k1)} = 1`)} : il reste ${NW(`${V('z')}″ = ${V('z')} + 2 − 2${EK(RR.k2)} = ${V('z')} + ${H(RR.v)}`)}. Deux rotations d’angles θ et θ′ : une rotation d’angle θ + θ′ si ${NW('θ + θ′ ≢ 0 [2π]')}, une translation sinon. <b>Les angles s’annulent : une translation.</b>`}}},
{cle:'composee-trans',beat:5,scene:'plan',d:1,set:PL({vue:'ct',pts:'ct',pv:1,rot:'ct',u:0,sub:'Une rotation, puis une translation'}),sujet:'une rotation suivie d’une translation',
  text:[`<i>r</i> : rotation de centre O, d’angle ${pi2}. <i>t</i> : translation de vecteur d’affixe ${H(CT.b)}.`,`${NW(`<i>t</i> ∘ <i>r</i> : ${V('z')}″ = ${H(CT.a)}${V('z')} + ${H(CT.b)}`)}.`],
  pari:{label:`<i>t</i> ∘ <i>r</i> est…`,...VF([
    [`la rotation d’angle ${pi2} et de centre le point d’affixe ${NW(H(CT.w))}`,true,`Oui : le point fixe vérifie ${NW(`ω = ${H(CT.a)}ω + ${H(CT.b)}`)}, et le coefficient ${H(CT.a)} donne l’angle.`],
    [`la rotation d’angle ${pi2} et de centre le point d’affixe ${H(T.C(0))}`,false,`Tu as gardé le centre de <i>r</i> : O n’est plus fixe, car ${NW(`${H(CT.a)} × 0 + ${H(CT.b)} = ${H(CT.b)}`)}.`,`O est-il fixe ? ${NW(`${H(CT.a)} × 0 + ${H(CT.b)} = ?`)}`],
    [`la translation de vecteur d’affixe ${H(CT.b)}`,false,`Tu as pris la nature de la dernière transformation : le coefficient de ${V('z')} est ${H(CT.a)}, pas 1.`,`Le coefficient de ${V('z')} est ${H(CT.a)}, pas 1 : la composée a-t-elle un point fixe ?`]]),
    reveal:[{p:{pv:2},d:700},{p:{u:1},d:1400}],
    apres:{html:`Le point fixe : ${NW(`ω = ${H(CT.a)}ω + ${H(CT.b)}`)}, donc ${NW(`ω = ${H(CT.b)}/(1 − ${H(CT.a)}) = ${H(CT.w)}`)}. Une rotation suivie d’une translation est une rotation de même angle. De même, une homothétie suivie d’une translation est une homothétie de même rapport : ${NW(`${V('z')}″ = ${H(CT.ex.a)}${V('z')} + ${H(CT.ex.b)}`)} a pour centre ${H(CT.ex.w)}.`}}},
{cle:'composee-homo',beat:5,scene:'plan',d:1,set:PL({vue:'ch',pts:'ch',pv:1,rot:'ch',u:0,sub:'Une homothétie, puis une rotation'}),sujet:'une homothétie suivie d’une rotation de même centre',
  text:[`<i>h</i> : homothétie de centre ${NW(`Ω(${H(CH.w)})`)}, de rapport ${fr(CH.k,0)}.`,`<i>r</i> : rotation de même centre, d’angle ${pi2}.`],
  deriv:[{tex:String.raw`h:z'-1=-2(z-1)\qquad r:z''-1=i(z'-1)`,alt:`<i>h</i> : ${V('z')}′ − ${H(CH.w)} = ${fr(CH.k,0)}(${V('z')} − ${H(CH.w)}) ; <i>r</i> : ${V('z')}″ − ${H(CH.w)} = ${H(CH.a1)}(${V('z')}′ − ${H(CH.w)})`,r:'L’écriture des deux transformations.'}],
  pari:{label:`<i>r</i> ∘ <i>h</i> : ${NW(`${V('z')}″ − ${H(CH.w)} = <i>a</i>(${V('z')} − ${H(CH.w)})`)}, avec <i>a</i> = ?`,...VF([
    [H(CH.a),true,`Oui : on remplace ${NW(`${V('z')}′ − ${H(CH.w)}`)} par ${NW(`${fr(CH.k,0)}(${V('z')} − ${H(CH.w)})`)}, le coefficient est le produit ${NW(`${H(CH.a1)} × (${fr(CH.k,0)})`)}.`],
    [H(CH.faux.signe),false,`Tu as perdu le signe du rapport : ${NW(`${H(CH.a1)} × (${fr(CH.k,0)}) = ${H(CH.a)}`)}.`,`${NW(`${H(CH.a1)} × (${fr(CH.k,0)}) = ?`)}`],
    [H(CH.faux.somme),false,`Tu as additionné les coefficients : composer, c’est remplacer, donc multiplier.`,`Composer, c’est remplacer ${NW(`${V('z')}′ − ${H(CH.w)}`)} dans <i>r</i> : on multiplie ou on additionne ?`]]),
    reveal:[{p:{u:1},d:1500},{p:{pv:3},d:600}],
    apres:{tex:[[String.raw`z''=-2iz+1+2i`,`${V('z')}″ = ${H(CH.a)}${V('z')} + ${H(CH.b)}`]],html:`<b>Même centre Ω : ${NW(`${V('z')}″ − ω = <i>k</i>${ex('θ')}(${V('z')} − ω)`)}.</b> ${NW(`${H(CH.a)} = ${CH.rap}${EK(CH.arg)}`)} : ${NW('<i>r</i> ∘ <i>h</i>')} est aussi la composée de la rotation de centre Ω d’angle (${AH(CH.arg)}) et de l’homothétie de centre Ω de rapport ${CH.rap}. Centres différents : on se ramène à ${NW(`${V('z')}″ = <i>az</i> + <i>b</i>`)}. Homothétie de centre O de rapport ${H(CH.ex.h)}, puis rotation de centre ${H(CH.ex.w)} d’angle ${pi2} : ${NW(`${V('z')}″ = ${H(CH.ex.A)}${V('z')} + ${H(CH.ex.B)}`)}, de centre ${NW(`ω = <i>b</i>/(1 − <i>a</i>) = ${fracC(CH.ex.om)}`)}, d’angle ${NW(`arg <i>a</i> = ${pi2}`)}, de rapport ${NW(`|<i>a</i>| = ${T.cmodNum(CH.ex.A)}`)}.`}}},
{cle:'centre-deux-points',beat:5,scene:'plan',d:1,set:PL({vue:'cp',pts:'cp',pv:1,rot:'cp',u:0,note:'cp',nv:0,sub:'Le centre d’une rotation'}),sujet:'le centre d’une rotation qui envoie B sur A',
  text:[`${NW(`P(<i>p</i>)`)} est le centre de la rotation d’angle ${pi2} qui transforme B en A.`,`Rappel : ${NW(`${V('z')}′ − ω = ${EK(CP.th)}(${V('z')} − ω)`)}.`],
  pari:{label:`L’égalité qui traduit la rotation ?`,...VF([
    [`<i>a</i> − <i>p</i> = ${I}(<i>b</i> − <i>p</i>)`,true,`Oui : A est l’image, il joue le rôle de ${V('z')}′, et le centre est retranché des deux côtés.`],
    [`<i>b</i> − <i>p</i> = ${I}(<i>a</i> − <i>p</i>)`,false,`Tu as échangé l’image et l’antécédent : la rotation transforme B en A, donc A est l’image.`,`La rotation transforme B en A : lequel joue le rôle de ${V('z')}′, l’image ?`],
    [`<i>a</i> = ${I}(<i>b</i> − <i>p</i>)`,false,`Tu as oublié le centre dans le membre de gauche : l’écriture est ${NW(`${V('z')}′ − ω`)}, pas ${V('z')}′ seul.`,`${NW(`${V('z')}′ − ω = ${EK(CP.th)}(${V('z')} − ω)`)} : où est le centre, à gauche ?`]]),
    reveal:[{p:{pv:2},d:700},{p:{u:1},d:1400},{p:{nv:1},d:500}],
    apres:{tex:[[String.raw`\begin{aligned}a-p&=i(b-p)\\&\iff a-ib=p(1-i)\\&\iff p=\dfrac{a-ib}{1-i}\end{aligned}`,`<i>a</i> − <i>p</i> = ${I}(<i>b</i> − <i>p</i>) ⇔ <i>a</i> − ${I}<i>b</i> = <i>p</i>(1 − ${I}) ⇔ <i>p</i> = (<i>a</i> − ${I}<i>b</i>)/(1 − ${I})`]],html:`A est l’image : il est à gauche, comme ${V('z')}′. Ici ${NW(`<i>p</i> = ${H(T.csub(CP.A,T.cmul(CP.i,CP.B)))}/(1 − ${I}) = ${H(CP.P)}`)}. Le sujet SM 2021 écrit ce résultat « ${NW(`2<i>p</i> = <i>b</i> + <i>a</i> + (<i>a</i> − <i>b</i>)${I}`)} ».`}}},

/* ===== 6. angles et barycentre ===== */
{cle:'angle-droit',beat:6,scene:'plan',d:1,set:PL({vue:'med',pts:'ad',pv:1,segs:'ad',arcs:'ad',circ:'ad',sub:`(*z* + ${-T.cn(AD.A).x}) / (*z* − ${T.cn(AD.B).x}) imaginaire pur`.replace(' / ','/')}),sujet:'les points M tels que (z − a)/(z − b) soit imaginaire pur',
  text:['L’argument d’un quotient mesure un angle.',`On cherche les points M tels que ${NW(`(${V('z')} + ${-T.cn(AD.A).x})/(${V('z')} − ${T.cn(AD.B).x})`)} soit un imaginaire pur non nul.`],
  deriv:[{tex:String.raw`\arg\dfrac{z+1}{z-3}\equiv(\overrightarrow{MB},\overrightarrow{MA})\ [2\pi]`,alt:`arg((${V('z')} + 1)/(${V('z')} − 3)) ≡ (MB, MA) [2π]`,r:`${V('z')} + 1 et ${V('z')} − 3 sont les affixes de AM et de BM : le quotient se lit au sommet M.`},
    {tex:String.raw`\dfrac{z+1}{z-3}\in i\mathbb{R}^*\iff(\overrightarrow{MB},\overrightarrow{MA})\equiv\dfrac{\pi}{2}\ [\pi]`,alt:`(${V('z')} + 1)/(${V('z')} − 3) imaginaire pur non nul ⇔ (MB, MA) ≡ ${pi2} [π]`,r:'L’argument d’un imaginaire pur non nul.'}],
  pari:{label:'Les points M forment…',...VF([
    ['le cercle de diamètre [AB], privé de A et de B',true,`Oui : un angle droit en M place M sur le cercle de diamètre [AB], privé de A et de B, où le quotient n’existe pas ou s’annule.`],
    ['la médiatrice de [AB], passant par son milieu',false,`Tu as lu le module à la place de l’argument : l’égalité AM = BM donne la médiatrice. Ici l’angle en M est droit.`,`Au milieu de [AB], le quotient vaut ${fr(AD.q(T.C(1)).x,0)} : est-ce un imaginaire pur ?`],
    ['la droite (AB), privée de A et de B',false,`Tu as pris un quotient réel : sur (AB), l’angle en M vaut 0 ou π, pas ${pi2}.`,`Sur (AB), l’angle en M vaut 0 ou π : est-ce un angle droit ?`]]),
    reveal:[{p:{pv:2},d:900},{p:{pv:3},d:900},{p:{pv:4},d:900},{p:{pv:5},d:1300}],
    apres:{html:`Le triangle AMB est rectangle en M : M est sur le cercle de diamètre [AB]. En A le quotient vaut 0, en B il n’existe pas : on les retire. Le module égal à 1 donnait la médiatrice ; un quotient réel non nul donne la droite (AB) privée de A et de B.`}}},
{cle:'cocyclique',beat:6,scene:'plan',d:1,set:PL({vue:'med',pts:'cc',pv:1,segs:'cc',arcs:'cc',circ:'cc',sub:'Quatre points'}),sujet:'quatre points cocycliques',
  text:['Rappel de géométrie : quatre points A, B, C, D, avec A, B, C non alignés, sont [[cocycliques|cocycliques]] si et seulement si C et D voient [AB] sous des angles égaux, à π près.'],
  deriv:[{tex:String.raw`\begin{aligned}(\overrightarrow{CB},\overrightarrow{CA})&\equiv\arg\dfrac{a-c}{b-c}\\(\overrightarrow{DB},\overrightarrow{DA})&\equiv\arg\dfrac{a-d}{b-d}\end{aligned}\quad[2\pi]`,alt:`(CB, CA) ≡ arg((<i>a</i> − <i>c</i>)/(<i>b</i> − <i>c</i>)) et (DB, DA) ≡ arg((<i>a</i> − <i>d</i>)/(<i>b</i> − <i>d</i>)) [2π]`,r:'Le quotient lu au sommet.'},
    {tex:String.raw`\begin{aligned}&(\overrightarrow{DB},\overrightarrow{DA})-(\overrightarrow{CB},\overrightarrow{CA})\\&\equiv\arg\left[\dfrac{a-d}{b-d}\div\dfrac{a-c}{b-c}\right]\ [2\pi]\end{aligned}`,alt:`(DB, DA) − (CB, CA) ≡ arg[((<i>a</i> − <i>d</i>)/(<i>b</i> − <i>d</i>)) ÷ ((<i>a</i> − <i>c</i>)/(<i>b</i> − <i>c</i>))] [2π]`,r:'La règle du quotient.'}],
  pari:{label:'A, B, C, D cocycliques ⇔ ce nombre est…',...VF([
    ['un réel non nul',true,`Oui : deux angles égaux à π près ont une différence de 0 ou π, donc un quotient de quotients réel non nul.`],
    ['un imaginaire pur non nul',false,`Tu as confondu angle nul et angle droit : la différence des deux angles vaut 0 à π près, pas ${pi2}.`,`Deux angles égaux à π près : leur différence vaut 0 ou π. Quel nombre a pour argument 0 ou π ?`],
    ['de module 1',false,`Tu as lu le module à la place de l’argument : le module compare des longueurs, ici on compare des angles.`,`Le module d’un quotient compare des longueurs. Ici, on compare des angles : qui les porte ?`]]),
    reveal:[{p:{pv:2},d:1100},{p:{pv:3},d:1100}],
    apres:{html:`Ici ${NW(`(<i>a</i> − <i>c</i>)/(<i>b</i> − <i>c</i>) = ${H(CC.qc)}`)} et ${NW(`(<i>a</i> − <i>d</i>)/(<i>b</i> − <i>d</i>) = ${fracC(CC.qd)}`)} : le quotient vaut ${NW(fracC(CC.rap))}, réel. Un réel non nul : cocycliques, ou alignés ; A, B, C ne l’étant pas, les quatre points sont sur un cercle. <b>Cocycliques ⇔ ${NW('((<i>a</i> − <i>d</i>)/(<i>b</i> − <i>d</i>)) ÷ ((<i>a</i> − <i>c</i>)/(<i>b</i> − <i>c</i>)) réel')}, A, B, C non alignés.</b>`}}},
{cle:'barycentre',beat:6,scene:'plan',d:1,set:PL({vue:'bar',pts:'bar',pv:1,segs:'bar',sub:'Des points pondérés'}),sujet:'l’affixe d’un barycentre',
  text:[`G est le [[barycentre|barycentre]] des points pondérés ${NW(`(A, ${BA.pa})`)} et ${NW(`(B, ${BA.pb})`)} : ${M(String.raw`\overrightarrow{GA}+${BA.pb}\overrightarrow{GB}=\overrightarrow{0}`,`GA + ${BA.pb}GB = 0`)}.`],
  deriv:[{tex:String.raw`(a-g)+3(b-g)=0`,alt:`(<i>a</i> − <i>g</i>) + ${BA.pb}(<i>b</i> − <i>g</i>) = 0`,r:'L’affixe d’un vecteur : l’extrémité moins l’origine.'}],
  pari:{label:`<i>g</i> = ?`,...VF([
    [HB(BA.g),true,`Oui : ${NW(`${BA.somme}<i>g</i> = <i>a</i> + ${BA.pb}<i>b</i>`)}, donc ${NW(`<i>g</i> = (${H(BA.A)} + ${BA.pb} × ${H(BA.B)})/${BA.somme}`)}.`],
    [HB(BA.faux.echange),false,`Tu as échangé les poids : le poids ${BA.pb} est celui de B, donc c’est <i>b</i> qui est multiplié par ${BA.pb}.`,`Le poids ${BA.pb} est celui de B : quelle affixe est multipliée par ${BA.pb} ?`],
    [HB(BA.faux.moitie),false,`Tu as divisé par 2, comme pour un milieu : la somme des poids est ${BA.pa} + ${BA.pb} = ${BA.somme}.`,`${NW(`${BA.somme}<i>g</i> = <i>a</i> + ${BA.pb}<i>b</i>`)} : par quoi divise-t-on ?`]]),
    reveal:[{p:{pv:2},d:900}],
    apres:{tex:[[String.raw`g=\dfrac{\alpha a+\beta b}{\alpha+\beta}\ ,\quad\alpha+\beta\neq0`,`<i>g</i> = (α<i>a</i> + β<i>b</i>)/(α + β), α + β ≠ 0`]],html:`Pour trois points de même poids, ${NW('<i>g</i> = (<i>a</i> + <i>b</i> + <i>c</i>)/3')} : le centre du triangle des racines cubiques de l’unité est ${NW('(1 + <i>j</i> + <i>j</i>²)/3 = 0')}, le point O.`}}},

/* ===== 7. au bac ===== */
{cle:'bac',beat:7,scene:'plan',d:1,set:PL({vue:'b21',pts:'b21a',pv:1,segs:'b21a',sub:`Figure tracée pour *a* = ${S(B21.a)}, *b* = ${S(B21.b)}, *c* = ${S(B21.c)}`}),sujet:'le premier geste d’un exercice de bac',
  text:['Sujet SM 2021, session normale, exercice 2, questions 2 et 3 (4 points pour l’exercice).','2)a) et 3)a) sont supposées faites.',{t:'Pour 2)b), premier geste ?',fort:true}],
  html:()=>enonce21(),
  pari:{...VF([
    [`<i>p</i> − <i>d</i> et <i>q</i> − <i>d</i> écrits avec <i>a</i>, <i>b</i>, <i>c</i>, grâce à la question a)`,true,`Oui : le sujet donne 2<i>p</i> et 2<i>q</i>, et D est le milieu de [BC] : tout s’écrit avec <i>a</i>, <i>b</i>, <i>c</i>.`],
    [`module et argument de <i>p</i> − <i>d</i>, puis de <i>q</i> − <i>d</i>`,false,`Tu attaques de front ce que le sujet fait déduire : <i>p</i> − <i>d</i> s’écrit avec <i>a</i>, <i>b</i>, <i>c</i> quelconques, il n’a pas d’argument à lire.`,`<i>p</i> − <i>d</i> s’écrit avec <i>a</i>, <i>b</i>, <i>c</i> quelconques : peut-on lire son argument ?`],
    [`<i>a</i>, <i>b</i>, <i>c</i> remplacés par les valeurs de la figure`,false,`Tu prends un cas particulier pour une preuve : 2) porte sur trois points non alignés quelconques.`,`La question 2 porte sur trois points non alignés quelconques : un exemple suffit-il ?`]]),
    apres:{html:`2)a) donne 2<i>p</i> et 2<i>q</i> ; D est le milieu de [BC], donc 2<i>d</i> = <i>b</i> + <i>c</i>. On écrit les deux différences, puis on les compare : c’est le geste.`}}},
{cle:'bac-a',beat:7,scene:'plan',d:1,set:PL({vue:'b21',pts:'b21b',pv:1,segs:'b21b',arcs:'b21',sub:'Questions 2)b) et 2)c)'}),sujet:'les différences p − d et q − d, puis leur quotient',
  text:['Voici 2)b) et 2)c), commentés.'],
  deriv:[{tex:String.raw`2(p-d)=(a-c)+i(a-b)`,alt:`2(<i>p</i> − <i>d</i>) = (<i>a</i> − <i>c</i>) + ${I}(<i>a</i> − <i>b</i>)`,r:'2<i>p</i> − (<i>b</i> + <i>c</i>), avec 2<i>p</i> de 2)a).',p:{pv:2},d:900},
    {tex:String.raw`2(q-d)=(a-b)-i(a-c)`,alt:`2(<i>q</i> − <i>d</i>) = (<i>a</i> − <i>b</i>) − ${I}(<i>a</i> − <i>c</i>)`,r:'2<i>q</i> − (<i>b</i> + <i>c</i>), avec 2<i>q</i> de 2)a).'},
    {tex:String.raw`i\times2(q-d)=i(a-b)+(a-c)=2(p-d)`,alt:`${I} × 2(<i>q</i> − <i>d</i>) = ${I}(<i>a</i> − <i>b</i>) + (<i>a</i> − <i>c</i>) = 2(<i>p</i> − <i>d</i>)`,r:`${NW(`${I} × (−${I}) = 1`)}.`},
    {tex:String.raw`\dfrac{p-d}{q-d}=i`,alt:`(<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>) = ${I}`,r:'Réponse de 2)b).'},
    {tex:String.raw`DP=DQ\ \text{et}\ (\overrightarrow{DQ},\overrightarrow{DP})\equiv\dfrac{\pi}{2}\ [2\pi]`,alt:`DP = DQ et (DQ, DP) ≡ ${pi2} [2π]`,r:`|${I}| = 1 et ${NW(`arg ${I} ≡ ${pi2} [2π]`)} : PDQ est rectangle et isocèle en D (2)c).`,p:{pv:3},d:900}]},
{cle:'bac-a-2',beat:7,scene:'plan',d:1,set:PL({vue:'b21',pts:'b21c',pv:2,segs:'b21c',arcs:'b21d',circ:'b21',sub:'Question 3)b)'}),sujet:'les quatre points K, P, Q, D cocycliques',
  text:['3)b) (0,5) : « Montrer que les points K, P, Q et D sont cocycliques. »','K et D voient [PQ] : on compare les angles en K et en D.'],
  deriv:[{tex:String.raw`\begin{aligned}2(p-k)&=(b-a)+i(a-c)\\2(q-k)&=(c-a)+i(b-a)=i\times2(p-k)\end{aligned}`,alt:`2(<i>p</i> − <i>k</i>) = (<i>b</i> − <i>a</i>) + ${I}(<i>a</i> − <i>c</i>) et 2(<i>q</i> − <i>k</i>) = (<i>c</i> − <i>a</i>) + ${I}(<i>b</i> − <i>a</i>) = ${I} × 2(<i>p</i> − <i>k</i>)`,r:`2<i>k</i> = 2<i>a</i> + ${I}(<i>c</i> − <i>b</i>), de 3)a).`}],
  pari:{label:'La ligne qui conclut : quel nombre, et que doit-il être ?',...VF([
    ['((<i>p</i> − <i>k</i>)/(<i>q</i> − <i>k</i>)) ÷ ((<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>)), réel',true,`Oui : deux angles égaux à π près donnent un quotient de quotients réel.`],
    ['((<i>p</i> − <i>k</i>)/(<i>q</i> − <i>k</i>)) ÷ ((<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>)), imaginaire pur',false,`Tu as confondu angles égaux et angle droit : leur différence vaut 0 ou π, pas ${pi2}.`,`Deux angles égaux à π près : leur différence a pour mesure 0 ou π. Quel nombre a cet argument ?`],
    ['(<i>p</i> − <i>k</i>)/(<i>q</i> − <i>k</i>) − (<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>), nul',false,`Deux angles égaux à π près ne donnent pas deux quotients égaux : leurs arguments diffèrent de 0 ou π, et leurs modules peuvent différer. Ici les quotients valent ${NW(H(B21.qk))} et ${NW(H(B21.qd))} : leur différence vaut ${H(B21.mal)}, leur quotient ${H(B21.rap)}, réel.`,`Deux quotients égaux ont même argument et même module : ici, compare-t-on aussi des longueurs ?`]]),
    reveal:[{p:{pv:3},d:1300}],
    apres:{tex:[[String.raw`\dfrac{p-k}{q-k}\div\dfrac{p-d}{q-d}=\dfrac{-i}{i}=-1`,`((<i>p</i> − <i>k</i>)/(<i>q</i> − <i>k</i>)) ÷ ((<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>)) = (${H(B21.qk)})/${I} = ${H(B21.rap)}`]],html:`Cette ligne conclut : le nombre est réel. Comme P, D, Q ne sont pas alignés (triangle rectangle), K, P, Q, D sont cocycliques. K et D voient [PQ] sous un angle droit : le cercle de diamètre [PQ], comme pour l’angle droit, plus haut dans la leçon.`}}},
{cle:'bac-copie',beat:7,scene:'plan',d:1,set:PL({vue:'b21',pts:'b21c',pv:3,segs:'b21c',arcs:'b21d',circ:'b21',sub:'La rédaction'}),sujet:'rédiger 2)b), 2)c) et 3)b)',
  text:['La rédaction attendue pour 2)b), 2)c) et 3)b).','Barème du sujet : 2)b) 0,5 ; 2)c) 0,5 ; 3)b) 0,5.'],
  html:()=>`<div class="lg-copie">${[
    `<b>2 b)</b> ${NW(`2(<i>p</i> − <i>d</i>) = (<i>a</i> − <i>c</i>) + ${I}(<i>a</i> − <i>b</i>)`)} et ${NW(`2(<i>q</i> − <i>d</i>) = (<i>a</i> − <i>b</i>) − ${I}(<i>a</i> − <i>c</i>)`)}, donc ${NW(`${I} × 2(<i>q</i> − <i>d</i>) = 2(<i>p</i> − <i>d</i>)`)} et ${NW(`(<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>) = ${H(B21.qd)}`)}.`,
    `<b>2 c)</b> ${NW(`|${H(B21.qd)}| = 1`)} et ${NW(`arg ${H(B21.qd)} ≡ ${pi2} [2π]`)} : DP = DQ et ${NW(`(DQ, DP) ≡ ${pi2} [2π]`)}. Le triangle PDQ est rectangle et isocèle en D.`,
    `<b>3 b)</b> ${NW(`2(<i>p</i> − <i>k</i>) = (<i>b</i> − <i>a</i>) + ${I}(<i>a</i> − <i>c</i>)`)} et ${NW(`2(<i>q</i> − <i>k</i>) = ${I} × 2(<i>p</i> − <i>k</i>)`)}, donc ${NW(`((<i>p</i> − <i>k</i>)/(<i>q</i> − <i>k</i>)) ÷ ((<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>)) = ${H(B21.qk)}/${I} = ${H(B21.rap)}`)}, réel.`,
    `P, D, Q ne sont pas alignés : K, P, Q et D sont cocycliques.`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`},
{cle:'bac-2',beat:7,scene:'plan',d:1,set:PL({vue:'b17',pts:'b17a',pv:1,segs:'b17a',sub:`Figure tracée pour *m* = ${B17.mTxt}`}),sujet:'la ligne du point fixe, centre d’une rotation',
  text:['Sujet SM 2017, session normale, exercice 2, partie 2 : 1)a) et 1)b) (0,25 + 0,5).','1)a) est supposée faite. Pour 1)b), on commence par ω.'],
  html:()=>enonce17('1'),
  pari:{label:'Que vérifie ω ?',...VF([
    [`ω(1 − ${I}) = 1`,true,`Oui : le centre d’une rotation est son point fixe, donc ${NW(`ω = ${I}ω + 1`)}, soit ${NW(`ω(1 − ${I}) = 1`)}.`],
    [`ω(1 + ${I}) = 1`,false,`Tu as pris l’angle dans l’autre sens : ${NW(`ω(1 + ${I}) = 1`)} est la ligne de ${NW(`${Z} ↦ −${I}${Z} + 1`)}, alors que le coefficient de 1)a) est ${I}. Pour ω = ${NW(fracC(B17.w))}, ${NW(`ω(1 + ${I}) = ${H(B17.fixe.sens)}`)}.`,`Le coefficient de ${Z}<sub>2</sub> dans 1)a) est ${I} : quel coefficient multiplie ω dans l’égalité du point fixe ?`],
    [`ω(1 − ${I}) = −1`,false,`Tu as changé le signe du terme constant : le point fixe de ${NW(`${Z} ↦ ${I}${Z} + 1`)} vérifie ${NW(`ω = ${I}ω + 1`)}, pas ${NW(`ω = ${I}ω − 1`)}.`,`${NW(`ω = ${I}ω + 1`)} : quel signe prend le terme constant en passant ${I}ω de l’autre côté ?`]]),
    reveal:[{p:{pv:2},d:1000}],
    apres:{html:`${NW(`ω = ${I}ω + 1 ⇔ ω(1 − ${I}) = 1`)}, donc ${NW(`ω = 1/(1 − ${I}) = ${fracC(B17.w)}`)} : c’est le ω du sujet, le point fixe de ${NW(`${Z} ↦ ${I}${Z} + 1`)}. Les deux segments partent de Ω.`}}},
{cle:'bac-2-b',beat:7,scene:'plan',d:1,set:PL({vue:'b17',pts:'b17a',pv:2,segs:'b17a',rot:'b17',u:0,sub:`Figure tracée pour *m* = ${B17.mTxt}`}),sujet:'l’égalité d’une rotation de centre Ω',
  text:[`On a ${NW(`ω = ${I}ω + 1`)}.`,'Pour 1)b) : M₁ est l’image de M₂ par la rotation de centre Ω.'],
  html:()=>enonce17('1'),
  pari:{label:'L’égalité qui traduit 1)b) ?',...VF([
    [`${Z}<sub>1</sub> − ω = ${I}(${Z}<sub>2</sub> − ω)`,true,`Oui : M<sub>1</sub> est l’image, il joue le rôle de ${Z}′, et le centre est retranché des deux côtés.`],
    [`${Z}<sub>2</sub> − ω = ${I}(${Z}<sub>1</sub> − ω)`,false,`Tu as échangé l’image et l’antécédent : M<sub>1</sub> est l’image de M<sub>2</sub>, donc ${Z}<sub>1</sub> joue le rôle de ${Z}′.`,`M<sub>1</sub> est l’image de M<sub>2</sub> : lequel joue le rôle de ${Z}′, l’image ?`],
    [`${Z}<sub>1</sub> − ω = −${I}(${Z}<sub>2</sub> − ω)`,false,`Tu as pris l’angle ${pi2} dans l’autre sens : ${NW(`${EK(6)} = ${I}`)}, et ${NW(`−${I} = ${EK(-6)}`)} est l’angle ${AH(-6)}.`,`${NW(`${EK(6)} = cos ${pi2} + ${I} sin ${pi2} = ?`)}`]]),
    reveal:[{p:{u:1},d:1400}],
    apres:{tex:[[String.raw`z_1-\omega=(iz_2+1)-(i\omega+1)=i(z_2-\omega)`,`${Z}<sub>1</sub> − ω = (${I}${Z}<sub>2</sub> + 1) − (${I}ω + 1) = ${I}(${Z}<sub>2</sub> − ω)`]],html:`Le coefficient est ${NW(`${I} = ${EK(6)}`)} : M<sub>1</sub> est l’image de M<sub>2</sub> par la rotation de centre Ω et d’angle ${pi2}. Barème du sujet : 0,5.`}}},
{cle:'bac-2-c',beat:7,scene:'plan',d:1,set:PL({vue:'b17',pts:'b17c',pv:1,segs:'b17c',sub:`Figure tracée pour *m* = ${B17.mTxt}`,circ:'b17',arcs:'b17'}),sujet:'ce que traduit l’alignement de M, M₁ et M₂',
  text:['2)a) est supposée faite.','Pour 2)b), on traduit d’abord l’alignement de M, M₁ et M₂ sur le quotient de 2)a).'],
  html:()=>enonce17('3'),
  pari:{label:'L’alignement de M, M₁ et M₂ se traduit par :',...VF([
    [`${NW(`${I}(<i>m</i> − 1)/(<i>m</i> − ${I})`)} réel`,true,`Oui : alignés, M<sub>1</sub> et M<sub>2</sub> sont vus depuis M dans la même direction, à π près ; le quotient ${NW(`(${Z}<sub>2</sub> − <i>m</i>)/(${Z}<sub>1</sub> − <i>m</i>)`)} est réel, et 2)a) l’écrit ${NW(`${I}(<i>m</i> − 1)/(<i>m</i> − ${I})`)}.`],
    [`${NW(`${I}(<i>m</i> − 1)/(<i>m</i> − ${I})`)} imaginaire pur`,false,`Tu as confondu alignés et perpendiculaires : deux vecteurs alignés ont des arguments égaux à π près, leur quotient a pour argument 0 ou π, pas ${pi2}.`,`Alignés : l’angle en M entre MM<sub>1</sub> et MM<sub>2</sub> vaut 0 ou π. Quel nombre a cet argument ?`],
    [`${NW(`${I}(<i>m</i> − 1)/(<i>m</i> − ${I})`)} de module 1`,false,`Tu as lu le module à la place de l’argument : l’alignement se joue sur l’argument du quotient, le module compare des longueurs.`,`Le module compare des longueurs. Ici, on compare des directions : qui les porte ?`]]),
    reveal:[{p:{pv:2},d:1300}],
    apres:{html:`${NW(`${I}(<i>m</i> − 1)/(<i>m</i> − ${I})`)} réel, donc ${NW(`(<i>m</i> − 1)/(<i>m</i> − ${I})`)} imaginaire pur, non nul car ${NW('<i>m</i> ≠ 1')}. Or ${NW(`(<i>m</i> − 1)/(<i>m</i> − ${I}) = (<i>m</i> − <i>a</i>)/(<i>m</i> − <i>b</i>)`)} avec ${NW(`<i>a</i> = 1`)} et ${NW(`<i>b</i> = ${I}`)} : l’angle en M est droit, et M est sur le cercle de diamètre [AB]. Ici ${NW(`(<i>m</i> − 1)/(<i>m</i> − ${I}) = ${H(B17.r)}`)}, et le quotient de 2)a) vaut ${H(B17.q)}. Barème du sujet : 0,5.`}}},

/* ===== 8. bilan ===== */
{cle:'q1',beat:8,scene:'quiz',set:{qi:0,rv:0},sujet:'la cocyclicité sans exclure l’alignement',
  text:[`Une copie : « ${NW(`((<i>a</i> − <i>d</i>)/(<i>b</i> − <i>d</i>)) ÷ ((<i>a</i> − <i>c</i>)/(<i>b</i> − <i>c</i>)) = 2`)}, réel : A, B, C, D sont cocycliques. »`,{t:'Son erreur ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    ['la condition « A, B, C non alignés » manque',true,`Oui : un quotient de quotients réel donne des points cocycliques ou alignés, il faut exclure l’alignement de A, B, C.`],
    ['le nombre devait être imaginaire pur',false,`Réel est le bon critère : la différence de deux angles égaux vaut 0 ou π, pas ${pi2}.`,`Deux angles égaux à π près : leur différence a pour mesure 0 ou π. Quel nombre a cet argument ?`],
    ['le nombre devait être de module 1',false,`Le critère porte sur l’argument : le module compare des longueurs, pas des angles.`,`Le module compare des longueurs ; ici, on compare des angles.`]]),
    apres:{html:`Un quotient de quotients réel : les quatre points sont cocycliques ou alignés. On vérifie d’abord que A, B, C ne sont pas alignés, comme dans l’exemple du bac 2021 : P, D et Q forment un triangle rectangle, donc ne sont pas alignés.`}}},
{cle:'q2',beat:8,scene:'quiz',set:{qi:1,rv:0},sujet:'un rapport d’homothétie complexe',
  text:[`Une copie : « ${NW(`${V('z')}′ − ${H(Q2.w)} = ${H(Q2.coef)}(${V('z')} − ${H(Q2.w)})`)} : c’est l’homothétie de centre ${NW(`Ω(${H(Q2.w)})`)} et de rapport ${H(Q2.coef)}. »`,{t:'Son erreur ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`le rapport ${H(Q2.coef)} n’est pas réel : rotation et homothétie`,true,`Oui : le rapport d’une homothétie est réel, et ${NW(`${H(Q2.coef)} = ${Q2.k}${EK(6)}`)} porte une rotation.`],
    [`le centre est O : l’écriture est ${NW(`${V('z')}′ = ${H(Q2.coef)}${V('z')}`)}`,false,`Le centre est bien Ω : pour ${NW(`${V('z')} = ${H(Q2.w)}`)}, ${NW(`${V('z')}′ = ${H(Q2.w)}`)}. Un centre en O enverrait ${H(Q2.w)} sur ${H(T.cmul(Q2.coef,Q2.w))}.`,`${V('z')} = ${H(Q2.w)} donne ${V('z')}′ = ?`],
    [`le rapport est −${H(Q2.coef)} : seul le signe est faux`,false,`Un rapport d’homothétie est réel : ${H(Q2.coef)} et −${H(Q2.coef)} sont tous deux imaginaires purs.`,`Un rapport d’homothétie peut-il être un imaginaire pur ?`]]),
    apres:{html:`${NW(`${H(Q2.coef)} = ${Q2.k}${EK(6)}`)} : la rotation de centre Ω d’angle ${pi2}, composée avec l’homothétie de centre Ω de rapport ${Q2.k}.`}}},
{cle:'q3',beat:8,scene:'quiz',set:{qi:2,rv:0},sujet:'un lieu défini par un argument',
  text:[`Une copie : « ${NW(`(${V('z')} − <i>a</i>)/(${V('z')} − <i>b</i>)`)} est imaginaire pur non nul, donc M est sur la médiatrice de [AB]. »`,{t:'Quel est le bon lieu ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    ['c’est le cercle de diamètre [AB], privé de A et de B',true,`Oui : un imaginaire pur non nul donne un angle droit en M.`],
    ['c’est la droite (AB), privée de A et de B',false,`Tu as pris un quotient réel : sur (AB), l’angle en M vaut 0 ou π, pas ${pi2}.`,`Sur (AB), l’angle en M est-il droit ?`],
    ['c’est le cercle de centre A et de rayon AB',false,`Un cercle centré en A demanderait AM = AB, une égalité de distances. Ici l’angle en M est droit.`,`Un angle droit en M : quel théorème place M sur un cercle ?`]]),
    apres:{html:`Imaginaire pur : un angle droit en M. Le module égal à 1, lui, donnerait la médiatrice.`}}},
{cle:'q4',beat:8,scene:'quiz',set:{qi:3,rv:0},sujet:'le signe de 2cos(θ/2) pour θ = 3π/2',
  text:[`Une copie : « ${NW(`1 + ${EK(Q4.k)} = 2cos(${AH(Q4.demi)})${EK(Q4.demi)}`)}, de module ${NW(`2cos ${AH(Q4.demi)}`)} et d’argument ${AH(Q4.demi)}. »`,{t:'La bonne réponse ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`module ${exStr(T.R(0,1))}, argument ${AH(Q4.ok)}`,true,`Oui : ${NW(`2cos ${AH(Q4.demi)} = −${exStr(T.R(0,1))}`)} < 0 : le module est ${exStr(T.R(0,1))} et l’argument ${AH(Q4.demi)} + π, soit ${AH(Q4.ok)}.`],
    [`module ${exStr(T.R(0,1))}, argument ${AH(Q4.demi)}`,false,`Tu as corrigé le module, pas l’argument : dans −${exStr(T.R(0,1))}${EK(Q4.demi)}, le coefficient −${exStr(T.R(0,1))} est négatif : ce n’est pas une forme exponentielle, le demi-tour ajoute π à l’argument.`,`−${exStr(T.R(0,1))}${EK(Q4.demi)} : le demi-tour ajoute π à l’argument. Le point ${H(Q4.z)} est-il au-dessus de l’axe des réels ?`],
    [`module 2, argument ${AH(Q4.demi)}`,false,`Tu as pris la somme des modules, |1| + |${EK(Q4.k)}|, et gardé l’argument : le module d’une somme n’est pas la somme des modules.`,`Le module d’une somme est-il la somme des modules ? Calcule |2cos ${AH(Q4.demi)}|.`]]),
    apres:{html:`${NW(`2cos ${AH(Q4.demi)} = −${exStr(T.R(0,1))} < 0`)} : ${NW(`1 + ${EK(Q4.k)} = −${exStr(T.R(0,1))}${EK(Q4.demi)} = ${exStr(T.R(0,1))}${ex(`(${AH(Q4.demi)} + π)`)} = ${exStr(T.R(0,1))}${EK(Q4.ok)}`)}. Contrôle : ${NW(`1 + ${EK(Q4.k)} = ${H(Q4.z)}`)}.`}}},
{cle:'fin',beat:8,scene:'end',set:{n:0},seq:[{p:{n:6},d:3200,w:300}],
  text:['Fin de la leçon « Nombres complexes : compléments SM ».'],html:()=>profileHTML()}
];

function rS(r){return T.rStr(r,'html');}

/* l'énoncé cité du sujet SM 2021 (exercice 2, questions 2 et 3) et celui du sujet SM 2017 (exercice 2, partie 2) : mot pour mot */
const MB=(tex,alt)=>`<span class="m" data-display="1" data-tex="${String(tex).replace(/"/g,'&quot;')}">${alt}</span>`;
const enBloc=l=>l.startsWith('<span class="m"')?l:`<p>${ctx.ty(l)}</p>`;
const Mn=(t,a)=>NW(M(t,a));
function enonce21(){
  return `<div class="lg-copie lg-enonce">${[
    `Soient <i>a</i>, <i>b</i> et <i>c</i> trois nombres complexes non nuls tel que : ${Mn('a+b\\neq c','<i>a</i> + <i>b</i> ≠ <i>c</i>')}`,
    `<b>2)</b> Le plan complexe est rapporté à un repère orthonormé direct ${Mn('(O,\\vec{u},\\vec{v})','(O, <i>u</i>, <i>v</i>)')}. On considère les trois points A(<i>a</i>), B(<i>b</i>) et C(<i>c</i>) qu’on suppose non alignés. Soient P(<i>p</i>) le centre de la rotation d’angle ${Mn('\\dfrac{\\pi}{2}','π/2')} qui transforme B en A et Q(<i>q</i>) le centre de la rotation d’angle ${Mn('\\left(-\\dfrac{\\pi}{2}\\right)','(−π/2)')} qui transforme C en A et D(<i>d</i>) le milieu du segment [BC]`,
    `<b>a)</b> (1) Montrer que : ${Mn('2p=b+a+(a-b)i','2<i>p</i> = <i>b</i> + <i>a</i> + (<i>a</i> − <i>b</i>)<i>i</i>')} et ${Mn('2q=c+a+(c-a)i','2<i>q</i> = <i>c</i> + <i>a</i> + (<i>c</i> − <i>a</i>)<i>i</i>')}`,
    `<b>b)</b> (0,5) Calculer : ${Mn('\\dfrac{p-d}{q-d}','(<i>p</i> − <i>d</i>)/(<i>q</i> − <i>d</i>)')}`,
    `<b>c)</b> (0,5) En déduire la nature du triangle PDQ`,
    `<b>3)</b> Soient E le symétrique de B par rapport à P, F le symétrique de C par rapport à Q, et K le milieu du segment [EF]`,
    `<b>a)</b> (0,5) Montrer que l’affixe de K est ${Mn('k=a+\\dfrac{i}{2}(c-b)','<i>k</i> = <i>a</i> + (<i>i</i>/2)(<i>c</i> − <i>b</i>)')}`,
    `<b>b)</b> (0,5) Montrer que les points K, P, Q et D sont cocycliques.`,
    `<span class="note-fig">Figure : tracée pour ${NW(`<i>a</i> = ${H(B21.a)}`)}, ${NW(`<i>b</i> = ${H(B21.b)}`)}, ${NW(`<i>c</i> = ${H(B21.c)}`)} ; le sujet n’en donne pas.</span>`].map(enBloc).join('')}</div>`;
}
function enonce17(q){
  const tete=[`Soit <i>m</i> un nombre complexe <b>non nul</b>.`,
    `<b>Partie 2 :</b> Le plan complexe est rapporté à un repère orthonormé direct ${Mn('(O,\\vec{e_1},\\vec{e_2})','(O, <i>e</i><sub>1</sub>, <i>e</i><sub>2</sub>)')}`,
    `On suppose que : ${Mn('m \\in \\mathbb{C} \\setminus \\{0,1,i\\}','<i>m</i> ∈ ℂ ∖ {0, 1, <i>i</i>}')} et on pose : ${Mn('z_1 = \\dfrac{1+i}{2}(m+1)','<i>z</i><sub>1</sub> = ((1 + <i>i</i>)/2)(<i>m</i> + 1)')} et ${Mn('z_2 = \\dfrac{1-i}{2}(m+i)','<i>z</i><sub>2</sub> = ((1 − <i>i</i>)/2)(<i>m</i> + <i>i</i>)')}`,
    `On considère les points A, B, M, M<sub>1</sub> et M<sub>2</sub> d’affixes respectifs 1, <i>i</i>, <i>m</i>, <i>z</i><sub>1</sub> et <i>z</i><sub>2</sub>`];
  const Qs={1:[`<b>1)</b> <b>a)</b> (0,25) Vérifier que : ${Mn('z_1 = iz_2 + 1','<i>z</i><sub>1</sub> = <i>iz</i><sub>2</sub> + 1')}`,
      `<b>b)</b> (0,5) Montrer que M<sub>1</sub> est l’image de M<sub>2</sub> par la rotation de centre le point Ω d’affixe ${Mn('\\omega = \\dfrac{1+i}{2}','ω = (1 + <i>i</i>)/2')} et d’angle de mesure ${Mn('\\dfrac{\\pi}{2}','π/2')}`],
    3:[`<b>2)</b> <b>a)</b> (0,5) Vérifier que : ${Mn('\\dfrac{z_2-m}{z_1-m} = i\\,\\dfrac{m-1}{m-i}','(<i>z</i><sub>2</sub> − <i>m</i>)/(<i>z</i><sub>1</sub> − <i>m</i>) = <i>i</i>(<i>m</i> − 1)/(<i>m</i> − <i>i</i>)')}`,
      `<b>b)</b> (0,5) Montrer que si les points M, M<sub>1</sub> et M<sub>2</sub> sont alignés alors M appartient au cercle (Γ) de diamètre [AB]`]};
  const mm=`${NW(`<i>m</i> = ${fr(T.cn(B17.m).x,1)} + ${fr(T.cn(B17.m).y,1)}<i>i</i>`)}`;
  const note=`<span class="note-fig">Figure : tracée pour ${mm}${q==='3'?', pour lequel M, M<sub>1</sub> et M<sub>2</sub> sont alignés':''} ; le sujet n’en donne pas.</span>`;
  return `<div class="lg-copie lg-enonce">${[...tete,...Qs[q],note].map(enBloc).join('')}</div>`;
}
// une inégalité ne commence jamais une ligne : espace insécable devant < et > (le noyau soude déjà =, ≤, ≥…, mais pas < et >)
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>|<) (?=\S)/g,' $1 ').replace(/ ([<>]) (?=\S)/g,' $1 '):s;
const insecT=v=>typeof v==='function'?()=>insecT(v()):Array.isArray(v)?v.map(insecT):v&&typeof v==='object'&&'t' in v?{...v,t:insec(v.t)}:insec(v);
STEPS.forEach(st=>{st.text=insecT(st.text);const P=st.pari||st.verifie;
  if(P)P.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});
  (st.deriv||[]).forEach(x=>{x.r=insec(x.r);});});

/* ---------- les mots ---------- */
const mots={
  'racine-n':{t:'racine n-ième de l’unité',d:'Un complexe z tel que zⁿ = 1. Il y en a n : e^{i2kπ/n}, k de 0 à n − 1, les sommets d’un polygone régulier à n côtés inscrit dans le cercle de centre O et de rayon 1.'},
  developper:{t:'développer',d:'Écrire cos(nx) ou sin(nx) avec des puissances de cos x et de sin x : on développe (cos x + i sin x)ⁿ par la formule de Moivre et le binôme, puis on garde la partie réelle ou la partie imaginaire. C’est le chemin inverse de la linéarisation.'},
  'angle-moitie':{t:'l’angle moitié',d:'1 + e^{iθ} = e^{iθ/2}(e^{−iθ/2} + e^{iθ/2}) = 2cos(θ/2)e^{iθ/2} : une application directe des formules d’Euler, en mettant e^{iθ/2} en facteur. Quand 2cos(θ/2) est négatif, ce n’est pas le module : le signe passe dans l’argument.'},
  'formules-transformation':{t:'formules de transformation',d:'Elles transforment une somme de cosinus ou de sinus en produit : cos x + cos y = 2cos((x + y)/2)cos((x − y)/2), sin x + sin y = 2sin((x + y)/2)cos((x − y)/2), et leurs analogues pour les différences.'},
  composee:{t:'composée',d:'La composée g ∘ f de deux transformations : on applique f, puis g. En écriture complexe, on remplace z′ de f dans l’écriture de g.'},
  cocycliques:{t:'cocycliques',d:'Des points sont cocycliques quand ils sont sur un même cercle. Quatre points A, B, C, D, avec A, B, C non alignés, le sont si C et D voient [AB] sous des angles égaux, à π près.'},
  barycentre:{t:'barycentre',d:'Le barycentre G de (A, α) et (B, β), avec α + β ≠ 0, vérifie α·GA + β·GB = 0 (en vecteurs) ; son affixe est g = (αa + βb)/(α + β).'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q3s=[['racines-unite','la liste des solutions de zⁿ = 1'],['moitie','le module et l’argument d’une somme 1 + e^{iθ}'],['bac-a-2','la ligne qui traduit la cocyclicité']];
  const res=Q3s.map(([k])=>ctx.juste(k));
  const Vs=STEPS.filter(s=>s.verifie),vok=Vs.filter(s=>ctx.juste(s.k)===true).length;
  const ligne=`Questions de contrôle réussies du premier coup : ${vok} sur ${Vs.length}. Tes trois questions du cœur de la leçon : ${res.filter(x=>x===true).length} réussie(s) du premier coup sur ${Q3s.length}.`;
  const mark=r=>r===true?'✓':r===false?'✗':'·', cls=r=>r===true?'ok':r===false?'ko':'';
  const tete=t=>`<li class="tete">${t}</li>`;
  const rows=tete(`Les ${Vs.length} questions de contrôle`)+Vs.map(s=>{const r=ctx.juste(s.k);return `<li class="${cls(r)}">${mark(r)} ${s.sujet}</li>`;}).join('')
    +tete(`Les ${Q3s.length} questions du cœur`)+Q3s.map(([,t],i)=>`<li class="${cls(res[i])}">${mark(res[i])} ${t}</li>`).join('')
    +tete('À faire : les exercices')+`<li>· ${Zn} = <i>a</i>, le nombre et l’écart des solutions : exercice 1</li><li>· cos 3${X}, l’angle moitié et son signe, cos ${X} ± cos ${Y} : exercice 2</li><li>· composer, le centre d’une rotation : exercice 3</li><li>· l’angle droit, la cocyclicité : exercice 4</li><li>· le barycentre : exercice 5</li>`;
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/complexes-4/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- contrôles par étape ---------- */
ST.nOk=false;ST.nMontre=false;ST.nEssais=0;ST.nVus=[];ST.nDispo=false;
const resetS=()=>{ST.nOk=false;ST.nMontre=false;ST.nEssais=0;ST.nVus=[];ST.nDispo=false;};
// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape();if(!z||!st||st.cle!=='sav-test')return;
  if(ctx.juste('sav-test')===true&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="polygone-pari">Passer à l’énigme →</button>`;}
let minuteur=null;
const CTL={
  saut:{html:()=>'<div id="saut"></div>',init(){majSaut();}},
  // n : le nombre de côtés, six crans ; « Montre-moi » après deux essais ou vingt secondes
  n:{html:()=>`<div class="ctl"><label class="sl"><span>Valeur de <i>n</i> : <output id="onn"></output></span><input id="rn" type="range" min="0" max="${NCRAN-1}" step="1" aria-label="Valeur de n"></label></div><p class="ctl-note" id="nfb"></p><button type="button" class="ctl-btn alt${ST.nDispo&&!ST.nOk&&!ST.nMontre?'':' lg-cache'}" id="montre"${ST.nMontre||ST.nOk?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.plan,rn=$('#rn'),bt=$('#montre');
      const dispo=()=>{if(ST.nOk||ST.nMontre)return;ST.nDispo=true;const b=$('#montre');if(b)b.classList.remove('lg-cache');};
      const FINAL=`Toujours ${N} points sur le cercle de rayon 1, régulièrement espacés (un polygone régulier dès ${NW(`${N} ≥ 3`)}). Pourquoi ${N}, et à quels angles ?`;
      const sync=()=>{const n=NS[+rn.value];$('#onn').innerHTML=String(n);sc.p.pts='r'+n;sc.p.segs='r'+n;sc.p.sub=LECT[n];sc.render();
        $('#nfb').innerHTML=ty(ST.nOk||ST.nMontre?FINAL:'Fais glisser n. Combien de points, et où sont-ils ?');};
      rn.value=NS.indexOf(3);
      rn.addEventListener('input',sync);
      const essai=()=>{if(ST.nOk||ST.nMontre)return;const n=NS[+rn.value];if(!ST.nVus.includes(n))ST.nVus.push(n);ST.nEssais++;if(ST.nEssais>=2)dispo();if(ST.nVus.length>=3){ST.nOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();sync();}};
      rn.addEventListener('change',essai);
      bt.addEventListener('click',()=>{if(ST.nOk||ST.nMontre)return;ST.nMontre=true;bt.disabled=true;bt.hidden=true;ctx.majNav();rn.value=NS.indexOf(6);sync();});
      ST.nVus=[3];sync();
      clearTimeout(minuteur);minuteur=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='polygone-curseur')dispo();},20000);}},
};
// « Passer à l'énigme » ; après un choix (clic ou touche), le noyau a rendu la réponse
const surClicL=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');
  if(b&&root.contains(b)){const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0)ctx.aller(i);return;}
  setTimeout(majSaut,0);};
const surToucheL=()=>setTimeout(majSaut,0);
root.addEventListener('click',surClicL);window.addEventListener('keydown',surToucheL);

return {BEATS,STEPS,CTL,mots,profileHTML,
  reset(){resetS();},
  plain:s=>s.replace(/⇔/g,' équivaut à ').replace(/⇒/g,' entraîne ').replace(/∘/g,' rond ').replace(/÷/g,' divisé par ').replace(/≡/g,' congru à ').replace(/≢/g,' non congru à ').replace(/ℝ/g,' R ').replace(/ℂ/g,' C ').replace(/≠/g,' différent de '),
  demonter(){clearTimeout(minuteur);root.removeEventListener('click',surClicL);window.removeEventListener('keydown',surToucheL);}};
});
}
