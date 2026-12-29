/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les limites », partie A du chapitre « limites et continuité » (format v3). Plan d'auteur :
 * docs/refonte/specs/limites-continuite.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties : l'énigme (la cuve, dont la concentration approche 30 g/L sans l'atteindre), ce qu'il faut savoir (un test sur les limites de référence, qui permet de passer le
 * rappel), tendre vers,
 * deux infinis qui s'affrontent (les quatre formes indéterminées), à l'infini (le terme qui l'emporte),
 * en un point (Berkeley, puis le facteur qui s'annule), encadrer et composer, la continuité en un point,
 * le retour à l'énigme, deux extraits du bac 2021, le bilan. La partie B (continuité sur un intervalle,
 * valeurs intermédiaires) est annoncée à la fin.
 *
 * Les scènes vivent dans limites-scenes-{a,c}.js, les outils et les nombres dans limites-outils.js ; le
 * déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur
 * calculée n'est tapée à la main : elle sort d'un calcul de limites-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./limites-autrement";
import * as T from "./limites-outils";
import { scenesA } from "./limites-scenes-a";
import { scenesC } from "./limites-scenes-c";

const { fr, ent, M, outilsScene, TN, fracTxt, fracTex } = T;
const NNB = "\u00a0";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,hooks,S}=ctx;
const $=ctx.$;
const O=outilsScene(ctx);
const {ty}=O;

// les deux expériences du quiz : Berkeley (partie 5), puis les trois pièges du bilan
const PIEGES=[
  {tag:'1734 : Berkeley lit Newton',big:'((3 + *o*)^{2} − 9) / *o*',lignes:[...T.BK.o.map(T.bkLigne),`= ${T.BK_LIM} + *o*`,'Cauchy, 1821 : *o* s’approche de 0 sans jamais valoir 0']},
  {tag:'Copie 1 sur 3',big:'lim_{*x*→+∞} (*x*^{3} − 4*x*^{2}) = « ∞ − ∞ » = 0',lignes:['*x*^{3}(1 − 4/*x*) : le facteur 1 − 4/*x* tend vers 1','donc *x*^{3} l’emporte : +∞']},
  {tag:'Copie 2 sur 3',big:'lim_{*x*→1} *f*(*x*) = *f*(1) = 0',lignes:['pour *x* ≠ 1 : *f*(*x*) = *x* + 3',`la limite en 1 vaut ${T.Q2.lim}, pas *f*(1)`]},
  {tag:'Copie 3 sur 3',big:'lim_{*x*→2⁺} *f*(*x*) = +∞',lignes:['la droite *x* = 2 est asymptote','pas la droite *y* = 2']}];
scenesA(ctx,O);
scenesC(ctx,O,PIEGES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Tendre vers',court:'Limite'},{name:'Deux infinis qui s’affrontent',court:'∞ − ∞'},{name:'À l’infini : le terme qui l’emporte',court:'Infini'},{name:'En un point : le facteur qui s’annule',court:'0/0'},{name:'Encadrer, composer',court:'Encadrer'},{name:'Continuité en un point',court:'Continue'},{name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}
];
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
const PARI_NOTE='Pari noté. Fais l’expérience.';
// l'état complet d'une figure : tout est redit, rien n'est hérité de la figure d'avant
const Z=(f,o={})=>({f,dz:T.DZ0(f),yz:T.YZ0(f)||60,cb:0,bd:0,rp:0,multi:0,a:0,gry:1,np:0,x1:1,x2:3,x3:5,lect:0,cur:0,tt:10,trou:0,pt:0,asy:0,asyL:0,ecart:0,eq:0,ll:0,vers:0,...o});
// une limite en ligne : \lim_{x→a} g(x), avec son texte de repli
const L=(a,aAlt,g,gAlt)=>M(`\\lim_{x\\to ${a}} ${g}`,`lim_{x→${aAlt}} ${gAlt}`);
const LT=(a,aAlt,g,gAlt)=>[`\\lim_{x\\to ${a}} ${g}`,`lim_{x→${aAlt}} ${gAlt}`];
const I=x=>`<i>${x}</i>`;
const x_=I('x');
const fx_=`<i>f</i>(${x_})`;
// les nombres de l'énigme
const CU=T.CUVE, cuVol=T.VOL_Q;
// l'énoncé du sujet, cité mot pour mot, et ce que la leçon admet : deux blocs séparés
const ENONCE=ls=>`<div class="lg-copie lg-sujet">${ls.map(l=>`<p>${l}</p>`).join('')}</div>`;
const ADMIS=t=>`<div class="lg-admis"><p><b>Admis ici.</b> ${t}</p></div>`;
const FORMES=[['+\\infty-\\infty','« +∞ − ∞ »'],['0\\times\\infty','« 0 × ∞ »'],['\\dfrac{\\infty}{\\infty}','« ∞/∞ »'],['\\dfrac{0}{0}','« 0/0 »']];
const BAC_C=()=>`c) (0,5) Calculer ${M('\\lim_{x\\to0}\\dfrac{e^{2x}-4e^x+3}{e^{2x}-1}','lim_{x→0} (e^{2x} − 4e^x + 3)/(e^{2x} − 1)')}`;
const BAC_H=()=>[`Soit la fonction f définie sur ${M('[0,+\\infty[','[0, +∞[')} par : ${M('f(0)=0','f(0) = 0')} et ${M('f(x)=2x\\ln x-2x','f(x) = 2x ln x − 2x')} si ${x_} &gt; 0`,`1. (0,5) Montrer que f est continue à droite au point 0.`,`8. On considère la fonction h définie sur ℝ par ${M('h(x)=\\begin{cases}x^3+3x&;\\ x\\le0\\\\2x\\ln x-2x&;\\ x>0\\end{cases}','h(x) = x³ + 3x ; x ≤ 0 et h(x) = 2x ln x − 2x ; x > 0')}`,`a) (0,5) Etudier la continuité de h au point 0`];
const STEPS=[

/* ===== 0. l'énigme : la cuve ===== */
{cle:'cuve',beat:0,scene:'lim',set:Z('cuve',{gry:0,x1:T.T_Q}),d:1,sujet:'la concentration d’un mélange',
  text:[`Une cuve contient ${CU.v0} L d’eau pure.`,`Chaque minute, on y verse ${CU.debit} L d’eau salée, à ${CU.conc} g/L. Rien ne sort.`,{t:`Au bout de ${T.T_Q} minutes, la concentration vaut…`,fort:true}],
  pari:{...VF([
    [`${ent(T.C_Q)} g/L`,true,`Oui : en ${T.T_Q} minutes, la cuve a reçu ${ent(T.SEL_Q)} g de sel et contient ${ent(cuVol)} L : ${ent(T.SEL_Q)} / ${ent(cuVol)} = ${ent(T.C_Q)} g/L.`],
    [`${ent(T.C_Q_VOL0)} g/L`,false,`Tu as divisé le sel par les ${CU.v0} L du départ. Le volume grandit aussi : il vaut ${CU.v0} + ${CU.debit} × ${T.T_Q} = ${ent(cuVol)} L.`,`Le volume de la cuve change-t-il pendant ces ${T.T_Q} minutes ?`],
    [`${CU.conc} g/L`,false,`Tu as pris la concentration de l’eau versée. Mais la cuve contenait de l’eau pure au départ : le mélange est moins concentré que l’eau versée.`,`La cuve a commencé avec de l’eau pure : le mélange peut-il être aussi concentré que l’eau versée ?`]]),
    reveal:[{p:{gry:1},d:700},{p:{cb:1},d:1400},{p:{np:1},d:500},{p:{lect:1},d:400}],
    apres:{tex:[[`C(t)=\\dfrac{${T.SEL}\\,t}{${CU.v0}+${CU.debit}\\,t}`,`C(t) = ${T.SEL}t / (${CU.v0} + ${CU.debit}t)`]],html:'Le sel et l’eau s’accumulent tous les deux.'}}},
{cle:'cuve-pari',beat:0,scene:'lim',set:{eq:1},sujet:'prévoir la suite d’une concentration',
  text:['Le sel s’accumule sans fin. L’eau aussi.',{t:'Au bout de plusieurs jours, la concentration…',fort:true}],
  pari:{apresScene:true,...BET([['grandit sans fin, jour après jour',PARI_NOTE],['approche une valeur sans l’atteindre',PARI_NOTE,1],['atteint une valeur, puis s’y arrête',PARI_NOTE]]),
    reveal:[{p:{lect:0},d:300},{p:{dz:T.DZ_JOURS,x1:T.T_PARI[0],x2:T.T_PARI[1],x3:T.T_PARI[2],np:3},d:3200},{p:{lect:1},d:500},{p:{asy:1},d:800,w:300}],
    apres:{html:'La courbe se couche sous une droite qu’elle n’atteint pas.'}}},
{cle:'cuve-curseur',beat:0,scene:'lim',set:{dz:1.2*T.CRANS_T[0],np:0,lect:0,cur:1,tt:T.CRANS_T[0],asy:1,asyL:0,eq:0},ctl:'t',need:()=>!!(S.tOk||S.tMontre),needLabel:'Fais glisser le temps d’abord',sujet:'la concentration au fil du temps',
  text:[`Fais glisser le temps <i>t</i>, de ${ent(T.CRANS_T[0])} minutes jusqu’à ${ent(T.T_FIN)}.`,{t:`Trois questions restent ouvertes : pourquoi ${CU.conc} ? pourquoi jamais ${CU.conc} ? comment le savoir sans calculer C(${ent(T.T_FIN)}) ?`,fort:true}]},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'savoir',set:{q:1,qr:0,r1:0,r2:0,r3:0},sujet:'les limites de référence',
  text:['Avant de répondre, un seul test sur les limites de référence.',{t:'Que vaut cette limite ?',fort:true}],
  verifie:{...VF([
    ['+∞',true,`Oui : ${x_} reste positif et s’approche de 0, donc 1/${x_} devient aussi grand qu’on veut, avec le signe +.`],
    ['0',false,`Tu as pris la limite en +∞ : 1/${x_} → 0 quand ${x_} → +∞. Ici ${x_} s’approche de 0, et 1/${x_} grandit.`,`Que devient 1/${x_} quand ${x_} prend des valeurs de plus en plus proches de 0 ?`],
    ['−∞',false,`Tu as oublié le signe de 0⁺ : ${x_} reste positif, donc 1/${x_} aussi. Avec 0⁻, ce serait −∞.`,`${x_} s’approche de 0 en restant positif : 1/${x_} est-il positif ou négatif ?`]]),
    reveal:[{p:{qr:1},d:600},{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:300},{p:{r3:1},d:700,w:300}],
    apres:{html:`« ${x_} → 0⁺ » : ${x_} s’approche de 0 en restant positif. Au bac, on lit aussi « ${x_} → 0, ${x_} &gt; 0 ».`}}},

/* ===== 2. tendre vers ===== */
{cle:'nom-limite',beat:2,scene:'lim',set:{dz:T.DZ_JOURS,np:0,lect:0,cur:0,asy:1,asyL:0,eq:0},seq:[{p:{asyL:1},d:700,w:400}],sujet:'ce qu’est une limite',
  text:[`Reviens à la cuve. On dit que sa concentration C(<i>t</i>) [[limite|tend vers]] ${CU.conc} quand <i>t</i> tend vers +∞ : C(<i>t</i>) est aussi proche de ${CU.conc} qu’on veut dès que <i>t</i> est assez grand.`,`La droite d’équation <i>y</i> = ${CU.conc} est une [[asymptote|asymptote horizontale]] à la courbe.`,'Une limite peut être atteinte ou non : ici, elle ne l’est pas, on le prouvera.',{t:'Une limite dit où va f(x) ; elle peut être une valeur prise, ou non.',fort:true}],
  tex:[[`\\lim_{t\\to+\\infty}C(t)=${CU.conc}`,`lim_{t→+∞} C(t) = ${CU.conc}`]]},
{cle:'signe-zero',beat:2,scene:'lim',set:Z('inv2',{x1:T.INV_D[0],x2:T.INV_D[1]}),d:1,sujet:'diviser par un nombre qui s’approche de 0',
  text:[`Quand ${x_} s’approche de 2, ${x_} + 1 s’approche de 3 et ${x_} − 2 s’approche de 0.`,{t:`${x_} s’approche de 2 en restant plus petit que 2. Que vaut cette limite ?`,fort:true}],
  tex:[LT('2^{-}','2⁻','f(x)','f(x)')],
  pari:{...VF([
    ['elle vaut −∞',true,`Oui : ${x_} − 2 est négatif et s’approche de 0, ${x_} + 1 s’approche de 3. Le quotient est négatif et grandit en valeur absolue.`],
    ['elle vaut +∞',false,`Tu as pris le signe du numérateur. Le quotient suit aussi le signe de ${x_} − 2, négatif quand ${x_} &lt; 2.`,`${x_} &lt; 2 : quel est le signe de ${x_} − 2 ?`],
    ['elle n’existe pas',false,`Ici la limite existe : 3 divisé par un nombre qui s’approche de 0 devient aussi grand qu’on veut, avec un signe.`,`3 divisé par un nombre de plus en plus petit : que devient le quotient ? Regarde le signe de ${x_} − 2 pour ${x_} &lt; 2.`]]),
    reveal:[{p:{cb:1},d:1200},{p:{dz:1},d:1800,w:300},{p:{np:2},d:500},{p:{lect:1},d:500},{p:{asy:1,asyL:1},d:700}],
    apres:{tex:[[`\\lim_{x\\to2^{-}}f(x)=-\\infty,\\quad\\lim_{x\\to2^{+}}f(x)=+\\infty`,'lim_{x→2⁻} f(x) = −∞, lim_{x→2⁺} f(x) = +∞']],html:'Un nombre non nul divisé par un nombre qui s’approche de 0 en gardant son signe : un infini, avec le signe du quotient.'}}},

/* ===== 3. deux infinis qui s'affrontent ===== */
{cle:'trois-formes',beat:3,scene:'lim',set:Z('fi1',{x1:100,x2:1000}),d:1,sujet:'la différence de deux infinis',
  text:[`Quand ${x_} tend vers +∞, ${x_}² tend vers +∞, et ${x_} aussi.`,{t:`La différence ${x_}² − ${x_}, quand ${x_} tend vers +∞…`,fort:true}],
  pari:{...BET([['tend vers 0','Les valeurs lues le montrent : '+ent(T.FN.fi1(100))+' puis '+ent(T.FN.fi1(1000))+'. Ici, les deux infinis ne s’annulent pas.'],['tend vers +∞','C’est ce que montrent les valeurs : '+ent(T.FN.fi1(100))+' puis '+ent(T.FN.fi1(1000))+'.',1],['n’a pas de limite','Les valeurs grandissent sans fin : la limite existe, et c’est +∞.']]),
    reveal:[{p:{cb:1},d:900},{p:{dz:1000},d:3000,w:200},{p:{np:2},d:500},{p:{lect:1},d:500}]}},
{cle:'trois',beat:3,scene:'lim',set:Z('fi12',{cb:1}),d:1,seq:[{p:{multi:1},d:1400,w:300},{p:{lect:1},d:500}],sujet:'une même forme, trois limites',
  text:['Même forme, trois limites : +∞, −∞ et 2.','Le 2 se démontre plus loin.',{t:'La forme seule ne décide pas.',fort:true}]},
{cle:'fi-nom',beat:3,scene:'lim',sujet:'les formes indéterminées',
  text:['Quand la forme seule ne décide pas, on parle de [[forme-indeterminee|forme indéterminée]].','« +∞ − ∞ » en est une. Il y en a trois autres.',{t:'Laquelle est aussi une forme indéterminée ?',fort:true}],
  verifie:{...VF([
    ['0 × (+∞)',true,'Oui : « 0 × ∞ » est la deuxième. Les deux autres sont « ∞/∞ » et « 0/0 ».'],
    ['3/0⁺',false,`Un nombre non nul divisé par 0⁺ est déterminé : c’est un infini, avec un signe (de même avec 0⁻), comme pour (${x_} + 1)/(${x_} − 2) près de 2, à gauche ou à droite.`,`Près de 2, le quotient (${x_} + 1)/(${x_} − 2) était-il indéterminé ?`],
    ['(+∞) + (+∞)',false,'Deux infinis de même signe qui s’ajoutent donnent un infini de ce signe : seule une différence d’infinis peut s’annuler.','Ajouter deux nombres très grands : le résultat est-il encore très grand ?']]),
    apres:{tex:[[FORMES.map(f=>f[0]).join(',\\quad '),FORMES.map(f=>f[1]).join(', ')]],
      html:`Partout ailleurs, les règles décident ; dans ces quatre cas, on transforme l’écriture avant de conclure.<table class="lg-cas"><caption>Les cas déterminés</caption><tbody><tr><th scope="row">ℓ + (±∞)</th><td>±∞</td></tr><tr><th scope="row">(±∞) + (±∞), de même signe</th><td>±∞</td></tr><tr><th scope="row">ℓ × (±∞), ℓ ≠ 0, et (±∞) × (±∞)</th><td>un infini, signe par la règle des signes</td></tr><tr><th scope="row">ℓ / (±∞)</th><td>0</td></tr><tr><th scope="row">ℓ / 0⁺ ou ℓ / 0⁻, ℓ ≠ 0</th><td>un infini, signe par la règle des signes</td></tr></tbody></table>`}}},

/* ===== 4. à l'infini : le terme qui l'emporte ===== */
{cle:'dominant',beat:4,scene:'lim',set:Z('dom'),d:1,sujet:'le terme de plus haut degré',
  text:[`Quand ${x_} tend vers −∞, les termes en ${x_}³ et en ${x_}² tendent vers des infinis de signes contraires : c’est une « +∞ − ∞ ».`,{t:`Que vaut la limite de ${fx_} quand ${x_} tend vers −∞ ?`,fort:true}],
  tex:[LT('-\\infty','−∞','f(x)','f(x)')],
  pari:{...VF([
    ['+∞',true,`Oui : ${x_}³ tend vers −∞ et −2 est négatif, donc leur produit tend vers +∞.`],
    ['−∞',false,`Tu as lu la borne −∞ comme la limite, ou oublié le signe de −2. ${x_}³ tend vers −∞, mais on le multiplie par un nombre négatif.`,`${x_}³ → −∞ en −∞, et le coefficient −2 est négatif : quel est le signe du produit ?`],
    ['0',false,'Une « +∞ − ∞ » n’est pas 0 : la forme ne dit rien tant qu’on n’a pas transformé l’écriture.',`« +∞ − ∞ » n’est pas 0 : mets ${x_}³ en facteur.`]]),
    reveal:[{p:{dz:1},d:1000},{p:{cb:1},d:1400}],
    apres:{tex:[[`f(x)=x^3\\left(-2-\\dfrac{4}{x}+\\dfrac{1}{x^3}\\right)`,'f(x) = x³(−2 − 4/x + 1/x³)'],[`\\lim_{x\\to-\\infty}f(x)=+\\infty`,'lim_{x→−∞} f(x) = +∞']],
      html:`On met le terme de plus haut degré en facteur : 4/${x_} et 1/${x_}³ tendent vers 0, la parenthèse tend vers −2. ${x_}³ → −∞ (degré impair) et −2 &lt; 0 : le produit tend vers +∞, par la règle des signes. <b>À l’infini, un polynôme a la limite de son terme de plus haut degré.</b>`}}},
{cle:'quotient',beat:4,scene:'lim',set:Z('quot'),d:1,sujet:'un quotient de polynômes à l’infini',
  text:['En +∞, le haut et le bas tendent vers +∞ : c’est une « ∞/∞ ».',{t:`Que vaut la limite de ${fx_} quand ${x_} tend vers +∞ ?`,fort:true}],
  tex:[LT('+\\infty','+∞','f(x)','f(x)')],
  pari:{...VF([
    [fracTxt(T.QUOT.lim),true,`Oui : les termes de plus haut degré donnent ${T.QUOT.a}${x_}² / (${T.QUOT.c}${x_}²) = ${fracTxt(T.QUOT.lim)}.`],
    ['1',false,'Tu as lu « ∞/∞ » comme 1. Ce n’est pas une valeur : c’est une forme indéterminée, qu’il faut transformer.',`« ∞/∞ » n’est pas 1 : mets ${x_}² en facteur en haut et en bas.`],
    ['0',false,`Tu as pris le quotient des termes constants, 0/5. Quand ${x_} est grand, ce sont les termes de plus haut degré qui l’emportent.`,'0/5 est le quotient des termes constants : quand x est grand, lesquels l’emportent ?']]),
    reveal:[{p:{dz:1},d:1000},{p:{cb:1},d:1400},{p:{asy:1,asyL:1},d:700}],
    apres:{tex:[[`f(x)=\\dfrac{x^2\\left(12-\\dfrac{1}{x}\\right)}{x^2\\left(4+\\dfrac{5}{x^2}\\right)}=\\dfrac{12-\\dfrac{1}{x}}{4+\\dfrac{5}{x^2}}`,'f(x) = (12 − 1/x) / (4 + 5/x²)'],[`\\lim_{x\\to+\\infty}f(x)=\\dfrac{12}{4}=3`,'lim_{x→+∞} f(x) = 12/4 = 3']],
      html:`On met ${x_}² en facteur en haut et en bas, puis on simplifie (${x_} ≠ 0). <b>À l’infini, un quotient de polynômes a la limite du quotient de leurs termes de plus haut degré.</b>`}}},

/* ===== 5. en un point : le facteur qui s'annule ===== */
{cle:'berkeley',beat:5,scene:'quiz',tag:'1734',set:{qi:0,rv:0},sujet:'ce que devient 0/0',
  text:['Newton calcule le rapport des accroissements de <i>x</i>² et de <i>x</i>, avec un accroissement <i>o</i> qu’il laisse ensuite s’évanouir. Berkeley objecte : quand <i>o</i> devient nul, ce rapport s’écrit 0/0.',`Prends <i>x</i> = ${T.BK.x} et <i>o</i> = ${T.BK.o.map(o=>fr(o,String(o).split('.')[1].length)).join(' ; ')} (valeurs choisies pour la leçon, pas par Newton).`,{t:'Quand <i>o</i> s’approche de 0, ce rapport…',fort:true}],
  pari:{...BET([['s’approche d’un nombre','C’est ce que montrent les valeurs : '+fr(T.bkRapport(T.BK.o[0]),1)+', puis '+fr(T.bkRapport(T.BK.o[1]),2)+', puis '+fr(T.bkRapport(T.BK.o[2]),3)+'.',1],['s’approche de 0','0/0 n’est pas lu comme un nombre : pour <i>o</i> proche de 0 sans être nul, le haut et le bas sont petits tous les deux, et le rapport reste près de '+T.BK_LIM+'.'],['grandit sans fin','Ici, le haut et le bas sont petits tous les deux, mais le rapport ne grandit pas : il reste près de '+T.BK_LIM+'.']]),
    reveal:[{p:{rv:5},d:4400}],
    apres:{html:`La limite répond à Berkeley : on ne divise jamais par 0, on regarde où va le rapport quand <i>o</i> s’approche de 0. Ici, vers ${T.BK_LIM}.`}}},
{cle:'trou',beat:5,scene:'lim',set:Z('trou',{x1:T.TROU_G[0],x2:T.TROU_G[1]}),d:1,sujet:'une limite sans valeur',
  text:[`En ${T.TROU.a}, le numérateur vaut ${T.TROU.a**2} + ${T.TROU.a} − 6 = 0 et le dénominateur ${T.TROU.a} − ${T.TROU.a} = 0.`,`f(${T.TROU.a}) n’existe pas.`,{t:`Quand ${x_} s’approche de ${T.TROU.a}, ${fx_}…`,fort:true}],
  pari:{...BET([
    ['s’approche d’un nombre non nul',`C’est ce que montrent les valeurs : ${T.TROU_LECT[0]} à gauche, ${T.TROU_LECT[1]} à droite. L’étape suivante dit pourquoi.`,1],
    ['s’approche de zéro',`0/0 n’est pas un nombre : c’est la forme qu’on lit en remplaçant ${x_} par ${T.TROU.a}. Près de ${T.TROU.a}, le haut et le bas sont petits tous les deux, et leur quotient reste près de ${T.TROU.lim}.`],
    [`n’a pas de limite en ${T.TROU.a}`,`La limite regarde les ${x_} proches de ${T.TROU.a}, jamais ${T.TROU.a} lui-même : f(${fr(T.TROU_D[0],2)}) et f(${fr(T.TROU_D[1],2)}) existent, et elles se resserrent autour de ${T.TROU.lim}.`]]),
    reveal:[{p:{np:2},d:500},{p:{x1:T.TROU_D[0],x2:T.TROU_D[1]},d:1600},{p:{lect:1},d:500},{p:{trou:1},d:1100}],
    apres:{html:'<b>En 2, f n’a pas de valeur. Près de 2, elle a une limite.</b>'}}},
{cle:'factoriser',beat:5,scene:'lim',set:{lect:0,trou:0,np:0},sujet:'factoriser pour simplifier',
  text:['Pour simplifier le quotient, on factorise le numérateur.'],
  deriv:[{tex:`${T.TROU.a}^2+${T.TROU.a}-6=0`,alt:`${T.TROU.a}² + ${T.TROU.a} − 6 = 0`,r:`${T.TROU.a} est racine du numérateur.`}],
  pari:{label:`Donc ${x_}² + ${x_} − 6 =${NNB}?`,reveal:[{p:{cb:1},d:1400},{p:{eq:1},d:600},{p:{np:2,lect:0,trou:1},d:700}],opts:[
    {t:`(x − ${T.TRI.r})(x + ${-T.TRI.s})`,ok:true,fb:`Oui : la somme des racines vaut −${T.TRI.b} et leur produit ${fr(T.TRI.c,0)}. Avec la racine ${T.TRI.r}, l’autre est ${fr(T.TRI.s,0)}.`},
    {t:`(x − ${T.TRI.r})(x − ${T.TRI.sProduitSansSigne})`,indice:`Développe (x − ${T.TRI.r})(x − ${T.TRI.sProduitSansSigne}) : retrouves-tu le terme constant ${fr(T.TRI.c,0)} ?`,fb:`Le produit des racines vaut ${fr(T.TRI.c,0)}, pas ${Math.abs(T.TRI.c)} : le signe compte. Avec la racine ${T.TRI.r}, l’autre est ${fr(T.TRI.s,0)}.`},
    {t:`(x − ${T.TRI.r})(x + ${-T.TRI.sSommeSansSigne})`,indice:`Développe (x − ${T.TRI.r})(x + ${-T.TRI.sSommeSansSigne}) : retrouves-tu le terme constant ${fr(T.TRI.c,0)} ?`,fb:`La somme des racines vaut −${T.TRI.b}, pas ${T.TRI.b} : le signe compte. Avec la racine ${T.TRI.r}, l’autre est ${fr(T.TRI.s,0)}.`}],
    apres:{tex:[[`x\\neq2:\\quad f(x)=\\dfrac{(x-2)(x+3)}{x-2}=x+3`,'x ≠ 2 : f(x) = (x − 2)(x + 3)/(x − 2) = x + 3'],[`\\lim_{x\\to2}f(x)=${T.TROU.lim}`,`lim_{x→2} f(x) = ${T.TROU.lim}`]],
      html:`« ${x_} ≠ 2 » : on ne divise jamais par 0, c’est la réponse à Berkeley. <b>Quand le haut et le bas sont des polynômes, une forme « 0/0 » en <i>a</i> cache un facteur (<i>x</i> − <i>a</i>).</b>`}}},
{cle:'rappel',beat:5,scene:'lim',set:Z('rap'),d:1,sujet:'la limite d’un quotient à l’infini',
  text:['Mi-parcours : c’est le bon moment pour une pause, puis un rappel.',{t:`Un rappel des parties précédentes : que vaut la limite de ce quotient quand ${x_} tend vers +∞ ?`,fort:true}],
  tex:[[`\\lim_{x\\to+\\infty}\\dfrac{${T.RAPPEL.a}x+${T.RAPPEL.b}}{${T.RAPPEL.c}x^2${T.RAPPEL.d}}`,`lim_{x→+∞} (${T.RAPPEL.a}x + ${T.RAPPEL.b}) / (${T.RAPPEL.c}x² − ${-T.RAPPEL.d})`]],
  verifie:{...VF([
    ['0',true,`Oui : le bas a le plus haut degré. Les termes de plus haut degré donnent ${T.RAPPEL.a}${x_} / (${T.RAPPEL.c}${x_}²) = ${ent(T.RAPPEL.deg)}/${x_}, qui tend vers 0.`],
    [ent(T.RAPPEL.deg),false,`Tu as divisé les coefficients ${T.RAPPEL.a} et ${T.RAPPEL.c} sans regarder les degrés : le haut est de degré 1, le bas de degré 2.`,`Les termes de plus haut degré sont ${T.RAPPEL.a}${x_} en haut et ${T.RAPPEL.c}${x_}² en bas : lequel grandit le plus vite ?`],
    [fracTxt(T.RAPPEL.cst),false,`Tu as pris le quotient des termes constants. À l’infini, ils ne comptent pas : ce sont les termes de plus haut degré qui l’emportent.`,`Quand ${x_} est très grand, les constantes ${T.RAPPEL.b} et ${fr(T.RAPPEL.d,0)} comptent-elles encore ?`]]),
    reveal:[{p:{cb:1},d:1400}],
    apres:{tex:[[`\\dfrac{${T.RAPPEL.a}x+${T.RAPPEL.b}}{${T.RAPPEL.c}x^2-${-T.RAPPEL.d}}=\\dfrac{x\\left(${T.RAPPEL.a}+\\dfrac{${T.RAPPEL.b}}{x}\\right)}{x^2\\left(${T.RAPPEL.c}-\\dfrac{${-T.RAPPEL.d}}{x^2}\\right)}`,`(${T.RAPPEL.a}x + ${T.RAPPEL.b}) / (${T.RAPPEL.c}x² − ${-T.RAPPEL.d}) = x(${T.RAPPEL.a} + ${T.RAPPEL.b}/x) / (x²(${T.RAPPEL.c} − ${-T.RAPPEL.d}/x²))`],[`=\\dfrac1x\\times\\dfrac{${T.RAPPEL.a}+\\dfrac{${T.RAPPEL.b}}{x}}{${T.RAPPEL.c}-\\dfrac{${-T.RAPPEL.d}}{x^2}}`,`= (1/x) × (${T.RAPPEL.a} + ${T.RAPPEL.b}/x) / (${T.RAPPEL.c} − ${-T.RAPPEL.d}/x²)`],[`\\lim_{x\\to+\\infty}\\dfrac1x=0`,'lim_{x→+∞} 1/x = 0'],[`\\lim_{x\\to+\\infty}\\dfrac{${T.RAPPEL.a}+\\dfrac{${T.RAPPEL.b}}{x}}{${T.RAPPEL.c}-\\dfrac{${-T.RAPPEL.d}}{x^2}}=\\dfrac{${T.RAPPEL.a}}{${T.RAPPEL.c}}=${ent(T.RAPPEL.deg)}`,`lim_{x→+∞} (${T.RAPPEL.a} + ${T.RAPPEL.b}/x) / (${T.RAPPEL.c} − ${-T.RAPPEL.d}/x²) = ${T.RAPPEL.a}/${T.RAPPEL.c} = ${ent(T.RAPPEL.deg)}`]],html:`Le produit d’un facteur qui tend vers 0 et d’un facteur qui tend vers ${ent(T.RAPPEL.deg)} tend vers 0 : le bas a le plus haut degré, il l’emporte.`}}},
{cle:'zero-zero',beat:5,scene:'lim',set:Z('zz'),d:1,sujet:'un autre quotient 0/0',
  text:[`En ${T.ZZ.a}, le haut vaut ${T.ZZ.a**2} − ${5*T.ZZ.a} + 6 = 0 et le bas ${T.ZZ.a**2} − 4 = 0.`,{t:`Que vaut la limite de g(${x_}) quand ${x_} tend vers ${T.ZZ.a} ?`,fort:true}],
  tex:[LT(String(T.ZZ.a),String(T.ZZ.a),'g(x)','g(x)')],
  pari:{...VF([
    [fracTxt(T.ZZ.lim),true,`Oui : après simplification par ${x_} − ${T.ZZ.a}, g(${x_}) = (${x_} − 3)/(${x_} + 2), qui s’approche de ${fracTxt(T.ZZ.lim)}.`],
    [fracTxt(T.ZZ.constants),false,`Tu as pris le quotient des termes constants, 6/(−4). Il ne dit rien en ${T.ZZ.a} : ce qui compte, c’est le facteur qui s’annule.`,`6/(−4) est le quotient des termes constants : il ne dit rien en ${T.ZZ.a}. ${T.ZZ.a} annule le haut et le bas : mets ${x_} − ${T.ZZ.a} en facteur des deux.`],
    [fracTxt(T.ZZ.tete),false,`Tu as pris le quotient des termes de plus haut degré, qui sert quand ${x_} tend vers ±∞. Ici ${x_} s’approche de ${T.ZZ.a}.`,`Le terme dominant sert quand ${x_} tend vers ±∞. Ici ${x_} s’approche de ${T.ZZ.a} : cherche le facteur qui s’annule.`]]),
    reveal:[{p:{dz:1},d:1000},{p:{cb:1},d:1400},{p:{trou:1},d:800}],
    apres:{tex:[[`x\\neq2,\\ x\\neq-2:\\quad g(x)=\\dfrac{(x-2)(x-3)}{(x-2)(x+2)}`,`x ≠ 2 et x ≠ −2 : g(x) = (x − 2)(x − 3) / ((x − 2)(x + 2))`],[`=\\dfrac{x-3}{x+2}\\to${fracTex(T.ZZ.lim)}`,`= (x − 3)/(x + 2) → ${fracTxt(T.ZZ.lim)}`]]}}},
{cle:'conjugue',beat:5,scene:'lim',set:Z('conj'),d:1,sujet:'la quantité conjuguée',
  text:[`En ${T.CONJ.a}, √${T.CONJ.a} − 2 = 0 et ${T.CONJ.a} − ${T.CONJ.a} = 0 : c’est une forme « 0/0 ».`,`√${x_} + 2 est la [[conjugue|quantité conjuguée]] de √${x_} − 2 : leur produit vaut ${x_} − 4, car (<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>) = <i>a</i>² − <i>b</i>².`,{t:`Que vaut la limite de k(${x_}) quand ${x_} tend vers ${T.CONJ.a} ?`,fort:true}],
  tex:[LT(String(T.CONJ.a),String(T.CONJ.a),'k(x)','k(x)')],
  pari:{...VF([
    [fracTxt(T.CONJ.lim),true,`Oui : après simplification, k(${x_}) = 1/(√${x_} + 2), qui s’approche de 1/(2 + 2) = ${fracTxt(T.CONJ.lim)}.`],
    ['1',false,`Tu as multiplié le haut seulement : (${x_} − 4)/(${x_} − 4) = 1 change le nombre. Il faut multiplier le haut et le bas.`,`(${x_} − 4)/(${x_} − 4) = 1 : tu as multiplié le haut seulement. Multiplie aussi le bas par √${x_} + 2.`],
    [fracTxt(T.CONJ.perdu),false,`Tu as perdu le +2 du conjugué : le dénominateur est √${x_} + 2, pas √${x_}.`,`Le dénominateur est √${x_} + 2, pas √${x_} : que vaut √${T.CONJ.a} + 2 ?`]]),
    reveal:[{p:{dz:1},d:1000},{p:{cb:1},d:1400},{p:{trou:1},d:800}],
    apres:{tex:[[`x\\ge0,\\ x\\neq4:\\quad k(x)=\\dfrac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{(x-4)(\\sqrt{x}+2)}`,'x ≥ 0 et x ≠ 4 : k(x) = (√x − 2)(√x + 2) / ((x − 4)(√x + 2))'],[`=\\dfrac{x-4}{(x-4)(\\sqrt{x}+2)}`,'= (x − 4) / ((x − 4)(√x + 2))'],[`=\\dfrac{1}{\\sqrt{x}+2}\\to${fracTex(T.CONJ.lim)}`,`= 1/(√x + 2) → ${fracTxt(T.CONJ.lim)}`]],
      html:`On multiplie en haut et en bas : sinon le nombre change.<details class="detail"><summary>Pour aller plus loin</summary><p>Le 2 de l’étape « Même forme, trois limites », démontré : pour ${x_} &gt; 0, √(${x_}² + 4${x_}) − ${x_} = 4/(√(1 + 4/${x_}) + 1), qui tend vers 2.</p></details>`}}},

/* ===== 6. encadrer, composer ===== */
{cle:'gendarmes',beat:6,scene:'lim',set:Z('enc'),d:1,sujet:'le théorème d’encadrement',
  text:[`On ne connaît pas f. On sait seulement que, pour tout ${x_} ≥ 1 :`,{t:`Que peut-on dire de ${fx_} quand ${x_} tend vers +∞ ?`,fort:true}],
  tex:[['\\dfrac{12x-1}{4x}\\le f(x)','(12x − 1)/(4x) ≤ f(x)'],['f(x)\\le\\dfrac{15x^2+2}{5x^2}','f(x) ≤ (15x² + 2)/(5x²)']],
  pari:{...VF([
    ['f a une limite, donnée par celle des deux bornes',true,`Oui : (12${x_} − 1)/(4${x_}) = 3 − 1/(4${x_}) et (15${x_}² + 2)/(5${x_}²) = 3 + 2/(5${x_}²) tendent toutes deux vers ${ent(T.ENC.lim)}, et f est coincée entre elles.`],
    ['f reste entre les deux bornes, sans limite',false,'Tu as lu l’encadrement comme une simple borne. Quand les deux bornes ont la même limite, elles coincent f : elle a cette limite.',`Les deux bornes se rapprochent-elles l’une de l’autre quand ${x_} grandit ?`],
    ['on ne sait rien de f sans connaître sa formule',false,'Tu as cru qu’il faut la formule de f. L’encadrement suffit : on n’a besoin que des deux bornes.','Les deux bornes ont-elles une limite ? Que devient alors ce qui est entre elles ?']]),
    reveal:[{p:{dz:1},d:1000},{p:{bd:1},d:1400},{p:{cb:1},d:1400,w:200}],
    apres:{tex:[['g(x)\\le f(x)\\le h(x),\\ \\lim g=\\lim h=\\ell','g(x) ≤ f(x) ≤ h(x), lim g = lim h = ℓ'],['\\Longrightarrow\\ \\lim f=\\ell','donc lim f = ℓ']],
      html:`C’est le théorème d’[[encadrement|encadrement]]. Une variante : si f(${x_}) ≥ g(${x_}) et si lim g = +∞, alors lim f = +∞.<br>Une question de ce type est tombée au bac : tu la rédigeras à la fin de la leçon.`}}},
{cle:'composee',beat:6,scene:'lim',set:Z('comp'),d:1,sujet:'la limite d’une composée',
  text:['Pose <i>t</i> = (9<i>x</i> + 1)/(<i>x</i> + 2) : cherche où va <i>t</i>, puis où va √<i>t</i>.',{t:`Que vaut la limite de ${fx_} quand ${x_} tend vers +∞ ?`,fort:true}],
  tex:[LT('+\\infty','+∞','f(x)','f(x)')],
  pari:{...VF([
    [ent(T.COMP.lim),true,`Oui : <i>t</i> tend vers ${ent(T.COMP.t)} (termes de plus haut degré), donc √<i>t</i> tend vers √${ent(T.COMP.t)} = ${ent(T.COMP.lim)}.`],
    [ent(T.COMP.t),false,`Tu as oublié la racine : <i>t</i> tend vers ${ent(T.COMP.t)}, mais ${fx_} = √<i>t</i>.`,`<i>t</i> tend vers ${ent(T.COMP.t)} : et ${fx_}, est-ce <i>t</i> ou une fonction de <i>t</i> ?`],
    ['+∞',false,`Tu as regardé 9${x_} + 1 seul. Le dénominateur ${x_} + 2 tend aussi vers +∞ : c’est une forme « ∞/∞ ».`,`Le haut et le bas tendent tous deux vers +∞ : le quotient de leurs termes de plus haut degré donne <i>t</i>.`]]),
    reveal:[{p:{dz:1},d:1000},{p:{cb:1},d:1400},{p:{asy:1,asyL:1},d:700}],
    apres:{tex:[[`t=\\dfrac{9x+1}{x+2}\\to9,\\quad \\sqrt{t}\\to\\sqrt{9}=3`,'t → 9, donc √t → √9 = 3']],html:'C’est la limite d’une composée : on cherche la limite de l’intérieur, puis celle de l’extérieur.'}}},

/* ===== 7. continuité en un point ===== */
{cle:'continu-pari',beat:7,scene:'lim',set:Z('p3',{pt:1}),d:1,sujet:'la limite et la valeur en un point',
  text:['Cette fois, p a une valeur en 3 : p(3) = 1.',{t:`Que vaut la limite de p(${x_}) quand ${x_} tend vers 3 ?`,fort:true}],
  tex:[LT('3','3','p(x)','p(x)')],
  pari:{...VF([
    [`elle vaut ${ent(T.P3.lim)}`,true,`Oui : ${x_}² − 2${x_} − 3 = (${x_} − 3)(${x_} + 1), donc p(${x_}) = ${x_} + 1 pour ${x_} ≠ 3, qui s’approche de ${ent(T.P3.lim)}.`],
    [`elle vaut ${ent(T.P3.val)}`,false,`${ent(T.P3.val)} est la valeur en 3. La limite regarde les ${x_} proches de 3, jamais 3 lui-même.`,`Pour ${x_} proche de 3 mais ${x_} ≠ 3, quelle formule donne p(${x_}) ?`],
    ['elle n’existe pas',false,'Changer de formule en 3 n’empêche pas la limite d’exister : seuls comptent les x proches de 3.',`Pour ${x_} ≠ 3, factorise ${x_}² − 2${x_} − 3 : 3 en est une racine.`]]),
    reveal:[{p:{cb:1},d:1300},{p:{trou:1},d:900}],
    apres:{html:'La limite et la valeur diffèrent : la courbe saute du trou au point isolé.'}}},
{cle:'continu-def',beat:7,scene:'lim',seq:[{p:{ll:1},d:800,w:300}],sujet:'la définition de la continuité',
  text:['Une fonction f est [[continuite|continue en <i>a</i>]] quand elle est définie en <i>a</i> et que sa limite en <i>a</i> vaut f(<i>a</i>).',`p ne l’est pas en 3. Avec p(3) = ${ent(T.P3.lim)}, elle le serait.`,{t:'Continue en a : la limite en a existe et vaut f(a).',fort:true}],
  tex:[['\\lim_{x\\to a}f(x)=f(a)','lim_{x→a} f(x) = f(a)']]},
{cle:'recoller',beat:7,scene:'lim',set:Z('s1',{cb:1}),d:1,sujet:'recoller deux formules en un point',
  text:[`On cherche <i>a</i> pour que s soit continue au point 1.`,{t:`s est continue au point 1 pour…`,fort:true}],
  pari:{...VF([
    [`a = ${ent(T.S1_A)}`,true,`Oui : s(1) = 1 + <i>a</i> et la limite à gauche vaut ${ent(T.S1.lim)} : il faut 1 + <i>a</i> = ${ent(T.S1.lim)}, donc <i>a</i> = ${ent(T.S1_A)}.`],
    [`a = ${ent(T.S1.lim)}`,false,`Tu as égalé <i>a</i> à la limite à gauche. Mais s(1) = 1 + <i>a</i>, et c’est 1 + <i>a</i> qui doit valoir ${ent(T.S1.lim)}.`,`s(1) se calcule avec ${x_}² + <i>a</i> : que vaut 1² + <i>a</i> ?`],
    [`a = ${ent(T.S1.lim+1)}`,false,`Tu as ajouté 1 au lieu de le retrancher : 1 + <i>a</i> = ${ent(T.S1.lim)} donne <i>a</i> = ${ent(T.S1.lim)} − 1 = ${ent(T.S1_A)}.`,`1 + <i>a</i> = ${ent(T.S1.lim)} : retranche 1 des deux côtés.`]]),
    reveal:[{p:{rp:1},d:700},{p:{a:T.S1_A},d:2400}],
    apres:{tex:[[`s(1)=1+a`,'s(1) = 1 + a'],[`\\lim_{x\\to1^{-}}s(x)=${T.S1.lim},\\quad \\lim_{x\\to1^{+}}s(x)=1+a`,`lim_{x→1⁻} s(x) = ${T.S1.lim}, lim_{x→1⁺} s(x) = 1 + a`],[`1+a=${T.S1.lim}\\iff a=${T.S1_A}`,`1 + a = ${T.S1.lim} équivaut à a = ${T.S1_A}`]],
      html:'Les polynômes, les quotients de polynômes et la racine carrée sont continus là où ils sont définis (admis) : c’est pourquoi on obtient la limite à gauche en remplaçant <i>x</i> par 1.'}}},
{cle:'droite',beat:7,scene:'lim',set:Z('q0'),d:1,sujet:'prolonger pour être continue à droite',
  text:[`q n’est définie que pour ${x_} > 0. On cherche q(0) pour que ${M('\\lim_{x\\to0^{+}}q(x)=q(0)','lim_{x→0⁺} q(x) = q(0)')} : q est alors continue à droite au point 0.`,{t:'Quelle valeur donner à q(0) ?',fort:true}],
  pari:{...VF([
    [fracTxt(T.Q0.lim),true,`Oui : pour ${x_} > 0, q(${x_}) = (${x_} + 3)/2, qui s’approche de ${fracTxt(T.Q0.lim)}.`],
    [ent(T.Q0.fautes[0]),false,'Tu as lu « 0/0 » comme 0. Ce n’est pas une valeur : après simplification par x, q(x) = (x + 3)/2.',`Simplifie par ${x_} pour ${x_} > 0 : que devient q(${x_}) ?`],
    [ent(T.Q0.fautes[1]),false,'Tu as perdu le dénominateur 2 en simplifiant : (x² + 3x)/(2x) = x(x + 3)/(2x) = (x + 3)/2.','Après simplification par x, il reste (x + 3) divisé par quoi ?']]),
    reveal:[{p:{cb:1},d:1300},{p:{pt:1},d:700}],
    apres:{tex:[[`x>0:\\quad q(x)=\\dfrac{x(x+3)}{2x}=\\dfrac{x+3}{2}\\to${fracTex(T.Q0.lim)}`,`x > 0 : q(x) = x(x + 3)/(2x) = (x + 3)/2 → ${fracTxt(T.Q0.lim)}`]],
      html:`Au bac, la valeur est donnée et l’on montre la continuité. Bac 2021 (sciences expérimentales, session normale), problème, question 1 (0,5 point) : ${M('f(0)=0','f(0) = 0')} et ${M('f(x)=2x\\ln x-2x','f(x) = 2x ln x − 2x')} si ${x_} > 0 ; « Montrer que f est continue à droite au point 0. »`}}},

/* ===== 8. retour à l'énigme ===== */
{cle:'retour-cuve',beat:8,scene:'lim',set:Z('cuve',{dz:1000,yz:T.YZ_RETOUR,cb:1,asy:1}),d:1,sujet:'prouver qu’une limite n’est pas atteinte',
  text:()=>[`Trois questions restaient : pourquoi ${CU.conc} ? pourquoi jamais ${CU.conc} ? comment le savoir sans calculer C(${ent(T.T_FIN)}) ?`,(r=>r===0?'Tu avais parié qu’elle grandit sans fin : elle ne dépasse pourtant pas 30.':r===1?'Tu avais parié qu’elle approche une valeur sans l’atteindre : voici la preuve.':r===2?'Tu avais parié qu’elle atteint une valeur puis s’y arrête : elle s’en approche sans l’atteindre.':'Voici la preuve.')(ctx.rep('cuve-pari'))],
  deriv:[
    {tex:`C(t)=\\dfrac{${T.SEL}\\,t}{${T.RETOUR.a}\\,t+${T.RETOUR.b}}`,alt:`C(t) = ${T.SEL}t / (${T.RETOUR.a}t + ${T.RETOUR.b})`,r:'L’énigme, termes rangés par degré : une forme ∞/∞.'},
    {tex:`\\lim_{t\\to+\\infty}C(t)=\\dfrac{${T.SEL}}{${T.RETOUR.a}}=${CU.conc}`,alt:`lim_{t→+∞} C(t) = ${T.SEL}/${T.RETOUR.a} = ${CU.conc}`,r:'Le quotient des termes de plus haut degré.'},
    {tex:`${CU.conc}-C(t)=\\dfrac{${CU.conc}(${T.RETOUR.a}t+${T.RETOUR.b})-${T.SEL}t}{${T.RETOUR.a}t+${T.RETOUR.b}}`,alt:`${CU.conc} − C(t) = (${CU.conc}(${T.RETOUR.a}t + ${T.RETOUR.b}) − ${T.SEL}t) / (${T.RETOUR.a}t + ${T.RETOUR.b})`,r:`Pour savoir de quel côté de ${CU.conc} est C(t), on étudie le signe de l’écart ${CU.conc} − C(t).`}],
  pari:{label:`La ligne suivante${NNB}?`,reveal:[{p:{ecart:1},d:900}],opts:[
    {t:`${CU.conc} − C(t) = ${ent(T.RETOUR.haut)}/(${T.RETOUR.a}t + ${T.RETOUR.b})`,ok:true,fb:`Oui : ${CU.conc} × ${T.RETOUR.b} = ${ent(T.RETOUR.haut)}, et ${T.SEL}t − ${T.SEL}t = 0. Ce nombre est positif pour tout <i>t</i> ≥ 0 : C(t) reste sous ${CU.conc}.`},
    {t:`${CU.conc} − C(t) = ${ent(T.RETOUR.haut)}/(${T.RETOUR.a}t − ${T.RETOUR.b})`,indice:`À t = 0, C(0) = 0 : que vaut ${CU.conc} − C(0) ? Et ce quotient en t = 0 ?`,fb:`Le dénominateur reste celui de C(t), ${T.RETOUR.a}t + ${T.RETOUR.b} : on a mis le même dénominateur, on ne le change pas. Seul le numérateur se développe.`},
    {t:`${CU.conc} − C(t) = ${T.RETOUR_LEURRE}/(${T.RETOUR.a}t + ${T.RETOUR.b})`,indice:`Développe ${CU.conc}(${T.RETOUR.a}t + ${T.RETOUR.b}) terme à terme.`,fb:`Tu as multiplié ${T.RETOUR.a}t par ${CU.conc}, mais pas ${T.RETOUR.b}.`}],
    apres:{tex:[[`${CU.conc}-C(t)=\\dfrac{${TN(T.RETOUR.haut,0)}}{${T.RETOUR.a}t+${T.RETOUR.b}}>0\\quad(t\\ge0)`,`${CU.conc} − C(t) = ${ent(T.RETOUR.haut)}/(${T.RETOUR.a}t + ${T.RETOUR.b}) > 0 pour t ≥ 0`]],
      html:`L’écart tend vers 0 : C(t) s’approche de ${CU.conc} sans jamais l’atteindre. Et ${CU.conc} vient de ${T.SEL}t/${T.RETOUR.a}t : à la longue, la cuve ne contient presque que l’eau versée, à ${CU.conc} g/L. <b>Une limite se démontre : sans tableau, sans calculatrice.</b>`}}},

/* ===== 9. au bac ===== */
{cle:'bac',beat:9,scene:'lim',set:Z('bac21c',{vers:1}),d:1,sujet:'le premier geste devant une limite',
  text:['Sciences expérimentales, session normale 2021, exercice 1 (2 points).',{t:'Quel est le premier geste ?',fort:true}],
  html:()=>ENONCE([`1. a) (0,5) Résoudre dans ℝ l’équation : ${M('e^{2x}-4e^x+3=0','e^{2x} − 4e^x + 3 = 0')}`,BAC_C()])+ADMIS(`Tu verras la fonction exponentielle plus tard. Ici, il suffit de : e⁰ = 1 ; e<sup><i>x</i></sup> tend vers 1 quand ${x_} tend vers 0 ; e<sup><i>x</i></sup> ≠ 1 si ${x_} ≠ 0 ; e<sup>2<i>x</i></sup> = (e<sup><i>x</i></sup>)². La question 1 a) se traite en posant <i>t</i> = e<sup><i>x</i></sup>.`),
  pari:{...VF([
    ['remplacer x par 0 pour lire la forme',true,'Oui : le premier geste est de remplacer <i>x</i> par 0, pour savoir à quelle forme on a affaire.'],
    ['conclure que la limite vaut 0',false,'Tu as lu 0/0 comme 0. Le numérateur tend vers 0, mais le dénominateur aussi : la forme ne donne pas la valeur.',`Que valent le numérateur et le dénominateur quand on remplace ${x_} par 0 ?`],
    ['mettre e<sup>2<i>x</i></sup> en facteur en haut et en bas',false,'Tu as appliqué la méthode de l’infini. Ici x tend vers 0, pas vers l’infini : c’est un facteur qui s’annule qu’on cherche.','x tend vers 0, pas vers l’infini : quel facteur s’annule ?']]),
    apres:{html:`En 0 : e⁰ = 1, donc 1 − 4 + 3 = 0 et 1 − 1 = 0. C’est une forme « 0/0 ».`}}},
{cle:'bac-calc',beat:9,scene:'lim',sujet:'réutiliser la factorisation de la question 1 a)',
  html:()=>ENONCE([`1. ${BAC_C()}`]),
  text:['La question 1 a) a donné les racines de <i>t</i>² − 4<i>t</i> + 3, avec <i>t</i> = e<sup><i>x</i></sup>.'],
  deriv:[{tex:'e^0=1:\\ 1-4+3=0\\ \\text{et}\\ 1-1=0',alt:'en 0 : 1 − 4 + 3 = 0 et 1 − 1 = 0',r:'e⁰ = 1 : forme 0/0.'}],
  pari:{label:`La ligne suivante${NNB}?`,reveal:[{p:{cb:1,vers:0},d:1400},{p:{trou:1},d:800}],opts:[
    {t:M(`e^{2x}-4e^x+3=${T.facTex(T.BAC_T.r1).replace(/x/g,'e^x')}${T.facTex(T.BAC_T.r2).replace(/x/g,'e^x')}`,`e^{2x} − 4e^x + 3 = ${T.bacFac(-T.BAC_T.r1,-T.BAC_T.r2)}`),ok:true,fb:`Oui : les racines de <i>t</i>² − 4<i>t</i> + 3 sont ${T.BAC_T.r1} et ${T.BAC_T.r2}, donc <i>t</i>² − 4<i>t</i> + 3 = (<i>t</i> − ${T.BAC_T.r1})(<i>t</i> − ${T.BAC_T.r2}).`},
    {t:M(`e^{2x}-4e^x+3=(e^x+${T.BAC_T.r1})(e^x-${T.BAC_T.r2})`,`e^{2x} − 4e^x + 3 = ${T.bacFac(T.BAC_T.r1,-T.BAC_T.r2)}`),indice:`Pose <i>t</i> = e<sup><i>x</i></sup>, comme en 1 a) : quelles sont les racines de <i>t</i>² − 4<i>t</i> + 3 ?`,fb:`Tu as changé le signe d’une racine : (e<sup><i>x</i></sup> + ${T.BAC_T.r1}) s’annule pour e<sup><i>x</i></sup> = −${T.BAC_T.r1}, qui n’est pas une racine.`},
    {t:M(`e^{2x}-4e^x+3=(e^x-${T.BAC_T.r1})(e^x+${T.BAC_T.r2})`,`e^{2x} − 4e^x + 3 = ${T.bacFac(-T.BAC_T.r1,T.BAC_T.r2)}`),indice:`Pose <i>t</i> = e<sup><i>x</i></sup>, comme en 1 a) : quelles sont les racines de <i>t</i>² − 4<i>t</i> + 3 ?`,fb:`Tu as changé le signe d’une racine : (e<sup><i>x</i></sup> + ${T.BAC_T.r2}) s’annule pour e<sup><i>x</i></sup> = −${T.BAC_T.r2}, qui n’est pas une racine.`}],
    apres:{tex:[['e^{2x}-1=(e^x-1)(e^x+1)','e^{2x} − 1 = (e^x − 1)(e^x + 1)'],[`x\\ne0:\\ \\dfrac{e^{2x}-4e^x+3}{e^{2x}-1}=\\dfrac{e^x-3}{e^x+1}`,'x ≠ 0 : (e^{2x} − 4e^x + 3)/(e^{2x} − 1) = (e^x − 3)/(e^x + 1)'],[`\\lim_{x\\to0}\\dfrac{e^x-3}{e^x+1}=\\dfrac{1-3}{1+1}=${T.BAC_LIM}`,`lim_{x→0} (e^x − 3)/(e^x + 1) = (1 − 3)/(1 + 1) = ${T.BAC_LIM}`]],
      html:`Première ligne : a² − b². Deuxième ligne : e<sup><i>x</i></sup> − 1 ≠ 0 pour ${x_} ≠ 0, on simplifie. Troisième ligne : <i>t</i> = e<sup><i>x</i></sup> tend vers 1, c’est une limite de composée. Barème de la question 1 c) : 0,5 point (barème imprimé du sujet).`}}},
{cle:'bac-2',beat:9,scene:'lim',set:Z('bac21h'),d:1,sujet:'la valeur de h au point de jonction',
  text:['Même sujet, problème (9 points). On étudie la continuité de h au point 0.',{t:'Quelle est la première ligne de la copie ?',fort:true}],
  html:()=>ENONCE(BAC_H())+ADMIS('ln <i>x</i> tend vers −∞ quand <i>x</i> tend vers 0⁺ (leçon logarithme). La question 1 est supposée traitée.'),
  pari:{...VF([
    [M('h(0)=0^3+3\\times0=0','h(0) = 0³ + 3 × 0 = 0'),true,'Oui : 0 ≤ 0, donc h(0) se calcule avec la première formule.'],
    [M('h(0)=2\\times0\\times\\ln0-0','h(0) = 2 × 0 × ln 0 − 0'),false,'Tu as pris la formule de x > 0. En 0, c’est la première qui s’applique, car x ≤ 0 inclut 0.',`En 0, quelle condition est vraie : ${x_} ≤ 0 ou ${x_} > 0 ?`],
    ['h(0) n’est pas défini',false,'La fonction est définie sur ℝ : en 0, la première formule s’applique, car x ≤ 0 inclut 0.','Le sujet dit « définie sur ℝ » : 0 est-il dans le domaine ?']]),
    apres:{tex:[[`\\lim_{x\\to0^{-}}h(x)=0^3+3\\times0=0`,'lim_{x→0⁻} h(x) = 0³ + 3 × 0 = 0']],html:'À gauche, h est un polynôme : sa limite en 0 s’obtient en remplaçant <i>x</i> par 0.'}}},
{cle:'bac-2-droite',beat:9,scene:'lim',sujet:'réutiliser une question précédente',
  text:['Il reste la limite à droite.'],
  deriv:[{tex:'h(0)=0^3+3\\times0=0',alt:'h(0) = 0³ + 3 × 0 = 0',r:'Première formule, car 0 ≤ 0.'},{tex:'\\lim_{x\\to0^{-}}h(x)=0',alt:'lim_{x→0⁻} h(x) = 0',r:'À gauche, h est un polynôme.'}],
  html:()=>ENONCE(BAC_H()),
  pari:{label:`La ligne de la limite à droite${NNB}?`,opts:[
    {t:'lim h = lim f = 0 quand x → 0⁺, car h = f pour x > 0',ok:true,fb:'Oui : pour <i>x</i> &gt; 0, h(<i>x</i>) = f(<i>x</i>), et la question 1 donne la limite à droite de f en 0.'},
    {t:'lim h = 0 × (−∞) quand x → 0⁺ : elle n’existe pas',indice:'« 0 × (−∞) » est une forme indéterminée : elle ne dit pas que la limite manque. Pour x > 0, que vaut h(x) ?',fb:'« 0 × (−∞) » est une forme indéterminée, pas une absence de limite. Pour <i>x</i> &gt; 0, h(<i>x</i>) = f(<i>x</i>) et la question 1 donne déjà la limite.'},
    {t:'lim h = lim f = −∞ quand x → 0⁺, car ln x → −∞',indice:'ln x tend vers −∞, mais 2x tend vers 0 : que vaut h(x) pour x > 0 ?',fb:'Tu as gardé ln <i>x</i> → −∞ sans le facteur <i>x</i>, qui tend vers 0. La question 1 a déjà donné cette limite.'}],
    apres:{html:'Pour <i>x</i> &gt; 0, h(<i>x</i>) = f(<i>x</i>) : la question 1 donne la limite.'}}},
{cle:'bac-2-fin',beat:9,scene:'lim',sujet:'conclure sur la continuité',
  text:['Les trois lignes sont écrites. Il reste à conclure.'],
  deriv:[{tex:'h(0)=0',alt:'h(0) = 0',r:'Première formule.'},{tex:'\\lim_{x\\to0^{-}}h(x)=0',alt:'lim_{x→0⁻} h(x) = 0',r:'À gauche, un polynôme.'},{tex:'\\lim_{x\\to0^{+}}h(x)=\\lim_{x\\to0^{+}}f(x)=f(0)=0',alt:'lim_{x→0⁺} h(x) = lim f = f(0) = 0',r:'La question 1.'}],
  html:()=>ENONCE([`8. a) (0,5) Etudier la continuité de h au point 0`]),
  pari:{label:`La conclusion${NNB}?`,reveal:[{p:{cb:1},d:1400},{p:{pt:1},d:700}],opts:[
    {t:'h(0) = lim h à gauche = lim h à droite : h est continue au point 0',ok:true,fb:'Oui : la valeur en 0 et les deux limites sont égales. Barème de la question 8 a) : 0,5 point (barème imprimé du sujet).'},
    {t:'h change de formule en 0 : h n’est pas continue au point 0',indice:'Changer de formule n’empêche pas la continuité : compare la valeur en 0 et les deux limites.',fb:'Tu as vu le changement de formule comme une rupture. Ce qui compte, c’est l’égalité de la valeur et des deux limites : ici, 0 des trois côtés.'},
    {t:'h est continue seulement à gauche : x³ + 3x s’arrête en 0',indice:'La limite à droite existe aussi : compare-la à h(0).',fb:'Tu as oublié la limite à droite. Elle vaut 0, comme h(0) : h est continue des deux côtés, donc au point 0.'}]}},

{cle:'bac-redige',beat:9,scene:'lim',set:Z('bac20'),d:1,
  text:['Une question neuve, à rédiger seul : Sciences expérimentales, 2020, session normale, exercice 3.'],
  html:()=>ENONCE([`1. d) (1) Montrer que pour tout ${M('x','x')} de ${M('[1,+\\infty[','[1, +∞[')}, ${M('0\\le\\dfrac{(\\ln x)^3}{x^2}\\le\\dfrac{8}{\\sqrt{x}}','0 ≤ (ln x)³/x² ≤ 8/√x')} et en déduire ${M('\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^3}{x^2}','lim_{x→+∞} (ln x)³/x²')}`])
    +ADMIS(`On a trouvé en 1-c : pour tout ${x_} de ${M('[1,+\\infty[','[1, +∞[')}, ${M('0\\le\\ln x\\le2\\sqrt{x}','0 ≤ ln x ≤ 2√x')}. Tu n’as besoin de rien d’autre sur ln.`),
  redige:{sur:1,p:{bd:1,cb:1,eq:1},consigne:'Prends une feuille. Rédige l’encadrement, puis la limite, comme au bac. Ensuite, on compare.',
    indices:[`Pars de l’encadrement de ln ${x_}. Quelles opérations mènent de ln ${x_} à (ln ${x_})³/${x_}² ?`,`Pour simplifier, écris (√${x_})³ = ${x_}√${x_} et ${x_} = √${x_} × √${x_}.`],
    lignes:[
      {t:`J’ai élevé au cube, ce qui garde l’ordre : ${M('0\\le(\\ln x)^3\\le8x\\sqrt{x}','0 ≤ (ln x)³ ≤ 8x√x')}.`,p:0.25},
      {t:`J’ai divisé par ${x_}² > 0 : ${M('0\\le\\dfrac{(\\ln x)^3}{x^2}\\le\\dfrac{8x\\sqrt{x}}{x^2}=\\dfrac{8}{\\sqrt{x}}','0 ≤ (ln x)³/x² ≤ 8x√x/x² = 8/√x')}.`,p:0.25},
      {t:`J’ai calculé la limite de la borne : √${x_} tend vers +∞, donc ${M('\\lim_{x\\to+\\infty}\\dfrac{8}{\\sqrt{x}}=0','lim 8/√x = 0')}.`,p:0.25},
      {t:`Les deux bornes, 0 et 8/√${x_}, tendent vers 0 : j’ai cité le théorème d’encadrement (les gendarmes) et conclu ${M('\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^3}{x^2}=0','lim (ln x)³/x² = 0')}.`,p:0.25}],
    note:'Le sujet compte 1 point pour cette question. Le partage ligne par ligne est le nôtre.'}},

/* ===== 10. bilan ===== */
{cle:'q1',beat:10,scene:'quiz',set:{qi:1,rv:0},sujet:'« ∞ − ∞ » n’est pas 0',
  text:['Trois copies d’élèves, pour finir. La première : une différence d’infinis.',{t:'Que penses-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    ['« ∞ − ∞ » n’est pas 0 : x³ l’emporte, la limite est +∞',true,'Oui : <i>x</i>³(1 − 4/<i>x</i>) a pour facteurs <i>x</i>³ → +∞ et 1 − 4/<i>x</i> → 1 : la limite est +∞.'],
    ['aucune erreur : deux infinis qui se soustraient s’annulent',false,'Tu as cru qu’une différence d’infinis vaut 0. Ce n’est pas une valeur : c’est une forme indéterminée, qu’on transforme avant de conclure.','« ∞ − ∞ » est-elle une valeur ou une forme indéterminée ?'],
    ['la limite est −∞ : le coefficient 4 l’emporte sur 1',false,'Tu as comparé les coefficients. C’est le terme de plus haut degré qui l’emporte : <i>x</i>³ contre <i>x</i>².','Qui grandit le plus vite, x³ ou 4x² ?']])}},
{cle:'q2',beat:10,scene:'quiz',set:{qi:2,rv:0},sujet:'la limite et la valeur en un point',
  text:[`f(${x_}) = (${x_}² + 2${x_} − 3)/(${x_} − 1) si ${x_} ≠ 1, et f(1) = 0. Une copie : « lim f(${x_}) = f(1) = 0 quand ${x_} → 1, donc f est continue au point 1. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`la limite vaut ${T.Q2.lim}, pas f(1) : f n’est pas continue`,true,`Oui : pour ${x_} ≠ 1, f(${x_}) = (${x_} − 1)(${x_} + 3)/(${x_} − 1) = ${x_} + 3, qui s’approche de ${T.Q2.lim}. La limite et la valeur diffèrent.`],
    ['aucune erreur : la limite en 1 est toujours f(1)',false,'Tu as confondu la limite avec la valeur. La limite regarde les x proches de 1, jamais 1 lui-même.','La limite en 1 regarde-t-elle x = 1 ?'],
    ['la limite n’existe pas : en 1, c’est 0/0',false,'Tu as lu « 0/0 » comme une absence de limite. C’est une forme indéterminée : on factorise, et la limite existe.',`Pour ${x_} ≠ 1, factorise ${x_}² + 2${x_} − 3 : 1 en est une racine.`]])}},
{cle:'q3',beat:10,scene:'quiz',set:{qi:3,rv:0},sujet:'asymptote verticale ou horizontale',
  text:['Une copie : « lim f(<i>x</i>) = +∞ quand <i>x</i> → 2⁺, donc la droite d’équation <i>y</i> = 2 est asymptote à la courbe (C). »',{t:'Que penses-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    ['l’asymptote est verticale : c’est la droite x = 2',true,'Oui : une limite infinie en 2 donne une asymptote verticale, la droite d’équation <i>x</i> = 2.'],
    ['aucune erreur : une limite infinie en 2 donne y = 2',false,'Tu as écrit l’asymptote comme une droite horizontale. Une limite infinie en 2 donne <i>x</i> = 2, pas <i>y</i> = 2.','La droite y = 2 est-elle verticale ou horizontale ?'],
    ['il faut aussi la limite en +∞ pour conclure',false,'Tu as cru qu’il faut la limite à l’infini. La limite infinie en 2 suffit pour l’asymptote verticale.','Pour l’asymptote verticale x = 2, la limite en 2 suffit-elle ?']])}},
{cle:'fin',beat:10,scene:'end',set:{n:0},seq:[{p:{n:6},d:3200,w:300}],
  text:['Fin de la leçon « Les limites ».'],html:()=>profileHTML()}
];

// une inégalité ne commence jamais une ligne : espace insécable devant < et >
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>) /g,' $1 '):s;
const insecT=v=>typeof v==='function'?()=>insecT(v()):Array.isArray(v)?v.map(insecT):v&&typeof v==='object'&&'t' in v?{...v,t:insec(v.t)}:insec(v);
STEPS.forEach(st=>{st.text=insecT(st.text);const P=st.pari||st.verifie;
  if(P)P.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});
  (st.deriv||[]).forEach(x=>{x.r=insec(x.r);});
  if(P&&P.apres&&P.apres.html)P.apres.html=insec(P.apres.html);
  if(typeof st.html==='function'){const h=st.html;st.html=()=>insec(h());}});

/* ---------- les mots ---------- */
const mots={
  limite:{t:'limite',d:'Dire que <i>f</i>(<i>x</i>) tend vers ℓ quand <i>x</i> tend vers <i>a</i> : <i>f</i>(<i>x</i>) est aussi proche de ℓ qu’on veut dès que <i>x</i> est assez proche de <i>a</i> (ou assez grand, si <i>a</i> est infini). Une limite peut être atteinte ou non. Cauchy (1821) la décrit par des valeurs qui s’approchent indéfiniment d’une valeur fixe, jusqu’à en différer aussi peu qu’on veut.'},
  asymptote:{t:'asymptote',d:'Une droite dont la courbe s’approche. Horizontale, d’équation <i>y</i> = ℓ, quand <i>f</i> a la limite ℓ en +∞ ou en −∞. Verticale, d’équation <i>x</i> = <i>a</i>, quand <i>f</i> a une limite infinie en <i>a</i>.'},
  'forme-indeterminee':{t:'forme indéterminée',d:'Une écriture comme « +∞ − ∞ », « 0 × ∞ », « ∞/∞ » ou « 0/0 », dont la forme seule ne donne pas la limite : selon les fonctions, on trouve un nombre, un infini, ou rien. Il faut transformer l’écriture avant de conclure.'},
  conjugue:{t:'quantité conjuguée',d:'La quantité conjuguée de <i>a</i> − <i>b</i> est <i>a</i> + <i>b</i> : leur produit vaut <i>a</i>² − <i>b</i>². Avec une racine, √<i>x</i> + 2 est la conjuguée de √<i>x</i> − 2 : leur produit vaut <i>x</i> − 4, sans racine.'},
  encadrement:{t:'théorème d’encadrement',d:'Si <i>g</i>(<i>x</i>) ≤ <i>f</i>(<i>x</i>) ≤ <i>h</i>(<i>x</i>) et si <i>g</i> et <i>h</i> ont la même limite ℓ, alors <i>f</i> a la limite ℓ : on dit aussi que <i>f</i> est coincée entre <i>g</i> et <i>h</i>.'},
  continuite:{t:'continue en a',d:'<i>f</i> est continue en <i>a</i> quand elle est définie en <i>a</i> et que lim<sub><i>x</i>→<i>a</i></sub> <i>f</i>(<i>x</i>) = <i>f</i>(<i>a</i>). Continue à droite en <i>a</i> : lim<sub><i>x</i>→<i>a</i>⁺</sub> <i>f</i>(<i>x</i>) = <i>f</i>(<i>a</i>).'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q=[['q1','« ∞ − ∞ » n’est pas 0','exercice 1'],['q2','la limite n’est pas la valeur','exercice 4'],['q3','l’asymptote verticale','exercice 3']];
  const res=Q.map(([k])=>ctx.juste(k));
  // les questions notées : celles qui ont une option juste, « Vérifie » ou « Réponds » (comme ctx.juste)
  const {phrase}=ctx.bilan();
  const r=k=>ctx.rep(k),paris=[];
  if(r('cuve-pari')!=null)paris.push(r('cuve-pari')===1?'tu avais vu que la concentration approche une valeur sans l’atteindre':'la concentration qui approche 30 sans l’atteindre t’a surpris');
  if(r('trois-formes')!=null)paris.push(r('trois-formes')===1?'tu savais que « ∞ − ∞ » n’est pas 0':'la différence de deux infinis t’a surpris');
  if(r('berkeley')!=null)paris.push(r('berkeley')===0?'tu avais vu que 0/0 approche un nombre':'le rapport de Berkeley t’a surpris');
  if(r('trou')!=null)paris.push(r('trou')===0?'tu avais vu qu’une fonction sans valeur peut avoir une limite':'une limite sans valeur t’a surpris');
  const ligne=`${phrase}${paris.length?` Tes paris : ${paris.join(' ; ')}.`:''}`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${Q[i][1]} : ${Q[i][2]}</li>`).join('')
    +'<li>· « ∞/∞ » et le terme dominant : exercice 1</li><li>· « 0/0 » et la quantité conjuguée : exercice 2</li><li>· la continuité à droite : exercice 5</li><li>· l’encadrement : exercice 6</li><li>· un début de problème du bac : exercice 7</li><li>· l’encadrement et la continuité ensemble : exercice 8</li>';
  const suite=['la continuité sur un intervalle, et ce qu’elle garantit : l’image d’un intervalle','le théorème des valeurs intermédiaires : équations, inéquations, signe','l’unicité de la solution, avec la stricte monotonie','en SM seulement : la méthode de la dichotomie'];
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/limites/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    +`<div class="next"><div class="pari-k">La prochaine leçon : ne pas lever le crayon</div><ol>${suite.map(x=>`<li>${x}</li>`).join('')}</ol></div>`
    +`<p class="small">Ses exercices viendront avec elle.</p></details>`);
}

/* ---------- contrôles par étape ---------- */
S.tOk=false;S.tMontre=false;S.tEssais=0;S.tDispo=false;
const resetS=()=>{S.tOk=false;S.tMontre=false;S.tEssais=0;S.tDispo=false;};
let minuteur=null;
let boucle=0;
const CTL={
  // t : le temps de la cuve, à crans ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend le dernier cran
  t:{html:()=>`<div class="ctl"><label class="sl"><span>Temps <i>t</i> = <output id="ot"></output> min</span><input id="rt" type="range" min="0" max="${T.CRANS_T.length-1}" step="1" value="0"></label></div><p class="ctl-note" id="tfb"></p><button type="button" class="ctl-btn alt${S.tDispo&&!S.tOk&&!S.tMontre?'':' lg-cache'}" id="montre"${S.tMontre||S.tOk?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.lim,rt=$('#rt'),bt=$('#montre');
      const idx=()=>T.CRANS_T.reduce((m,v,i)=>Math.abs(v-sc.p.tt)<Math.abs(T.CRANS_T[m]-sc.p.tt)?i:m,0);
      const dispo=()=>{if(S.tOk||S.tMontre)return;S.tDispo=true;const b=$('#montre');if(b)b.classList.remove('lg-cache');};
      const pose=i=>{sc.p.tt=T.CRANS_T[i];sc.p.dz=1.2*T.CRANS_T[i];sc.p.cur=1;sc.render();};
      const sync=()=>{if(!$('#ot'))return;const i=idx(),t=T.CRANS_T[i];rt.value=i;$('#ot').textContent=ent(t);
        if(t>=T.T_FIN&&!S.tOk&&!S.tMontre){S.tOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();}
        $('#tfb').innerHTML=ty(t>=T.T_FIN?`Aussi près de ${T.CUVE.conc} qu’on veut : il suffit d’attendre assez. À ${ent(T.T_FIN)} minutes, il manque ${T.sig3(T.ECART(T.T_FIN))}${NNB}g/L.`:'Fais glisser le temps vers la droite. Que devient la concentration ?');};
      rt.addEventListener('input',()=>{ctx.stop();boucle++;pose(+rt.value);sync();});
      rt.addEventListener('change',()=>{if(S.tOk||S.tMontre)return;S.tEssais++;if(S.tEssais>=2)dispo();});
      bt.addEventListener('click',()=>{if(S.tOk||S.tMontre)return;bt.disabled=true;bt.hidden=true;ctx.stop();
        const mon=++boucle;(async()=>{for(let i=idx();i<T.CRANS_T.length;i++){if(mon!==boucle||!$('#rt'))return;pose(i);sync();await ctx.wait(600);}if(mon!==boucle||!$('#rt'))return;S.tMontre=true;sync();ctx.majNav();})();});
      pose(idx());sync();
      hooks.frame=sync;
      clearTimeout(minuteur);minuteur=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='cuve-curseur')dispo();},20000);}},
};
return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,profileHTML,
  reset(){resetS();},
  plain:s=>s.replace(/\+∞/g,' plus l’infini').replace(/−∞/g,' moins l’infini').replace(/ℓ/g,' ℓ ').replace(/≤/g,' inférieur ou égal à ').replace(/≥/g,' supérieur ou égal à ').replace(/≠/g,' différent de '),
  demonter(){boucle++;clearTimeout(minuteur);}};
});
}
