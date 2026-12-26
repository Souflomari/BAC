/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, troisième partie » : Euler, linéarisation, ensembles de points (format v3). Plan d'auteur :
 * docs/refonte/specs/complexes-3.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Huit parties, 27 étapes, les trois filières : l'énigme (cos²x a l'allure
 * d'une onde : laquelle ?), ce qu'il faut savoir (le conjugué de e^{iπ/3}), un nombre et son miroir (e^{ix} + e^{−ix}, Euler, 1748), linéariser (cos²x, sin²x), le retour à
 * l'énigme (cos³x, avec la pause et le rappel), le module et les ensembles de points (médiatrice, cercle), au bac (SExp 2020
 * commenté, SM 2023 à compléter, SExp 2023 à rédiger), puis le bilan. La partie SM (zⁿ = a, développement, composées, cocyclicité) est une autre
 * leçon (`complexes-4`) : aucune étape ici n'est réservée à une filière.
 *
 * Les scènes vivent dans complexes-3-scenes-{a,b,c}.js, les outils et les nombres dans complexes-3-outils.js (corps exact :
 * complexes-2-corps.js et complexes-3-corps.js) ; le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne
 * dans noyau.js. Aucune valeur numérique affichée n'est tapée à la main : elle sort d'un calcul de complexes-3-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./complexes-3-autrement";
import * as T from "./complexes-3-outils";
import { scenesA } from "./complexes-3-scenes-a";
import { scenesB } from "./complexes-3-scenes-b";
import { scenesC } from "./complexes-3-scenes-c";

const { fr, ent, M, H, S, TX, AH, AS, MA, EK, EX, PER, PARI, EUL, SAV, DIFF, CARRE, SINC, CUBE, RAPP, MED, MED2, CM, B20, B23, Q1, Q2, Q3, Q4, Q, C, cscal, cneg, ci, polStr, expStr, linStr, lin, eqDroite, kz, exStr, rStr, modStr, frQ } = T;
const NNB = " ";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,hooks,S:ST}=ctx;
const $=ctx.$;
const O=T.outilsScene(ctx);
const {ty}=O;

/* ---------- petits morceaux de texte ---------- */
const I='<i>i</i>', Z='<i>z</i>', X='<i>x</i>';
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const EI=a=>{const m=a.match(/^(−?)(\d)<i>x<\/i>$/);if(m)return sup('<i>e</i>',`${m[1]}${m[2]}<i>ix</i>`);return a.startsWith('−')?sup('<i>e</i>',`−<i>i</i>${a.slice(1)}`):sup('<i>e</i>',`<i>i</i>${a}`);};                              // e^{ia} (et e^{2ix} quand l'angle est un entier fois x), l'exposant écrit en html
const NW=s=>`<span class="nw">${s}</span>`;
const OV=s=>`<span class="ov">${s}</span>`;                          // le conjugué
const C2=`cos²${X}`, S2=`sin²${X}`, C3=`cos³${X}`;
const sv=h=>h.replace(/<i>(.*?)<\/i>/g,'*$1*').replace(/<sup>(.*?)<\/sup>/g,'^{$1}');   // html → balisage de scène
const L2=lin('cos',2), L2s=lin('sin',2), L3=lin('cos',3);

/* les quatre copies du bilan (scène `quiz`) : la copie, puis ce que la révélation en dit */
const COPIES=[
  {tag:'Copie 1 sur 4',big:`|${sv(Q1.exp)}| = ${Q1.r}`,r1:`${sv(Q1.exp)} = ${Q1.k}(*z* − (${S(Q1.c.centre)}))`,r2:`|*z* − (${S(Q1.c.centre)})| = ${Q1.c.r1}`},
  {tag:'Copie 2 sur 4',big:`|*z* − 1| = |*z* + *i*|`,r1:`|*z* + *i*| = |*z* − (−*i*)| = *BM*`,r2:`la copie est juste`},
  {tag:'Copie 3 sur 4',big:`sin^{2}*x* = ½cos 2*x* − ½`,r1:`en *x* = π/2, la copie donne ${fr(Q3.val,0)}`,r2:`sin^{2}(π/2) = ${fr(Q3.vrai,0)}`},
  {tag:'Copie 4 sur 4',big:`cos(${AS(1)}) = ${exStr(Q4.re)}`,r1:`la partie réelle de *u* vaut 2cos(${AS(1)})`,r2:`cos(${AS(1)}) = ${exStr(Q4.cos)}`}];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,COPIES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Un nombre et son miroir',court:'Euler'},{name:'Linéariser',court:'Calcul'},{name:'Retour à l’énigme',court:'Retour'},{name:'Le module et les ensembles de points',court:'Ensembles'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}
];
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
// un pari de prédiction : [texte, retour], aucune option juste : la suite tranche
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// l'état complet de chaque scène : chaque étape repart de zéro, rien n'est hérité de l'étape d'avant
const O0={f:'',f2:'',f3:'',fs:'',dim:'',lk:'',n:0,cb:0,cb2:0,sup:0,asy:0,lect:0,ti:'',sub:''};
const OD=o=>({...O0,...o});
const P0={vue:'u',axeI:1,lab:1,sub:'',pts:'',pv:0,segs:'',lines:'',circ:''};
const PL=o=>({...P0,...o});
const tex=s=>s;
const EULER_LIGNE=[String.raw`\begin{aligned}e^{ix}+e^{-ix}&=(\cos x+i\sin x)+(\cos x-i\sin x)\\&=2\cos x\end{aligned}`,`${EI(X)} + ${EI('−'+X)} = (cos ${X} + ${I} sin ${X}) + (cos ${X} − ${I} sin ${X}) = 2cos ${X}`];
const A20=`(${exStr(B20.a.re)}) + ${I}(${exStr(B20.a.im)})`;
const CS=k=>{const [c,s]=T.cosSin(k);return {c:rStr(c),s:rStr(s)};};
const LAB_LIGNE=`La ligne suivante${NNB}?`;

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'onde-pari',beat:0,scene:'onde',d:1,set:OD({f:'cos',dim:'A',cb:1,f2:'cos2',cb2:0,lk:'cos2',ti:'Une onde',sub:'la courbe de cos *x*'}),sujet:'la période et les bornes de cos²x',
  text:[`Voici la courbe de cos ${X} : une onde de période ${PER.cos.per}, entre ${fr(PER.cos.lo,0)} et ${fr(PER.cos.hi,0)}.`,'Élève chaque valeur au carré.',{t:`À quoi ressemble la courbe de ${C2} : sa plus petite période, ses bornes ?`,fort:true}],
  pari:{...BET([
    [PARI[0].t,`Les bornes, oui. Mais cos(${X} + π) = −cos ${X}, et le carré efface le signe : la courbe se répète dès π. Regarde.`],
    [PARI[1].t,`La période, oui : c’est celle de cos(2${X}). Mais ${C2} n’est jamais négatif ; ${C2} et cos(2${X}) sont deux fonctions différentes. Regarde.`],
    [PARI[2].t,`Le carré efface le signe : la courbe se répète dès π, et ne descend jamais sous 0. Reste à savoir quelle onde c’est, exactement. Regarde.`,1],
    [PARI[3].t,`Comme cos ${X} : le carré ne changerait donc rien ? ${C2} n’est jamais négatif, et la courbe se répète dès π. Regarde.`]]),
    reveal:[{p:{cb2:1},d:1400},{p:{lect:1},d:500}],
    apres:{html:`Le carré efface le signe de cos ${X} : la courbe se répète tous les π, entre ${fr(PER.cos2.lo,0)} et ${fr(PER.cos2.hi,0)}. Elle a l’allure d’une [[onde|onde]] : laquelle, exactement ?`}}},
{cle:'onde-curseur',beat:0,scene:'onde',d:1,set:OD({n:2,cb:1,f2:'cos',cb2:1,dim:'B',lect:1,ti:'Une onde',sub:'cos^{*n*}*x*, pour *n* de 1 à 4'}),ctl:'n',need:()=>!!(ST.nOk||ST.nMontre),needLabel:'Fais glisser la puissance d’abord',sujet:'la période et les bornes de cosⁿx',
  text:['Fais glisser la puissance <i>n</i> de 1 à 4.',{t:'Regarde la période et les valeurs de chaque courbe.',fort:true}]},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'savoir',set:{q:1,qr:0,r1:0,r2:0,r3:0},ctl:'saut',sujet:'le conjugué d’une exponentielle',
  text:['Avant de chercher quelle onde est cos²<i>x</i>, un test sur le conjugué. Réussi du premier coup, il te permet de passer le rappel.',{t:`Quel est le conjugué de ${EK(SAV.k)} ?`,fort:true}],
  verifie:{...VF([
    [EK(SAV.ok),true,`Oui : ${EK(SAV.k)} = cos ${AH(SAV.k)} + ${I} sin ${AH(SAV.k)}, et le miroir par l’axe des réels change le signe de la partie imaginaire : ${EK(SAV.ok)}.`],
    [`−${EK(SAV.k)}`,false,`Tu as pris l’opposé : −<i>z</i> est le demi-tour autour de O, pas le miroir par l’axe des réels. Le conjugué garde la partie réelle.`,'Le miroir par l’axe des réels change-t-il le signe de la partie réelle ?'],
    [EK(SAV.pimoins),false,`Tu as pris π − θ : c’est l’argument de l’opposé du conjugué. Le conjugué de ${EI('θ')} a pour argument −θ.`,`Le conjugué garde la partie réelle ${SAV.cos}. Que vaut cos ${AH(SAV.pimoins)} ?`]]),
    reveal:[{p:{qr:1},d:700}],
    apres:{tex:[[String.raw`\overline{e^{i\theta}}=\cos\theta-i\sin\theta=e^{-i\theta}`,`le conjugué de ${EI('θ')} = cos θ − ${I} sin θ = ${EI('−θ')}`]]}}},
{cle:'sav-rappel',beat:1,scene:'savoir',set:{q:0,qr:0},seq:[{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:600},{p:{r3:1},d:700,w:600}],
  text:['Trois faits serviront dans toute la leçon.',{t:'Le produit de deux exponentielles : les exposants s’ajoutent.',a:0},{t:'La formule de Moivre.',a:1},{t:'Le carré et le cube d’une somme.',a:2}]},

/* ===== 2. un nombre et son miroir ===== */
{cle:'euler-somme',beat:2,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'eul',pv:1,segs:'eul',sub:`Euler, 1748 : le point d’argument ${AS(EUL.k)} et son conjugué`}),sujet:'la somme d’un nombre et de son conjugué',
  text:[`En 1748, Euler additionne ${EI(X)} et son miroir. Il note √−1 ce que nous notons ${I}.`,{t:`Additionne ${EK(EUL.k)} et son conjugué : que trouve-t-il ?`,fort:true}],
  pari:{...VF([
    [H(EUL.bug),false,`Tu as appliqué la règle du produit à une somme : ${EI('<i>a</i>')} × ${EI('<i>b</i>')} = ${EI('(<i>a</i> + <i>b</i>)')}, mais ${EI('<i>a</i>')} + ${EI('<i>b</i>')} n’est pas ${EI('(<i>a</i> + <i>b</i>)')}.`,`Écris ${EK(EUL.k)} = ${H(EUL.z)} et son conjugué, puis additionne.`],
    [H(EUL.somme),true,`Oui : (${H(EUL.z)}) + (${H(EUL.zb)}) = ${H(EUL.somme)}. Les parties imaginaires s’annulent, les parties réelles s’ajoutent.`],
    [H(EUL.diff),false,`Tu as annulé les parties réelles. Un nombre et son miroir ont la même partie réelle.`,`${rStr(EUL.z.re)} + ${rStr(EUL.z.re)} = ?`]]),
    reveal:[{p:{pv:2},d:1000},{p:{pv:3},d:600}],
    apres:{tex:[EULER_LIGNE],html:`Euler y lit le cosinus. <i>Introductio in analysin infinitorum</i> (1748), § 138 : cos <i>v</i> = (<i>e</i><sup>+<i>v</i>√−1</sup> + <i>e</i><sup>−<i>v</i>√−1</sup>)/2.`}}},
{cle:'euler-diff',beat:2,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'eul2',pv:1,segs:'eul2',sub:`le point d’argument ${AS(EUL.k)} et son conjugué`}),sujet:'la différence d’un nombre et de son conjugué',
  text:['Et la différence ? Écris-la pour tout <i>x</i>, sur le modèle de la somme.',{t:`${EI(X)} − ${EI('−'+X)} = ?`,fort:true}],tex:[EULER_LIGNE],
  pari:{...VF([
    [DIFF.e2,false,`Deux erreurs : tu as perdu le ${I} (la différence de deux nombres conjugués est imaginaire pure) et tu as retranché dans l’autre ordre (la différence est ${EI(X)} − ${EI('−'+X)}, pas l’inverse).`,'Pour x = π/4, le point d’arrivée est-il sur l’axe des réels ? Et au-dessus ou au-dessous de lui ?'],
    [DIFF.fx,true,`Oui : les parties réelles s’annulent, les parties imaginaires s’ajoutent : ${I} sin ${X} − (−${I} sin ${X}) = 2${I} sin ${X}.`],
    [DIFF.e3,false,`Tu as retranché dans l’autre ordre : la différence est ${EI(X)} − ${EI('−'+X)}, pas l’inverse.`,`(cos ${X} + ${I} sin ${X}) moins (cos ${X} − ${I} sin ${X}) : quel signe devant ${I} sin ${X} ?`]]),
    reveal:[{p:{pv:2},d:900},{p:{pv:3},d:1000},{p:{pv:4},d:600}],
    apres:{tex:[[String.raw`\begin{aligned}e^{ix}-e^{-ix}&=(\cos x+i\sin x)-(\cos x-i\sin x)\\&=2i\sin x\end{aligned}`,`(cos ${X} + ${I} sin ${X}) − (cos ${X} − ${I} sin ${X}) = 2${I} sin ${X}`]],html:`Ici, 2${I} sin ${AH(EUL.k)} = ${H(EUL.diff)}.`}}},
{cle:'euler-nom',beat:2,scene:'plan',d:1,set:PL({vue:'u',circ:'u1',pts:'eul3',pv:1,sub:'Un nombre et son miroir'}),sujet:'les formules d’Euler',
  text:['Ce que tu viens de calculer s’appelle les [[formules-euler|formules d’Euler]].',{t:`Un nombre et son miroir : leur somme est réelle, 2cos ${X}.`,fort:true},'Pour aller plus loin : [[angle-moitie|l’angle moitié]].'],
  tex:[[String.raw`\cos x=\dfrac{e^{ix}+e^{-ix}}{2}\qquad \sin x=\dfrac{e^{ix}-e^{-ix}}{2i}`,`cos ${X} = (${EI(X)} + ${EI('−'+X)})/2 ; sin ${X} = (${EI(X)} − ${EI('−'+X)})/(2${I})`],
    [String.raw`e^{ikx}+e^{-ikx}=2\cos(kx)\quad(k\in\mathbb{Z})`,`pour tout entier <i>k</i> : ${EI('<i>kx</i>')} + ${EI('−<i>kx</i>')} = 2cos(<i>kx</i>)`]]},

/* ===== 3. linéariser ===== */
{cle:'carre',beat:3,scene:'onde',d:1,set:OD({f:'cos2',cb:1,fs:'lin2',sup:0,ti:'Une puissance de cosinus',sub:'la courbe de cos^{2}*x*'}),sujet:'linéariser cos²x',
  text:['Quelle onde est cos²<i>x</i>, exactement ? Calcule-la avec les formules d’Euler.'],
  deriv:[{tex:String.raw`\cos^2x=\left(\dfrac{e^{ix}+e^{-ix}}{2}\right)^2`,alt:`${C2} = ((${EI(X)} + ${EI('−'+X)})/2)²`,r:'Les formules d’Euler : cos <i>x</i> = (e<sup><i>ix</i></sup> + e<sup>−<i>ix</i></sup>)/2.'},
    {tex:String.raw`=\dfrac{e^{2ix}+2e^{ix}e^{-ix}+e^{-2ix}}{4}`,alt:`= (${EI('2'+X)} + 2${EI(X)}${EI('−'+X)} + ${EI('−2'+X)})/4`,r:'Le carré d’une somme, (<i>a</i> + <i>b</i>)², et 2² = 4.'}],
  pari:{label:LAB_LIGNE,...VF([
    [M(String.raw`=\dfrac{2+2\cos 2x}{4}`,`= (2 + 2cos 2${X})/4`),true,`Oui : ${EI('2'+X)} + ${EI('−2'+X)} = 2cos 2${X}, et ${EI(X)}${EI('−'+X)} = ${EI('(<i>x</i> − <i>x</i>)')} = 1 donne 2 × 1 = 2.`],
    [M(String.raw`=\dfrac{2+\cos 2x}{4}`,`= (2 + cos 2${X})/4`),false,`Tu as regroupé ${EI('2'+X)} + ${EI('−2'+X)} en cos 2${X} : c’est 2cos 2${X}. En ${X} = 0, ta ligne vaut ${fr(CARRE.f1(0),2)}, et cos²0 = 1.`,`${EI('2'+X)} + ${EI('−2'+X)} = ? Relis la formule d’Euler.`],
    [M(String.raw`=\dfrac{\cos 2x}{4}`,`= (cos 2${X})/4`),false,`Deux erreurs : tu as pris ${EI(X)}${EI('−'+X)} pour 0, alors qu’il vaut ${EI('(<i>x</i> − <i>x</i>)')} = <i>e</i><sup>0</sup> = 1, et tu as regroupé ${EI('2'+X)} + ${EI('−2'+X)} en cos 2${X} : c’est 2cos 2${X}. En ${X} = 0, ta ligne vaut ${fr(CARRE.f2(0),2)}, et cos²0 = 1.`,`${EI(X)} × ${EI('−'+X)} = ${EI('(<i>x</i> − <i>x</i>)')} = ? Et ${EI('2'+X)} + ${EI('−2'+X)} = ?`]]),
    reveal:[{p:{sup:1},d:1600},{p:{asy:1},d:600}],
    apres:{tex:[[String.raw`\cos^2x=${linStr(L2,'tex')}`,`${C2} = ${linStr(L2)}`]],html:`<b>${C2} = ${linStr(L2)}.</b> Une onde de ${PER.lin2.tPer}, autour de ${linStr({c0:L2.c0,cos:[],sin:[]})}, qui monte et descend de ${linStr({c0:L2.cos[0][0],cos:[],sin:[]})}. Reprends ton pari du début sur la période : la formule l’explique, le 2<i>x</i> de cos 2<i>x</i> divise la période 2π par 2.`}}},
{cle:'sin-carre',beat:3,scene:'onde',d:1,set:OD({f:'sin2',cb:0,fs:'lin2s',sup:0,ti:'Une puissance de sinus',sub:'sin^{2}*x*'}),sujet:'linéariser sin²x',
  text:['Même geste pour sin²<i>x</i>, avec la formule d’Euler du sinus.'],tex:[[String.raw`\sin x=\dfrac{e^{ix}-e^{-ix}}{2i}`,`sin ${X} = (${EI(X)} − ${EI('−'+X)})/(2${I})`]],
  deriv:[{tex:String.raw`\sin^2x=\left(\dfrac{e^{ix}-e^{-ix}}{2i}\right)^2`,alt:`${S2} = ((${EI(X)} − ${EI('−'+X)})/(2${I}))²`,r:'La formule d’Euler du sinus.'},
    {tex:String.raw`=\dfrac{e^{2ix}-2+e^{-2ix}}{(2i)^2}`,alt:`= (${EI('2'+X)} − 2 + ${EI('−2'+X)})/(2${I})²`,r:`Le carré d’une différence, (<i>a</i> − <i>b</i>)², et ${EI(X)}${EI('−'+X)} = 1.`}],
  pari:{label:LAB_LIGNE,...VF([
    [M(String.raw`=\dfrac{2\cos 2x-2}{-4}`,`= (2cos 2${X} − 2)/(−4)`),true,`Oui : ${EI('2'+X)} + ${EI('−2'+X)} = 2cos 2${X}, et (2${I})² = 4${I}² = ${fr(SINC.dnum,0)}.`],
    [M(String.raw`=\dfrac{2\cos 2x-2}{4}`,`= (2cos 2${X} − 2)/4`),false,`Tu as pris (2${I})² pour 4 : ${I}² = −1, donc (2${I})² = ${fr(SINC.dnum,0)}. En ${X} = π/2, ta ligne vaut ${fr(SINC.f1(Math.PI/2),0)}, et sin²(π/2) = 1.`,`(2${I})² = 4${I}² = ? Teste en ${X} = π/2 : sin²(π/2) = 1.`],
    [M(String.raw`=\dfrac{2\cos 2x+2}{4}`,`= (2cos 2${X} + 2)/4`),false,`Tu as recopié la ligne de cos²${X} : ici le terme du milieu est −2${EI(X)}${EI('−'+X)} = −2, pas +2. En ${X} = 0, ta ligne vaut ${fr(SINC.f2(0),0)}, et sin²0 = 0.`,`Teste en ${X} = 0 : sin²0 = ? Et ta ligne ?`]]),
    reveal:[{p:{cb:1},d:1200},{p:{sup:1},d:1400}],
    apres:{tex:[[String.raw`(2i)^2=4i^2=${SINC.dnum}`,`(2${I})² = 4${I}² = ${fr(SINC.dnum,0)}`],[String.raw`\sin^2x=\dfrac{2\cos 2x-2}{-4}=${linStr(L2s,'tex')}`,`${S2} = (2cos 2${X} − 2)/(${fr(SINC.dnum,0)}) = ${linStr(L2s)}`]]}}},
{cle:'lin-nom',beat:3,scene:'onde',d:1,set:OD({f:'sin2',cb:1,fs:'lin2s',sup:1,ti:'Une puissance de sinus',sub:'sin^{2}*x*'}),sujet:'ce que veut dire linéariser',
  text:[`[[lineariser|Linéariser]], c’est écrire une puissance de cos ${X} ou de sin ${X} comme une somme de termes <i>a</i> cos(<i>kx</i>) ou <i>a</i> sin(<i>kx</i>), constante comprise (le ½ de ${C2} : <i>k</i> = 0).`,'Trois gestes : remplacer (Euler), développer (le binôme), regrouper (un nombre et son miroir).','Pour vérifier, teste en une valeur où les deux membres se calculent.']},

/* ===== 4. retour à l'énigme ===== */
{cle:'rappel',beat:4,scene:'plan',d:1,set:PL({vue:'u',sub:''}),sujet:'la différence d’un nombre et de son miroir, pour l’angle 3x',
  text:['Mi-parcours : une pause, puis un rappel.',{t:`${EI('3'+X)} − ${EI('−3'+X)} = ?`,fort:true}],
  verifie:{...VF([
    [`2${I} sin 3${X}`,true,`Oui : un nombre et son miroir, pour l’angle 3${X}, ont pour différence ${NW(`2${I} sin 3${X}`)}.`],
    [`2${I} sin³${X}`,false,`Tu as lu l’angle triple comme un cube : sin 3${X} et sin³${X} sont deux fonctions différentes.`,`${EI('3'+X)} = ${EI('(3<i>x</i>)')} : l’angle est 3${X}. La différence d’un nombre et de son miroir, pour l’angle 3${X}, donne ?`],
    [`2 sin³${X}`,false,`Deux erreurs : tu as perdu le ${I} (la différence d’un nombre et de son miroir est imaginaire pure) et lu l’angle triple comme un cube (sin 3${X} et sin³${X} sont deux fonctions différentes).`,`La différence d’un nombre et de son miroir est-elle un nombre réel ? Et ${EI('3'+X)} = ${EI('(3<i>x</i>)')} : quel est l’angle ?`]]),
    apres:{html:`Pour tout angle <i>kx</i>, la même règle : ${NW(`${EI('<i>k</i>'+X)} − ${EI('−<i>k</i>'+X)} = 2${I} sin <i>k</i>${X}`)}.`}}},
{cle:'retour-cube',beat:4,scene:'onde',d:1,set:OD({f:'cos3',cb:1,f2:'c3a',f3:'c3b',cb2:0,fs:'lin3',sup:0,ti:'Retour à l’énigme',sub:'la courbe de cos^{3}*x*'}),sujet:'linéariser cos³x',
  text:[`Deux questions restaient : ${C2} est une onde, tu l’as vu. Et ${C3} ?`],
  deriv:[{tex:String.raw`\cos^3x=\dfrac{(e^{ix}+e^{-ix})^3}{8}`,alt:`${C3} = (${EI(X)} + ${EI('−'+X)})³/8`,r:'Les formules d’Euler, et 2³ = 8.'},
    {tex:String.raw`\begin{aligned}=\;&\dfrac{e^{3ix}+3e^{ix}}{8}\\&+\dfrac{3e^{-ix}+e^{-3ix}}{8}\end{aligned}`,alt:`= (${EI('3'+X)} + 3${EI(X)} + 3${EI('−'+X)} + ${EI('−3'+X)})/8`,r:`Le cube d’une somme, (<i>a</i> + <i>b</i>)³, et ${EI('2'+X)}${EI('−'+X)} = ${EI(X)}.`}],
  pari:{label:LAB_LIGNE,...VF([
    [M(String.raw`=\dfrac{\cos 3x+3\cos x}{8}`,`= (cos 3${X} + 3cos ${X})/8`),false,`Tu as regroupé ${EI('3'+X)} + ${EI('−3'+X)} en cos 3${X} : c’est 2cos 3${X}. En ${X} = 0, ta ligne vaut ${fr(CUBE.f1(0),1)}, et cos³0 = 1.`,`${EI('<i>kx</i>')} + ${EI('−<i>kx</i>')} = ?`],
    [M(String.raw`=\dfrac{2\cos 3x+6\cos x}{8}`,`= (2cos 3${X} + 6cos ${X})/8`),true,`Oui : deux paires, ${EI('3'+X)} + ${EI('−3'+X)} = 2cos 3${X} et 3(${EI(X)} + ${EI('−'+X)}) = 6cos ${X}.`],
    [M(String.raw`=\cos 3x+3\cos x`,`= cos 3${X} + 3cos ${X}`),false,`Deux erreurs : tu as perdu le dénominateur 8, et regroupé ${EI('3'+X)} + ${EI('−3'+X)} en cos 3${X} : c’est 2cos 3${X}. En ${X} = 0, ta ligne vaut ${fr(CUBE.f2(0),0)}, et cos³0 = 1.`,`Que devient le /8 du développement ? Et ${EI('<i>kx</i>')} + ${EI('−<i>kx</i>')} = ?`]]),
    reveal:[{p:{cb2:1},d:1200},{p:{sup:1},d:1400}],
    apres:{tex:[[String.raw`\cos^3x=${linStr(L3,'tex')}`,`${C3} = ${linStr(L3)}`]],html:`<b>Linéariser : une puissance devient une somme de cosinus d’angles multiples.</b> ${C3} n’est pas une onde : c’est la somme de deux ondes, de périodes ${PER.c3a.per} et ${PER.c3b.per}. Contrôle en ${X} = π/3 : cos³(π/3) = ${frQ(CUBE.ctl.cos3)}, et ¼cos π + ¾cos(π/3) = ${frQ(CUBE.ctl.a)} + ${frQ(CUBE.ctl.b)} = ${frQ(CUBE.ctl.somme)}.`}}},

/* ===== 5. le module et les ensembles de points ===== */
{cle:'mediatrice',beat:5,scene:'plan',d:1,set:PL({vue:'med',pts:'med',pv:1,segs:'med',lines:'med',sub:'Deux points, A et B'}),sujet:'|z − a| = |z − b| : la médiatrice',
  text:['Les complexes ont fait le calcul trigonométrique. Le module, lui, mesure des distances.',`Dans la première leçon sur les complexes, |${Z} − <i>a</i>| est la distance AM. On cherche les points M d’affixe ${Z} tels que |${Z} + 1| = |${Z} − ${H(MED.b)}|.`,{t:'Ces points M forment…',fort:true}],
  pari:{...VF([
    ['le cercle de diamètre [AB]',false,`Tu as pris le cercle de diamètre [AB] : ses points ne sont pas tous à égale distance de A et de B. Ici, c’est l’égalité des distances qui décide.`,'Le milieu de [AB] est-il à égale distance de A et de B ? Et un point très loin au-dessus de lui ?'],
    ['la médiatrice de [AB]',true,`Oui : |${Z} + 1| est AM, |${Z} − ${H(MED.b)}| est BM, et AM = BM décrit la médiatrice de [AB].`],
    ['la droite (AB)',false,`Tu as pris la droite (AB) : sur (AB), hors du milieu, M est plus près d’un point que de l’autre.`,'Sur (AB), hors du milieu, AM = BM ?']]),
    reveal:[{p:{pv:2},d:600},{p:{pv:3},d:600},{p:{pv:4},d:600},{p:{pv:5},d:900}],
    apres:{html:`|${Z} + 1| = |${Z} − (${H(MED.a)})| = AM et |${Z} − ${H(MED.b)}| = BM : AM = BM, la [[mediatrice|médiatrice]] de [AB], ici la droite d’équation ${eqDroite(MED.l)}. Pour aller plus loin : [[ensemble-argument|un ensemble défini par un argument]].`}}},
{cle:'mediatrice-calc',beat:5,scene:'plan',d:1,set:PL({vue:'med2',pts:'med2',pv:1,lines:'med2',sub:''}),sujet:'la médiatrice dans un calcul',
  text:[`Cherche l’ensemble des points M d’affixe ${Z} tels que ${M(String.raw`|z-2i|=|z+2|`,`|${Z} − 2${I}| = |${Z} + 2|`)}.`,{t:'L’ensemble des points M est…',fort:true}],
  pari:{...VF([
    [`la droite d’équation ${eqDroite(MED2.lf)}`,false,`Tu as lu |${Z} + 2| comme la distance au point 2 : |${Z} + 2| = |${Z} − (−2)|, c’est la distance au point d’affixe −2.`,`Écris |${Z} + 2| sous la forme |${Z} − <i>b</i>| : que vaut <i>b</i> ?`],
    [`la droite d’équation ${eqDroite(MED2.l)}`,true,`Oui : A(${H(MED2.a)}) et B(${H(MED2.b)}), et la médiatrice de [AB] passe par O et par le milieu ${H(MED2.milieu)} : ${eqDroite(MED2.l)}.`],
    [`la droite d’équation ${eqDroite(MED2.ab)}`,false,`Tu as pris la droite (AB) : l’ensemble cherché est la médiatrice de [AB], pas la droite qui passe par A et B.`,`${eqDroite(MED2.ab)} passe-t-elle par A et B ? Est-ce ce qu’on cherche ?`]]),
    reveal:[{p:{pv:2},d:800},{p:{pv:3},d:1000}],
    apres:{html:`|${Z} + 2| = |${Z} − (${H(MED2.b)})| : B a pour affixe ${H(MED2.b)}. O est à ${ent(T.OA)} de A et de B : il est sur la médiatrice.`}}},
{cle:'cercle-module',beat:5,scene:'plan',d:1,set:PL({vue:'cm',pts:'cm',pv:1,circ:'cm',sub:''}),sujet:'|kz − w| = r : mettre k en facteur',
  text:[`|${kz(CM.k,CM.w)}| = ${CM.r}.`,`Mets ${CM.k} en facteur dans le module.`,{t:`L’ensemble des points M d’affixe ${Z} est…`,fort:true}],
  pari:{...VF([
    [`le cercle de centre le point d’affixe ${H(CM.centre)} et de rayon ${CM.r}`,false,`Tu as sorti le facteur ${CM.k} sans diviser le rayon : ${NW(`${CM.k}|${Z} − (${H(CM.centre)})| = ${CM.r}`)} donne ${NW(`|${Z} − (${H(CM.centre)})| = ${CM.r1}`)}.`,`${NW(`|${CM.k}(${Z} − (${H(CM.centre)}))|`)} = ${NW(`${CM.k}|${Z} − (${H(CM.centre)})|`)} = ${CM.r} : que vaut ${NW(`|${Z} − (${H(CM.centre)})|`)} ?`],
    [`le cercle de centre le point d’affixe ${H(CM.centre)} et de rayon ${CM.r1}`,true,`Oui : ${NW(`${kz(CM.k,CM.w)} = ${CM.k}(${Z} − (${H(CM.centre)}))`)}, donc le rayon est ${NW(`${CM.r}/${CM.k} = ${CM.r1}`)}.`],
    [`le cercle de centre le point d’affixe ${H(CM.faux.centreOppose)} et de rayon ${CM.r}`,false,`Deux erreurs : le facteur n’est pas divisé, et le centre a le mauvais signe. Dans ${NW(`|${Z} − ω|`)}, le centre est le point d’affixe ω.`,`Dans ${NW(`|${Z} − ω| = <i>r</i>`)}, le centre est le point d’affixe ω. Que vaut ω pour ${NW(`${kz(CM.k,CM.w)} = ${CM.k}(${Z} − ω)`)} ?`]]),
    reveal:[{p:{pv:2},d:600},{p:{pv:3},d:1500}],
    apres:{html:`${NW(`${kz(CM.k,CM.w)} = ${CM.k}(${Z} − (${H(CM.centre)}))`)}, donc ${NW(`${CM.k}|${Z} − (${H(CM.centre)})| = ${CM.r}`)} : ${NW(`|${Z} − (${H(CM.centre)})| = ${CM.r1}`)}.`}}},

/* ===== 6. au bac ===== */
{cle:'bac',beat:6,scene:'plan',d:1,set:PL({vue:'bac20',pts:'bac1',pv:1,sub:'Sujet SExp 2020'}),sujet:'le premier geste d’un exercice de bac',
  text:['Sujet SExp 2020, session normale, exercice 2, questions 2 b) et 2 c) (0,5 + 0,5).',`2)a) est supposée faite : on a <i>ac</i> = 4<i>b</i>.`,{t:'Pour 2)c), premier geste ?',fort:true}],
  html:()=>enonce20(),
  pari:{...VF([
    [`écrire <i>a</i> = 4<i>b</i>/<i>c</i>, puis prendre les formes trigonométriques de <i>b</i> et <i>c</i>`,true,`Oui : 2)a) donne <i>ac</i> = 4<i>b</i>, donc <i>a</i> = 4<i>b</i>/<i>c</i> (<i>c</i> ≠ 0), et les formes de <i>b</i> et de <i>c</i> font le reste.`],
    [`chercher le module et un argument de <i>a</i> sur ${A20}`,false,`Tu attaques de front ce que le sujet te fait déduire : cet argument n’est pas une valeur remarquable qu’on lit directement.`,`(${exStr(B20.a.im)})/(${exStr(B20.a.re)}) est-il la tangente d’un angle que tu connais ? Que donne 2)a) ?`],
    [`développer 4(cos ${AH(B20.ka)} + ${I} sin ${AH(B20.ka)}) et comparer à <i>a</i>`,false,`Tu montres en développant ce que tu ne connais pas encore : cos ${AH(B20.ka)} et sin ${AH(B20.ka)} ne sont pas encore connus.`,`Connais-tu cos ${AH(B20.ka)} avant d’avoir fini ?`]]),
    apres:{html:`<i>a</i> = 4<i>b</i>/<i>c</i> : <i>c</i> ≠ 0, et la question dit « en déduire ». Le sujet te donne la route : 2)a) fournit <i>ac</i> = 4<i>b</i>, 2)b) les formes de <i>b</i> et <i>c</i>. Lire les sous-questions précédentes avant d’attaquer est le geste.`}}},
{cle:'bac-a',beat:6,scene:'plan',d:1,set:PL({vue:'bac20',pts:'bac2',pv:1,circ:'bac2',segs:'bac2',sub:'Questions 2 b) et 2 c)'}),sujet:'les formes de b et c, puis le quotient',
  text:['Voici 2)b) et 2)c), commentés.'],
  deriv:[{tex:String.raw`b=${TX(B20.b)}=2\left(\cos\dfrac{\pi}{3}+i\sin\dfrac{\pi}{3}\right)=${polStr(Q(4,1),B20.kb,'tex')}`,alt:`<i>b</i> = ${H(B20.b)} = ${B20.rb}(cos ${AH(B20.kb)} + ${I} sin ${AH(B20.kb)}) = ${polStr(Q(4,1),B20.kb)}`,r:`|<i>b</i>| = ${B20.rb} ; cos θ = ${CS(B20.kb).c} et sin θ = ${CS(B20.kb).s}.`},
    {tex:String.raw`c=${TX(B20.c)}=2\left(\cos\dfrac{\pi}{4}+i\sin\dfrac{\pi}{4}\right)=${polStr(Q(4,1),B20.kc,'tex')}`,alt:`<i>c</i> = ${H(B20.c)} = ${B20.rc}(cos ${AH(B20.kc)} + ${I} sin ${AH(B20.kc)}) = ${polStr(Q(4,1),B20.kc)}`,r:`|<i>c</i>| = ${B20.rc} ; cos θ = ${CS(B20.kc).c} et sin θ = ${CS(B20.kc).s}.`},
    {tex:String.raw`a=\dfrac{4b}{c}`,alt:`<i>a</i> = 4<i>b</i>/<i>c</i>`,r:'2)a) donne <i>ac</i> = 4<i>b</i>, et <i>c</i> ≠ 0.'},
    {tex:String.raw`\begin{aligned}=\;&4\times\dfrac{${B20.rb}}{${B20.rc}}\Bigl[\cos\Bigl(\dfrac{\pi}{3}-\dfrac{\pi}{4}\Bigr)\\&+i\sin\Bigl(\dfrac{\pi}{3}-\dfrac{\pi}{4}\Bigr)\Bigr]\end{aligned}`,alt:`= 4 × ${B20.rb}/${B20.rc} [cos(${AH(B20.kb)} − ${AH(B20.kc)}) + ${I} sin(${AH(B20.kb)} − ${AH(B20.kc)})]`,r:'La règle du quotient : on divise les modules, on retranche les arguments.'},
    {tex:String.raw`=4\left(\cos\dfrac{\pi}{12}+i\sin\dfrac{\pi}{12}\right)`,alt:`= 4(cos ${AH(B20.ka)} + ${I} sin ${AH(B20.ka)})`,r:`${AH(B20.kb)} − ${AH(B20.kc)} = ${AH(B20.k0)}.`,p:{pv:2},d:900}]},
{cle:'bac-b',beat:6,scene:'plan',d:1,set:PL({vue:'bac20',pts:'bac2',pv:2,circ:'bac2',segs:'bac2',sub:'Une ligne de la leçon'}),sujet:'cos(π/12) par identification',
  text:[`Le sujet s’arrête à 2)c). Ligne de la leçon : <i>a</i> s’écrit aussi ${A20}.`,{t:`Donc cos ${AH(B20.ka)} = ?`,fort:true}],
  pari:{...VF([
    [M(exStr(B20.leurre.huit,'tex'),exStr(B20.leurre.huit)),false,`Tu as pris la partie imaginaire de <i>a</i>, puis divisé par 16, le carré du module : le module de <i>a</i> est 4, et la partie réelle de <i>a</i> est 4cos ${AH(B20.ka)}.`,`|<i>a</i>| = 4 : dans 4(cos ${AH(B20.ka)} + ${I} sin ${AH(B20.ka)}), quelle est la partie réelle, et par quoi la divise-t-on ?`],
    [M(exStr(B20.cos,'tex'),exStr(B20.cos)),true,`Oui : ${NW(A20)} = ${NW(`4cos ${AH(B20.ka)} + 4${I} sin ${AH(B20.ka)}`)}, donc ${NW(`4cos ${AH(B20.ka)} = ${exStr(B20.a.re)}`)}.`],
    [M(exStr(B20.leurre.inverse,'tex'),exStr(B20.leurre.inverse)),false,`Tu as pris la partie imaginaire de <i>a</i> : ${exStr(B20.leurre.inverse)} est sin ${AH(B20.ka)}. La partie réelle de <i>a</i> est 4cos ${AH(B20.ka)}.`,`Dans 4(cos ${AH(B20.ka)} + ${I} sin ${AH(B20.ka)}), lequel est la partie réelle ?`]]),
    apres:{html:`Deux écritures d’un même nombre : on égale les parties réelles, puis les parties imaginaires. ${NW(`sin ${AH(B20.ka)} = ${exStr(B20.sin)}`)}.`}}},
{cle:'bac-copie',beat:6,scene:'plan',d:1,set:PL({vue:'bac20',pts:'bac2',pv:2,circ:'bac2',segs:'bac2',sub:'La rédaction'}),sujet:'rédiger 2)b) et 2)c)',
  text:['La rédaction attendue pour 2)b) et 2)c).','Barème du sujet : 2)b) 0,5 ; 2)c) 0,5.'],
  html:()=>`<div class="lg-copie">${[
    `<b>2 b)</b> ${NW(`<i>b</i> = ${H(B20.b)} = ${B20.rb}(cos ${AH(B20.kb)} + ${I} sin ${AH(B20.kb)})`)} et ${NW(`<i>c</i> = ${H(B20.c)} = ${B20.rc}(cos ${AH(B20.kc)} + ${I} sin ${AH(B20.kc)})`)}.`,
    `Soit, en exponentielles : ${NW(`<i>b</i> = ${polStr(Q(4,1),B20.kb)}`)} et ${NW(`<i>c</i> = ${polStr(Q(4,1),B20.kc)}`)}.`,
    `<b>2 c)</b> D’après 2)a), ${NW('<i>ac</i> = 4<i>b</i>')} et <i>c</i> ≠ 0, donc ${NW('<i>a</i> = 4<i>b</i>/<i>c</i>')}.`,
    `${NW(`<i>a</i> = 4 × ${B20.rb}/${B20.rc} × ${EI(`(${AH(B20.kb)} − ${AH(B20.kc)})`)} = 4${EK(B20.k0)}`)} : ${NW(`<i>a</i> = 4(cos ${AH(B20.ka)} + ${I} sin ${AH(B20.ka)})`)}.`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`},
{cle:'bac-2',beat:6,scene:'plan',d:1,set:PL({vue:'bac23',pts:'b23',pv:1,segs:'b23',sub:'Sujet SM 2023'}),sujet:'la forme exponentielle de 1 − i',
  text:['Sujet SM 2023, session normale, exercice 3, question 1 (0,5 + 0,25 + 0,25).',{t:`1)a), premier nombre : 1 − ${I} = ?`,fort:true}],
  html:()=>enonce23a(),
  pari:{...VF([
    [polStr(Q(2,1),T.B23.ku,'html'),true,`Oui : |1 − ${I}| = √(1² + (−1)²) = ${modStr(Q(2,1))}, et le point est sous l’axe des réels : 1 − ${I} = ${polStr(Q(2,1),B23.ku)}.`],
    [polStr(Q(2,1),-B23.ku,'html'),false,`Tu as perdu le signe de l’argument : 1 − ${I} est au-dessous de l’axe des réels, son argument est négatif.`,`Le point 1 − ${I} est-il au-dessus ou au-dessous de l’axe des réels ?`],
    [polStr(Q(4,1),-B23.ku,'html'),false,`Deux erreurs : le module est √(1² + 1²) = ${modStr(Q(2,1))} et non 1 + 1, et l’argument est négatif.`,`|1 − ${I}|² = 1² + (−1)² = ? Et le point est-il au-dessus de l’axe ?`]]),
    reveal:[{p:{pv:2},d:1100}],
    apres:{html:`1 + √3 ${I} = ${polStr(Q(4,1),B23.kv)}. Le produit vaut ${modStr(Q(2,1))} × 2 ${EI(`(${AH(B23.kv)} − ${AH(-B23.ku)})`)} = ${polStr(Q(8,1),B23.kp)} ; divisé par ${B23.den} : ${EK(B23.kp)}, de module 1. Retrouver un module égal à 1 après la division est le bon contrôle de ta ligne. Sujet SM, à la portée des trois filières : ces trois questions n’emploient que des outils de ton programme.`}}},
{cle:'bac-2-b',beat:6,scene:'plan',d:1,set:PL({vue:'bac23',pts:'b23b',pv:1,sub:'Sujet SM 2023'}),sujet:'la tangente par identification',
  text:[`Développé, le produit vaut (${exStr(B23.p.re)}) + ${I}(${exStr(B23.p.im)}).`,{t:`Pour obtenir tan ${AH(B23.kp)} à partir de ce produit, on divise…`,fort:true}],
  html:()=>enonce23b(),
  pari:{...VF([
    ['la partie réelle par la partie imaginaire',false,`Tu as pris la tangente à l’envers : tan = sin/cos, la partie imaginaire sur la partie réelle.`,'tan = sin/cos : lequel est la partie imaginaire ?'],
    ['la partie imaginaire par la partie réelle',true,`Oui : tan ${AH(B23.kp)} est le quotient de la partie imaginaire par la partie réelle, le module ${B23.den} se simplifie.`],
    [`la partie imaginaire par le module ${B23.den}`,false,`Tu as écrit sin ${AH(B23.kp)}, la partie imaginaire divisée par ${B23.den} : la tangente est le quotient du sinus par le cosinus, le module se simplifie.`,`Diviser la partie imaginaire par ${B23.den} donne le sinus. tan = ?`]]),
    reveal:[{p:{pv:2},d:900}],
    apres:{tex:[[B23.chaine.tex,B23.chaine.alt]],html:'Barème du sujet : 1)b) 0,25 ; 1)c) 0,25.'}}},
{cle:'bac-redige',beat:6,scene:'plan',d:1,set:PL({vue:'bac23s',pts:'bac23s',pv:1,segs:'bac23s',lab:0,sub:'Sujet SExp 2023'}),sujet:'rédiger un argument à partir d’un produit',
  text:['Une question neuve, à rédiger seul : Sciences expérimentales, 2023, session normale, exercice 2.'],
  html:()=>enonce23s(),
  etats:[{p:{pv:2}}],
  redige:{sur:0.75,p:{pv:2},consigne:'Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.',
    indices:[`Pour a, écris la forme algébrique de <i>c</i>, puis développe <i>ac</i>.`,`Pour b, prends l’argument des deux membres de l’égalité trouvée en a. Quel lien y a-t-il entre l’argument de <i>c</i> et celui de <i>b</i> ?`],
    lignes:[
      {t:`a) J’ai développé, avec ${NW(`<i>c</i> = 1 + √2 − ${I}`)} : ${NW(`(√2 + ${I}√2)(1 + √2 − ${I})`)} ${NW(`= √2 + 2 − ${I}√2 + ${I}√2 + 2${I} + √2`)} ${NW(`= 2 + 2√2 + 2${I} = 2<i>b</i>`)}.`,p:0.25},
      {t:`b) J’ai pris les arguments de ${NW('<i>ac</i> = 2<i>b</i>')} : ${NW('arg(<i>a</i>) + arg(<i>c</i>) ≡ arg(<i>b</i>) [2π]')}, car 2 est un réel positif.`,p:0.25},
      {t:`J’ai utilisé le conjugué, ${NW(`<i>c</i> = ${OV('<i>b</i>')}`)}, donc ${NW('arg(<i>c</i>) ≡ −arg(<i>b</i>) [2π]')}.`,p:0.125},
      {t:`J’ai remplacé, avec ${NW(`arg(<i>a</i>) ≡ ${AH(3)} [2π]`)}, et conclu : ${NW(`2arg(<i>b</i>) ≡ ${AH(3)} [2π]`)}.`,p:0.125}],
    note:`Passer par les exponentielles est juste aussi. Le sujet compte 0,25, puis 0,5 point. Le partage ligne par ligne est le nôtre.`}},

/* ===== 7. bilan ===== */
{cle:'q1',beat:7,scene:'quiz',set:{qi:0,rv:0},sujet:'un facteur dans un module',
  text:[`Une copie : « |${Q1.exp}| = ${Q1.r}, donc M est sur le cercle de centre le point d’affixe ${H(Q1.c.centre)} et de rayon ${Q1.r}. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`le centre est le point d’affixe ${H(Q1.faux.centre)} : ${Q1.exp} = ${Q1.k}(${Z} − (${H(Q1.faux.centre)}))`,false,`Le centre était juste : ${Q1.exp} = ${Q1.k}(${Z} − (${H(Q1.c.centre)})). Le signe se lit à l’envers dans la correction proposée.`,`${Q1.exp} = ${Q1.k}(${Z} − ?)`],
    [`le rayon est ${Q1.c.r1} : ${Q1.k}|${Z} − (${H(Q1.c.centre)})| = ${Q1.r}`,true,`Oui : ${Q1.k}|${Z} − (${H(Q1.c.centre)})| = ${Q1.r} donne |${Z} − (${H(Q1.c.centre)})| = ${Q1.r}/${Q1.k} = ${Q1.c.r1}.`],
    [`le rayon est ${Q1.faux.rayon} : on multiplie ${Q1.r} par ${Q1.k}`,false,`Tu as passé le facteur du mauvais côté : ${Q1.k}|${Z} − (${H(Q1.c.centre)})| = ${Q1.r} donne |${Z} − (${H(Q1.c.centre)})| = ${Q1.r}/${Q1.k}.`,`${Q1.k}|${Z} − (${H(Q1.c.centre)})| = ${Q1.r} : que vaut |${Z} − (${H(Q1.c.centre)})| ?`]]),
    apres:{html:`${Q1.exp} = ${Q1.k}(${Z} − (${H(Q1.c.centre)})), donc |${Z} − (${H(Q1.c.centre)})| = ${Q1.c.r1}. Le centre était juste.`}}},
{cle:'q2',beat:7,scene:'quiz',set:{qi:1,rv:0},sujet:'la médiatrice dans une copie',
  text:[`Une copie : « |${Z} − 1| = |${Z} + ${I}|, avec A(1) et B(−${I}) : AM = BM, M est sur la médiatrice de [AB]. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`B a pour affixe ${I} : |${Z} + ${I}| s’écrit |${Z} − ${I}|`,false,`|${Z} + ${I}| = |${Z} − (−${I})| : B a bien pour affixe −${I}, la copie est juste.`,`|${Z} + ${I}| = |${Z} − ?|`],
    [`aucune erreur : |${Z} + ${I}| = |${Z} − (−${I})|`,true,`Oui : la copie est juste, AM = BM décrit bien la médiatrice de [AB].`],
    [`le lieu est le cercle de diamètre [AB] : AM = BM le dit`,false,`AM = BM décrit la médiatrice de [AB], pas le cercle de diamètre [AB]. La copie est juste.`,'Sur un cercle de diamètre [AB], AM = BM en tout point ?']]),
    apres:{html:`La copie est juste : |${Z} + ${I}| = |${Z} − (−${I})| = BM.`}}},
{cle:'q3',beat:7,scene:'quiz',set:{qi:2,rv:0},sujet:'(2i)² dans une linéarisation',
  text:[`Une copie : « ${S2} = (${EI('2'+X)} − 2 + ${EI('−2'+X)})/4 = ½cos 2${X} − ½. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`le −2 devait être +2 : ${S2} = ${linStr(Q3.faux.plus)}`,false,`Le terme du milieu est bien −2 : ${EI(X)}${EI('−'+X)} = 1, et le carré d’une différence donne −2<i>ab</i>.`,`(<i>a</i> − <i>b</i>)² : quel signe devant 2<i>ab</i> ?`],
    [`(2${I})² vaut ${fr(SINC.dnum,0)} : ${S2} = ${linStr(L2s)}`,true,`Oui : le dénominateur est (2${I})² = ${fr(SINC.dnum,0)}, pas 4.`],
    [`${EI('2'+X)} + ${EI('−2'+X)} vaut cos 2${X} : ${S2} = ${linStr(Q3.faux.cos)}`,false,`${EI('2'+X)} + ${EI('−2'+X)} vaut 2cos 2${X} : la copie l’a bien regroupé. Son erreur est ailleurs.`,`${EI('<i>kx</i>')} + ${EI('−<i>kx</i>')} = ?`]]),
    apres:{html:`En ${X} = π/2, la copie donne ${fr(Q3.val,0)} ; sin²(π/2) = ${fr(Q3.vrai,0)}.`}}},
{cle:'q4',beat:7,scene:'quiz',set:{qi:3,rv:0},sujet:'le module oublié à l’identification',
  text:[`Une copie : « <i>u</i> = 2${EK(1)} = ${NW(`${exStr(Q4.re)} + ${I}${exStr(Q4.im)}`)}, donc cos ${AH(1)} = ${exStr(Q4.re)}. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`cos et sin sont intervertis : cos ${AH(1)} = ${exStr(Q4.im)}`,false,`La copie a bien lu la partie réelle. Dans <i>r</i>${EI('θ')}, la partie réelle est <i>r</i>cos θ : elle vaut 2cos ${AH(1)}.`,`Dans <i>r</i>(cos θ + ${I} sin θ), la partie réelle est <i>r</i>cos θ ou <i>r</i>sin θ ?`],
    [`il faut diviser par le module 2 : cos ${AH(1)} = ${exStr(Q4.cos)}`,true,`Oui : la partie réelle de <i>u</i> est <i>r</i> cos ${AH(1)} avec <i>r</i> = 2 : il faut la diviser par 2.`],
    [`il faut diviser par 4 : cos ${AH(1)} = ${exStr(Q4.faux.huit)}`,false,`Le module est 2 : diviser par 4 compte le module deux fois. ${exStr(Q4.re)} est la partie réelle de <i>u</i>, qui vaut 2cos ${AH(1)}.`,`${exStr(Q4.re)} est la partie réelle de <i>u</i>, qui vaut 2cos ${AH(1)}. Divise par 2 seulement.`]]),
    apres:{html:`2cos ${AH(1)} = ${exStr(Q4.re)}, donc cos ${AH(1)} = ${exStr(Q4.cos)}.`}}},
{cle:'fin',beat:7,scene:'end',set:{n:0},seq:[{p:{n:5},d:3000,w:300}],
  text:['Fin de la leçon « Euler, linéarisation, ensembles de points ».'],html:()=>profileHTML()}
];

/* l'énoncé cité du sujet SExp 2020 (question 2, b et c) et celui du sujet SM 2023 (question 1) : mot pour mot */
function enonce20(){
  const a=M(String.raw`a=\left(\sqrt{6}+\sqrt{2}\right)+i\left(\sqrt{6}-\sqrt{2}\right)`,`<i>a</i> = (√6 + √2) + <i>i</i>(√6 − √2)`), b=M(String.raw`b=1+i\sqrt{3}`,`<i>b</i> = 1 + <i>i</i>√3`), c=M(String.raw`c=\sqrt{2}+i\sqrt{2}`,`<i>c</i> = √2 + <i>i</i>√2`);
  const ac=M(String.raw`b\bar{c}=a`,'<i>b</i><span class="ov"><i>c</i></span> = <i>a</i>'), ac2=M('ac=4b','<i>ac</i> = 4<i>b</i>'), a2=M(String.raw`a=4\left(\cos\dfrac{\pi}{12}+i\sin\dfrac{\pi}{12}\right)`,`<i>a</i> = 4(cos π/12 + <i>i</i> sin π/12)`);
  return `<div class="lg-copie lg-enonce">${[
    `<b>2)</b> Soient les nombres complexes ${a}, ${b} et ${c}`,
    `<b>a)</b> (0,75) Vérifier que ${ac}, puis en déduire que ${ac2}`,
    `<b>b)</b> (0,5) Ecrire les nombres complexes <i>b</i> et <i>c</i> sous forme trigonométrique.`,
    `<b>c)</b> (0,5) En déduire que ${a2}`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`;
}
/* l'énoncé cité du sujet SExp 2023, exercice 2, question 3 : mot pour mot */
function enonce23s(){
  return `<div class="lg-copie lg-enonce">${[
    `Dans le plan complexe rapporté à un repère orthonormé direct ${M(String.raw`(O,\vec{u},\vec{v})`,'(O, <i>u</i>, <i>v</i>)')}, on considère les points <i>A</i>, <i>B</i>, <i>C</i> et <i>D</i> d’affixes respectives ${NW(`<i>a</i> = √2 + ${I}√2`)}, ${NW(`<i>b</i> = 1 + √2 + ${I}`)}, ${NW(`<i>c</i> = ${OV('<i>b</i>')}`)} et ${NW(`<i>d</i> = 2${I}`)}`,
    `[…] <b>3) a)</b> (0,25) Vérifier que ${NW('<i>ac</i> = 2<i>b</i>')}`,
    `<b>b)</b> (0,5) En déduire que ${NW(`2arg(<i>b</i>) ≡ ${AH(3)} [2π]`)}`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>
    <p>${ctx.ty(`On a trouvé en question 1 : ${NW(`<i>a</i> = 2(cos ${AH(3)} + ${I} sin ${AH(3)})`)}.`)}</p>`;
}
// une formule de l'énoncé en bloc (display) : KaTeX ne la coupe pas au milieu
const MB=(tex,alt)=>`<span class="m" data-display="1" data-tex="${String(tex).replace(/"/g,'&quot;')}">${alt}</span>`;
const enBloc=l=>l.startsWith('<span class="m"')?l:`<p>${ctx.ty(l)}</p>`;
function enonce23a(){
  // le sujet débute par « On considère le nombre complexe u = 1 + (2 − √3) i » ; ce nombre ne sert pas à la question 1 : on ne l'affiche pas
  const n1=M('1-i','1 − <i>i</i>'), n2=M(String.raw`1+\sqrt{3}\,i`,'1 + √3 <i>i</i>');
  return `<div class="lg-copie lg-enonce">${[
    `<b>1)</b> <b>a)</b> (0,5) Écrire sous forme exponentielle les nombres complexes : ${n1} et ${n2}`].map(enBloc).join('')}</div>`;
}
function enonce23b(){
  const e=MB(String.raw`\textstyle\frac{(1-i)(1+\sqrt{3}\,i)}{2\sqrt{2}}=e^{i\frac{\pi}{12}}`,`(1 − <i>i</i>)(1 + √3 <i>i</i>)/(2√2) = <i>e</i><sup><i>i</i>π/12</sup>`), t=MB(String.raw`\textstyle\tan\!\left(\frac{\pi}{12}\right)=2-\sqrt{3}`,`tan(π/12) = 2 − √3`);
  return `<div class="lg-copie lg-enonce">${[
    `<b>b)</b> (0,25) Montrer que :`,e,
    `<b>c)</b> (0,25) En déduire que :`,t].map(enBloc).join('')}</div>`;
}
// une inégalité ne commence jamais une ligne : espace insécable devant < et > (le noyau soude déjà =, ≤, ≥…, mais pas < et >)
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>) (?=\S)/g,' $1 '):s;
const insecT=v=>typeof v==='function'?()=>insecT(v()):Array.isArray(v)?v.map(insecT):v&&typeof v==='object'&&'t' in v?{...v,t:insec(v.t)}:insec(v);
STEPS.forEach(st=>{st.text=insecT(st.text);const P=st.pari||st.verifie;
  if(P)P.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});
  (st.deriv||[]).forEach(x=>{x.r=insec(x.r);});});

/* ---------- les mots ---------- */
const mots={
  onde:{t:'onde',d:'Dans cette leçon, une onde est la courbe d’une fonction x ↦ a + b·cos(kx) : elle monte et descend régulièrement, avec la même période, entre deux valeurs.'},
  'formules-euler':{t:'formules d’Euler',d:'Pour tout réel x : cos x = (e^{ix} + e^{−ix})/2 et sin x = (e^{ix} − e^{−ix})/(2i). Elles viennent de e^{ix} = cos x + i sin x et de son conjugué e^{−ix} = cos x − i sin x.'},
  'angle-moitie':{t:'l’angle moitié',d:'1 + e^{iθ} = e^{iθ/2}(e^{−iθ/2} + e^{iθ/2}) = 2cos(θ/2)e^{iθ/2} : une application directe des formules d’Euler, en mettant e^{iθ/2} en facteur.'},
  lineariser:{t:'linéariser',d:'Écrire cosⁿx ou sinⁿx comme une somme de termes a·cos(kx) ou a·sin(kx), constante comprise : il n’y a plus de puissance, seulement des cosinus ou des sinus d’angles multiples.'},
  mediatrice:{t:'médiatrice',d:'La médiatrice d’un segment [AB] est la droite des points M tels que AM = BM : la perpendiculaire à (AB) passant par son milieu.'},
  'ensemble-argument':{t:'un ensemble défini par un argument',d:'L’argument de (z − a)/(z − b) mesure l’angle (MB, MA). Un réel non nul : M est sur la droite (AB), privée de A et de B. Un imaginaire pur non nul : l’angle en M est droit, M est sur le cercle de diamètre [AB], privé de A et de B.'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q3s=[['euler-somme','un nombre et son conjugué : la somme'],['carre','la ligne qui regroupe, pour cos²x'],['retour-cube','la ligne qui regroupe, pour cos³x']];
  const res=Q3s.map(([k])=>ctx.juste(k));
  const {phrase}=ctx.bilan(),controle=STEPS.filter(s=>s.verifie);
  const ligne=`${phrase} Dont tes trois questions du cœur de la leçon : ${res.filter(x=>x===true).length} sur ${Q3s.length}.`;
  const mark=r=>r===true?'✓':r===false?'✗':'·', cls=r=>r===true?'ok':r===false?'ko':'';
  const tete=t=>`<li class="tete">${t}</li>`;
  const rows=tete(`Les ${controle.length} questions de contrôle`)+controle.map(s=>{const r=ctx.juste(s.k);return `<li class="${cls(r)}">${mark(r)} ${s.sujet}</li>`;}).join('')
    +tete(`Les ${Q3s.length} questions du cœur`)+Q3s.map(([,t],i)=>`<li class="${cls(res[i])}">${mark(res[i])} ${t}</li>`).join('')
    +tete('À faire : les exercices')+`<li>· ${EI(X)}, son conjugué, la somme et la différence : exercice 1</li><li>· linéariser cos²x, sin²x, cos³x, sin³x : exercice 2</li><li>· |z − a| = |z − b| : la médiatrice : exercice 3</li><li>· |kz − w| = r : le cercle, le facteur dans un module : exercice 4</li><li>· cos, sin ou tan d’un angle ±π/12, ±5π/12 ou ±7π/12 : exercice 5</li>`;
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/complexes-3/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- contrôles par étape ---------- */
ST.nOk=false;ST.nMontre=false;ST.nEssais=0;ST.nVus=[];ST.nDispo=false;
const resetS=()=>{ST.nOk=false;ST.nMontre=false;ST.nEssais=0;ST.nVus=[];ST.nDispo=false;};
// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape();if(!z||!st||st.cle!=='sav-test')return;
  if(ctx.juste('sav-test')===true&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="euler-somme">Passer à la suite →</button>`;}
let minuteur=null;
const CTL={
  saut:{html:()=>'<div id="saut"></div>',init(){majSaut();}},
  // n : la puissance de cos x, quatre crans ; « Montre-moi » après deux essais ou vingt secondes
  n:{html:()=>`<div class="ctl"><label class="sl"><span>Puissance <i>n</i> : <output id="onn"></output></span><input id="rn" type="range" min="1" max="${T.NCRAN}" step="1" aria-label="Puissance n"></label></div><p class="ctl-note" id="nfb"></p><button type="button" class="ctl-btn alt${ST.nDispo&&!ST.nOk&&!ST.nMontre?'':' lg-cache'}" id="montre"${ST.nMontre||ST.nOk?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.onde,rn=$('#rn'),bt=$('#montre');
      const dispo=()=>{if(ST.nOk||ST.nMontre)return;ST.nDispo=true;const b=$('#montre');if(b)b.classList.remove('lg-cache');};
      const FINAL=`Les puissances paires se répètent tous les π et ne descendent jamais sous 0. ${C2} a l’allure d’une onde : laquelle exactement ? Et ${C3} ?`;
      const sync=(lect=1)=>{const n=+rn.value;$('#onn').innerHTML=String(n);sc.p.n=n;sc.p.lect=lect;sc.render();
        $('#nfb').innerHTML=ty(ST.nOk||ST.nMontre?FINAL:'Fais glisser la puissance. Quelle est la période, et entre quelles valeurs la courbe reste-t-elle ?');};
      let jeton=0;
      // la lecture (période, valeurs) n'apparaît qu'une fois la courbe tracée
      const joue=()=>{ctx.stop();const mon=++jeton;sc.p.cb=0;sync(0);ctx.tween(sc,{cb:1},700).then(()=>{const st=ctx.etape();if(mon===jeton&&st&&st.cle==='onde-curseur'){sc.p.lect=1;sc.render();}});};
      rn.value=2;
      rn.addEventListener('input',joue);
      const essai=()=>{if(ST.nOk||ST.nMontre)return;const n=+rn.value;if(!ST.nVus.includes(n))ST.nVus.push(n);ST.nEssais++;if(ST.nEssais>=2)dispo();if(ST.nVus.length>=3){ST.nOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();sync(sc.p.lect);}};
      rn.addEventListener('change',essai);
      bt.addEventListener('click',()=>{if(ST.nOk||ST.nMontre)return;ST.nMontre=true;bt.disabled=true;bt.hidden=true;ctx.majNav();rn.value=3;joue();});
      ST.nVus=[2];sync();
      clearTimeout(minuteur);minuteur=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='onde-curseur')dispo();},20000);}},
};
// « Passer à l'énigme » ; après un choix (clic ou touche), le noyau a rendu la réponse
const surClicL=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');
  if(b&&root.contains(b)){const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0)ctx.aller(i);return;}
  setTimeout(majSaut,0);};
const surToucheL=()=>setTimeout(majSaut,0);
root.addEventListener('click',surClicL);window.addEventListener('keydown',surToucheL);

return {BEATS,STEPS,CTL,mots,profileHTML, autrement: AUTREMENT,
  reset(){resetS();},
  plain:s=>s.replace(/⇔/g,' équivaut à ').replace(/⇒/g,' entraîne ').replace(/Δ/g,' delta ').replace(/δ/g,' delta ').replace(/≤/g,' inférieur ou égal à ').replace(/≥/g,' supérieur ou égal à '),
  demonter(){clearTimeout(minuteur);root.removeEventListener('click',surClicL);window.removeEventListener('keydown',surToucheL);}};
});
}
