/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le circuit RLC série : oscillations libres » (plan : docs/refonte/specs/rlc-libre.md), troisième chapitre
 * du sous-domaine Électricité, suite directe de « Le dipôle RC » et de « Le dipôle RL ».
 *
 * Douze parties, 35 étapes : l'énigme (un condensateur qui se vide dans une bobine
 * passe sous zéro ; les aiguilles de Savary), ce qu'il faut savoir (sautable), l'échange (le courant au plus fort quand le condensateur est vide,
 * l'énergie qui passe de l'un à l'autre, la durée qui ne dépend pas de la charge), l'équation et T₀, la solution
 * (la figure-clé : u_C(t) et i(t) au même instant), une bobine réelle (pseudo-période, régimes, équation amortie),
 * l'énergie perdue, l'entretien, la mesure à l'oscilloscope, le retour à l'énigme, deux sujets du bac (2023, 2025),
 * le bilan.
 *
 * Les scènes vivent dans rlc-libre-scenes-{a,b,c,d}.js, les données sourcées et les calculs dans
 * rlc-libre-outils.js : AUCUN nombre affiché n'est écrit à la main ici, il vient d'un calcul ou d'une donnée
 * sourcée. Le déroulé, les paris et les dérivations sont dans noyau.js.
 *
 * Ce qui reste local : les trois curseurs (`rlc`), les boutons « passer » (ce qu'il faut savoir).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./rlc-libre-autrement";
import {
  fr, sciH, sciF, TN, outilsRlc, U0, C_F, L_H, R_BOB, R_OHM, RT, T0, IM, ET, U_PARI, F_PARI, XMAX, Z, SQ_LC,
  T_PSEUDO, E_T0, E_TT, E_DISS, E_DISS_FAUX_DU, E_DISS_FAUX_X2, T0_FAUX_LC, T0_FAUX_UNITE, U_T_LU, K_ENT, Q2, S23, S25,
  S12, sciRF, PI2_SUJET, CRANS_L, CRANS_C, cransRt, regime, NOM_REGIME, periodePropre, impedance, sciR, I_CRAN_DEPART,
} from "./rlc-libre-outils";
import { scenesA } from "./rlc-libre-scenes-a";
import { scenesB } from "./rlc-libre-scenes-b";
import { scenesC } from "./rlc-libre-scenes-c";
import { scenesD } from "./rlc-libre-scenes-d";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {E,clamp,scenes,S,defs}=ctx;
const $=ctx.$;
const tx=String.raw;
const O=outilsRlc(ctx);

[['rlarw','s-ink'],['rlarwA','s-a']].forEach(([id,c])=>{const mk=E('marker',{id,viewBox:'0 0 10 10',refX:'8',refY:'5',markerWidth:'6',markerHeight:'6',orient:'auto-start-reverse'},defs);E('path',{d:'M0 0L10 5L0 10z',class:c},mk);});
E('rect',{x:100,y:130,width:830,height:370},E('clipPath',{id:'rlclip-courbe'},defs));

/* ---------- les nombres du texte, tous calculés ---------- */
const d1=x=>fr(x,1), d2=x=>fr(x,2);
const U0v=d1(U0), Cv=fr(C_F*1e6,0), Lv=d2(L_H), Rv=fr(R_OHM,0), rv=fr(R_BOB,0), RTv=fr(RT,0);
const T0v=d1(T0*1e3), T02=d1(T0/2*1e3), T04=d1(T0/4*1e3), Imv=fr(IM*1e3,0), Etv=fr(ET*1e6,0), Upari=d1(U_PARI);
const sqlc=d1(SQ_LC*1e3), Ttrue=fr(T0*1e3,2), Tpseudo=fr(T_PSEUDO*1e3,2);
const ET0v=fr(E_T0*1e6,0), ETTv=fr(E_TT*1e6,0), UTlu=d1(U_T_LU), kEnt=fr(K_ENT,0);
const Cs23=d1(S23.C*1e6), Tms23=d1(S23.T0*1e3), ucLu=d1(S23.ucLu), tc23=d1(S23.tc*1e3);
const U25=fr(S25.U0,0), uA25=fr(S25.uA,0), C25=fr(S25.C0*1e6,0);
const TdivS25=sciH(S25.div,0), pi2=fr(PI2_SUJET,0);

/* ---------- les pièges des copies qui se jouent sur la scène « quiz » ---------- */
const QUIZ=[
  {titre:'',tag:'',big:'*T*_{0} = 2π√((*R* + *r*)·*C*)',sub:'la copie',r1:'*R* n’est pas dans *T*_{0} : seules *L* et *C* comptent',r2:'*T*_{0} = 2π√(*LC*)'},
  {titre:'',tag:'',big:`*E* = ½·*C*·(${d1(Q2.Ua)} − ${d1(Q2.Ub)})^{2} = ${fr(Q2.faux*1e6,0)} µJ`,sub:`entre deux maxima successifs de *u*_{C} : ${d1(Q2.Ua)} V puis ${d1(Q2.Ub)} V, avec *C* = ${Cv} µF`,r1:'l’énergie suit les carrés : ½·*C*·(*U*_{1}^{2} − *U*_{2}^{2})',r2:`½·*C*·(${d1(Q2.Ua)}^{2} − ${d1(Q2.Ub)}^{2}) = ${sciF(Q2.juste,2)} J`},
];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,QUIZ);
scenesD(ctx,O);

/* ---------- des écritures pour le panneau ---------- */
const sb=(a,b)=>`<i>${a}</i><sub>${b}</sub>`;
const IX={'E_e':sb('E','e'),'E_m':sb('E','m'),'E_t':sb('E','t'),'E_T':sb('E','T'),'E_th':sb('E','th'),'u_C':sb('u','C'),'u_L':sb('u','L'),'u_R':sb('u','R'),'u_G':sb('u','G'),'u_A':sb('u','A'),'t_A':sb('t','A'),
  'E_j':sb('E','j'),'I_max':sb('I','max'),'I_m':sb('I','m'),'Q_m':sb('Q','m'),'U₀':sb('U','0'),'T₀':sb('T','0'),'C₀':sb('C','0'),
  'dE_t/dt':'d<i>E</i><sub>t</sub>/d<i>t</i>','dE_T/dt':'d<i>E</i><sub>T</sub>/d<i>t</i>','du_C/dt':'d<i>u</i><sub>C</sub>/d<i>t</i>','d²u_C/dt²':'d<sup>2</sup><i>u</i><sub>C</sub>/d<i>t</i><sup>2</sup>',
  'd²q/dt²':'d<sup>2</sup><i>q</i>/d<i>t</i><sup>2</sup>','dq/dt':'d<i>q</i>/d<i>t</i>','di/dt':'d<i>i</i>/d<i>t</i>','LC':'<i>LC</i>','i²':'<i>i</i><sup>2</sup>',
  'E':'<i>E</i>','R':'<i>R</i>','r':'<i>r</i>','L':'<i>L</i>','i':'<i>i</i>','C':'<i>C</i>','k':'<i>k</i>','q':'<i>q</i>','T':'<i>T</i>','φ':'<i>φ</i>','G':'<i>G</i>'};
const SINGLES=['E','R','r','L','i','C','k','q','T','φ','G'];
const MULTI=Object.keys(IX).filter(k=>!SINGLES.includes(k)).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&'));
const IXRE=new RegExp(`(^|[^\\p{L}\\p{N}_])(${SINGLES.join('|')})(?![\\p{L}\\p{N}_’'])|${MULTI.join('|')}`,'gu');
const ix=s=>typeof s!=='string'?s:s.split(/(<sub>.*?<\/sub>|<sup>.*?<\/sup>|<i>.*?<\/i>|<[^>]+>|\[\[[^\]]*\]\])/).map((p,i)=>i%2?p:p.replace(IXRE,(m,pre,lettre)=>lettre?pre+IX[lettre]:IX[m]||m).replace(/²/g,'<sup>2</sup>').replace(/<\/i><sup>2<\/sup>/g,'</i><sup style="margin-left:.12em">2</sup>')).join('');

// un pari : neutre à l'écran ; `juste` (3ᵉ case) ne sert qu'au profil de fin
const BET=t=>({opts:t.map(([x,fb,j])=>({t:ix(x),fb:ix(fb),juste:!!j,vrai:!!j}))});
// une question : une bonne réponse ; chaque option fausse a son explication et son indice (second essai)
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>({t:ix(x),ok,fb:ix(fb),indice:ix(indice)}))});
// un bouton « passer » : seulement si la question d'entrée est réussie du premier coup
const boutonSaut=(cle,vers,oui,non)=>ctx.juste(cle)?`<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`:`<p class="small">${non}</p>`;

/* les états de scène : chaque étape les donne en entier, rien ne se hérite à l'aveugle */
const CI=o=>({jeu:'rlc',K:1,fi:0,fc:0,fu:0,fr:0,fg:0,fe:0,fa:'',rr:0,rn:1,osc:0,rv:0,tit:'',sub:'',...o});
const CP=o=>({bv:1,t:0,K:2,uc:1,ic:0,ig:0,suit:1,tg:0,umin:-6,gh:0,zr:0,ch:1,lig:0,bar:0,bt:0,ann:0,leg:0,amo:0,tit:'',sub:'',...o});
const CV=o=>({jeu:'regimes',curve:0,Rt:RT,L:L_H,C:C_F,nom:0,mot:0,gh:0,lect:0,pts:0,ent:0,rep:0,et:0,ee:0,em:0,dbl:0,qj:0,amo:0,tc:0,en:0,etal:0,axeFixe:0,tit:'',sub:'',...o});
const CN=o=>CV({jeu:'energies',...o});
const CB23=o=>CV({jeu:'bac23',curve:1,...o});
const CB25=o=>CV({jeu:'bac25',curve:1,...o});
const SUBLC=`*C* = ${Cv} µF · *L* = ${Lv} H · résistance négligeable`;
const FL=o=>CI({K:2,rr:0,rn:1,fi:1,fc:1,fu:1,...o});

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’échange',court:'Échange'},
  {name:'L’équation et T₀',court:'Équation'},{name:'La solution',court:'Solution'},{name:'Une bobine réelle',court:'Bobine'},
  {name:'L’énergie perdue',court:'Énergie'},{name:'L’entretien',court:'Entretien'},{name:'Mesurer',court:'Mesurer'},
  {name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}];

/* ---------- le retour de ce que l'élève avait parié sur Savary ---------- */
function rappelSavary(){const j=S.first.savary;if(j==null)return '';
  return ['Tu avais pensé à deux décharges : c’est une seule décharge, dont le courant change de sens.','Tu avais prévu que le courant de la décharge change de sens.','Tu avais pensé à des aiguilles aimantées d’avance : c’est la décharge qui les a aimantées, en sens opposés.'][j];}

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'decharge-pari',beat:0,scene:'couple',set:CP({K:1,t:0,uc:0,ic:0,umin:0,tit:'Le condensateur se vide dans la bobine',sub:SUBLC}),
  text:[`Un condensateur chargé sous ${U0v} V se décharge dans une bobine de résistance négligeable.`,'À t = 0, K bascule en (2). Prédis u_C(t).'],
  pari:{reveal:[{p:{K:2},d:900},{p:{uc:1,umin:-6},d:700},{p:{t:F_PARI*T0},d:1800}],
    apres:{html:`<p>u_C est passée sous zéro : à t = ${d1(F_PARI*T0*1e3)} ms, elle vaut ${Upari} V. La suite vient plus loin.</p>`},
    ...BET([
    ['u_C descend vers 0 et s’y arrête','C’est ce qui se passait en RC, sans bobine. Ici la bobine garde le courant : regarde la suite.'],
    ['u_C passe par 0 et devient négative','Oui : u_C passe sous zéro. Pourquoi ? C’est la question de la leçon.',1],
    [`u_C reste à ${U0v} V sans bouger`,'Tu as pris la bobine pour un obstacle. Elle retarde le courant, elle ne le bloque pas : u_C finit par baisser.']])}},
{cle:'savary',beat:0,scene:'circuit',tag:'années 1820',set:CI({jeu:'savary',rv:0}),
  text:['Dans les années 1820, Félix Savary décharge une bouteille de Leyde, le condensateur de la leçon RC, dans un fil.','Près du fil, il a posé de petites aiguilles d’acier. Il les retrouve aimantées en sens opposés les unes des autres.'],
  pari:{label:'Il en déduit…',reveal:[{p:{rv:1},d:1000}],
    apres:{html:'<p>Savary conclut que le courant de la décharge a changé de sens : la décharge oscille.</p><p class="small">Enrichissement, non demandé au bac. Source secondaire : Joseph Henry Project (Princeton), Wikipédia (LC circuit).</p>'},
    ...BET([
    ['deux décharges distinctes, une dans chaque sens','Tu as supposé deux décharges séparées. Il n’y en a qu’une : c’est son courant qui change de sens.'],
    ['le courant de la décharge a changé de sens','Oui : des aiguilles aimantées en sens opposés disent un courant qui a changé de sens, au cours d’une seule décharge.',1],
    ['les aiguilles étaient aimantées avant l’expérience','C’est un artefact possible, mais Savary compare les aiguilles après la décharge : leurs sens opposés viennent du courant.']])}},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'circuit',set:CI({K:0,tit:'Le montage de la leçon'}),sujet:'la tension aux bornes d’une bobine à l’instant où i est maximal',
  text:['Pour répondre, un rappel sur la bobine.','Une bobine de résistance négligeable est traversée par un courant i qui varie.','À l’instant où i est maximal, u_L vaut…'],
  verifie:{...VF([
    ['égale à zéro',true,'Oui : au sommet de i(t), la pente di/dt est nulle, donc u_L = L·di/dt aussi.'],
    ['égale à L·I_max',false,'Tu as pris u_L proportionnelle à i. La bobine répond à la variation du courant, pas à sa valeur : u_L = L·di/dt.','La tension d’une bobine dépend-elle de i, ou de sa variation ?'],
    ['égale à −L·I_max',false,'Tu as pris u_L proportionnelle à i, avec un signe moins. La bobine répond à la variation du courant, pas à sa valeur.','Que vaut la pente de i au sommet de la courbe ?']]),
    reveal:[{p:{fu:1,fa:'uL'},d:700}],
    apres:{tex:[[tx`u_L=L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}`,'u_L = L di/dt']],get html(){return `<p>Au sommet de i(t), di/dt = 0 : u_L = 0.</p>${boutonSaut('sav-test','quart','Je le sais : passer à la suite','À retenir : u_L suit la pente de i(t), pas sa valeur.')}`;}}}},

/* ===== 2. l'échange ===== */
{cle:'quart',beat:2,scene:'couple',set:CP({K:2,t:0,uc:1,suit:1,ic:0,ch:1,lig:0,tg:0,umin:-6,bar:0,tit:'Le condensateur se vide dans la bobine',sub:SUBLC}),
  text:['Reprends la décharge. À t = 0, le condensateur porte toute sa charge, le courant est nul.','Le courant ne peut pas sauter : c’est la bobine, tu l’as vu avec le dipôle RL.','À l’instant où u_C atteint 0, le condensateur est vide. Le courant, à cet instant…'],
  pari:{reveal:[{p:{t:T0/4,lig:1,ic:1},d:1600},{p:{ann:1},d:500}],
    apres:{html:'<p><b>Condensateur vide, courant au plus fort : la bobine a pris le relais.</b></p>'},
    ...BET([
    ['est nul : plus rien ne pousse les charges','C’est ce qui se passait en RC, sans bobine. Ici la bobine maintient le courant : il est au plus fort quand le condensateur est vide.'],
    ['est le plus fort depuis le départ','Oui : dans la boucle, u_L = −u_C. À u_C = 0, u_L = 0, donc di/dt = 0 comme dans « Ce qu’il faut savoir » : |i| cesse de grandir, c’est son maximum.',1],
    ['change de sens, en même temps que u_C','u_C change de signe, mais le courant est continu. Il garde son sens : c’est lui qui va charger le condensateur à l’envers.']])}},
{cle:'energie-quart',beat:2,scene:'couple',set:CP({K:2,t:0,uc:1,suit:1,ic:1,ch:1,lig:1,tg:0,umin:-6,bar:1,bv:0,bt:0,tit:'Le condensateur se vide dans la bobine',sub:SUBLC}),sujet:'l’énergie de la bobine quand le condensateur est vide',
  text:['E_e = ½·C·u_C² et E_m = ½·L·i² : le circuit n’a pas de résistance.','À l’instant où u_C = 0, E_m vaut…'],
  verifie:{...VF([
    [`${Etv} µJ`,true,`Oui : toute l’énergie ${Etv} µJ du condensateur est passée dans la bobine. E_t = E_e + E_m reste constante.`],
    [`${fr(ET/2*1e6,0)} µJ`,false,'Tu as supposé qu’une partie de l’énergie se perd dans l’échange. Sans résistance, rien ne se perd : E_t reste constante.','Où irait l’énergie perdue, sans résistance ?'],
    ['0 µJ',false,'Tu as supposé que l’énergie du condensateur disparaît quand il se vide. Elle ne disparaît pas : elle passe dans la bobine.','Que devient l’énergie du condensateur quand il se vide ?']]),
    reveal:[{p:{t:T0/4,bt:1,bv:1},d:1600}]}},
{cle:'demi',beat:2,scene:'couple',set:CP({K:2,t:T0/4,uc:1,suit:1,ic:1,ch:1,lig:1,tg:0,umin:-6,bar:1,bt:1,tit:'Le condensateur se vide dans la bobine',sub:SUBLC}),sujet:'u_C quand le courant s’annule de nouveau',
  text:['Après l’instant où u_C atteint 0, |i| diminue à son tour.','À l’instant où le courant s’annule de nouveau, u_C vaut…'],
  verifie:{...VF([
    [`−${U0v} V`,true,'Oui : E_m est revenue en E_e, et le courant a gardé son sens : C est chargé à l’envers.'],
    [`+${U0v} V`,false,'Tu as pris le condensateur pour un condensateur qui revient à sa charge de départ. Le courant a gardé son sens : il l’a chargé à l’envers.','Le courant a-t-il changé de sens quand u_C est passée par zéro ?'],
    [`${fr(0,1)} V`,false,'Tu as pris le courant nul pour un condensateur vide. Quand le courant s’annule, l’énergie est revenue dans le condensateur.','Où est l’énergie quand le courant est nul ?']]),
    reveal:[{p:{t:T0/2},d:1600}]}},
{cle:'isochrone',beat:2,scene:'couple',set:CP({K:2,t:0,uc:1,suit:0,ic:0,ch:1,lig:0,tg:0,umin:-12,tit:'Et si on charge plus ?',sub:`*C* = ${Cv} µF · *L* = ${Lv} H`}),
  text:[`Le condensateur, chargé sous ${U0v} V, met une certaine durée à se vider (u_C = 0).`,`Chargé sous ${fr(2*U0,0)} V, il se vide…`],
  pari:{reveal:[{p:{gh:1,zr:1},d:1300}],
    apres:{html:'<p>Mêmes passages par zéro, quelle que soit la charge de départ. La formule le confirmera.</p>'},
    ...BET([
    ['plus lentement : il y a deux fois plus à vider','Tu as cru qu’une charge plus grande met plus de temps à s’écouler. Les passages par zéro sont les mêmes.'],
    ['au même instant : la charge de départ ne compte pas',`Oui : la courbe de ${fr(2*U0,0)} V passe par zéro aux mêmes instants que celle de ${U0v} V.`,1],
    ['plus vite : la tension pousse plus fort','Tu as cru qu’une tension plus grande pousse plus vite. La bobine freine d’autant plus que le courant est grand : les passages par zéro sont les mêmes.']])}},

/* ===== 3. l'équation et T₀ ===== */
{cle:'ed-maille',beat:3,scene:'circuit',set:FL({tit:'La décharge dans la bobine'}),sujet:'l’équation différentielle de la décharge',
  text:['K est en position (2) : plus de générateur dans la maille, et la bobine a une résistance négligeable.','Avec les flèches du schéma :'],
  deriv:[{tex:tx`u_C+u_L=0`,alt:'uC + uL = 0',r:'la maille, sans générateur'},{tex:tx`u_L=L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}`,alt:'uL = L di/dt',r:'la bobine, de résistance négligeable'},{tex:tx`i=C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}`,alt:'i = C duC/dt',r:'la convention, comme dans la leçon RC'}],
  pari:{label:'L’équation vérifiée par u_C ?',
    apres:{tex:[[tx`\dfrac{\mathrm{d}^2q}{\mathrm{d}t^2}+\dfrac{1}{LC}\,q=0`,'d²q/dt² + q/(LC) = 0']],html:'<p class="small">La même équation s’écrit avec la charge q = C·u_C.</p>'},
    ...VF([
    ['d²u_C/dt² + (1/(LC))·u_C = 0',true,'Oui : u_L = L·di/dt = L·C·d²u_C/dt², donc L·C·d²u_C/dt² + u_C = 0.'],
    ['d²u_C/dt² − (1/(LC))·u_C = 0',false,'Tu as perdu un signe. u_C + u_L = 0 donne deux termes de même signe.','Dans u_C + u_L = 0, les deux termes sont-ils comptés en plus ou en moins ?'],
    ['du_C/dt + (1/(LC))·u_C = 0',false,'Tu as gardé une dérivée première, comme en RC. Ici u_L dérive i, et i dérive u_C : deux dérivées successives.','Combien de fois dérive-t-on u_C en remplaçant u_L, puis i ?']])}},
{cle:'verif',beat:3,scene:'circuit',set:FL({tit:'La décharge dans la bobine'}),sujet:'la dérivée seconde de u_C = U₀·cos(2πt/T₀ + φ)',
  text:['On essaie une forme sinusoïdale : U₀ et φ sont inconnus.','Vérifie qu’elle est solution.'],
  deriv:[{tex:tx`u_C=U_0\cos\left(\dfrac{2\pi t}{T_0}+\varphi\right)`,alt:'uC = U₀ cos(2πt/T₀ + φ)',r:'on essaie cette forme, avec une période T₀ à trouver'},{tex:tx`\dfrac{\mathrm{d}u_C}{\mathrm{d}t}=-\dfrac{2\pi}{T_0}\,U_0\sin\left(\dfrac{2\pi t}{T_0}+\varphi\right)`,alt:'duC/dt = −(2π/T₀) U₀ sin(2πt/T₀ + φ)',r:'(cos u)′ = −u′·sin u'}],
  pari:{label:'d²u_C/dt² = ?',
    apres:{tex:[[tx`-\left(\dfrac{2\pi}{T_0}\right)^{2}u_C+\dfrac{u_C}{LC}=0`,'−(2π/T₀)² uC + uC/(LC) = 0'],[tx`T_0=2\pi\sqrt{LC}`,'T₀ = 2π√(LC)']],html:`<p>À tout instant : (2π/T₀)² = 1/(LC). C’est la [[periodepropre|période propre]]. Ni U₀ ni φ n’y figurent : comme la courbe ${fr(2*U0,0)} V.</p>`},
    ...VF([
    ['−(2π/T₀)²·u_C',true,'Oui : on dérive une seconde fois, et le facteur 2π/T₀ sort deux fois, avec le signe moins.'],
    ['+(2π/T₀)²·u_C',false,'Tu as perdu un signe. La dérivée de sin donne un cos, et le facteur −1 de la première dérivée reste.','Quel signe a la dérivée de sin(u) : + cos(u) ou − cos(u) ?'],
    ['−(2π/T₀)·u_C',false,'Tu as oublié le carré. Le facteur 2π/T₀ sort à chaque dérivation : deux fois.','Combien de fois dérive-t-on pour obtenir d²u_C/dt² ?']])}},
{cle:'t0-calc',beat:3,scene:'circuit',set:FL({tit:'La décharge dans la bobine',sub:`*C* = ${Cv} µF · *L* = ${Lv} H`}),sujet:'la période propre T₀ = 2π√(LC) et les préfixes',
  text:[`Pour C = ${Cv} µF et L = ${Lv} H, applique la formule de la période propre.`,'T₀ = ?'],
  verifie:{...VF([
    [`${sciH(T0,1)} s`,true,`Oui : T₀ = 2π√(L·C) = 2π√(${Lv} × ${Cv} × 10<sup>−6</sup>), avec C en farads.`],
    [`${sciH(T0_FAUX_LC,1)} s`,false,'Tu as pris 2π√(L/C) : c’est le produit L·C qui fixe la période (vérifie l’unité : √(L·C) est en secondes). T₀ = 2π√(L·C).','La période propre contient-elle le produit L·C, ou le rapport L/C ?'],
    [`${fr(T0_FAUX_UNITE,1)} s`,false,`Tu as lu ${Cv} µF comme ${Cv} F. Convertis le préfixe : µ vaut 10<sup>−6</sup>.`,`Une capacité de ${Cv} µF vaut-elle ${Cv} F ?`]]),
    fixe:true,
    apres:{tex:[[tx`T_0=2\pi\sqrt{LC}=2\pi\sqrt{${TN(L_H,2)}\times${TN(C_F*1e6,0)}\times10^{-6}}`,`T₀ = 2π√(LC) = 2π√(${Lv} × ${Cv} × 10⁻⁶)`],[tx`T_0=2\pi\times10^{-3}\ \mathrm{s}`,'T₀ = 2π × 10⁻³ s']],html:`<p>√(LC) = ${sqlc} ms, donc T₀ = 2π ms ≈ ${T0v} ms.</p>`}}},

/* ===== 4. la solution ===== */
{cle:'phase',beat:4,scene:'couple',set:CP({K:2,t:0,uc:1,suit:0,ic:0,tg:1,leg:0,ch:1,umin:-6,tit:'*u*_{C}(*t*)',sub:`*T*_{0} = ${T0v} ms`}),sujet:'l’amplitude U₀ et la phase φ de u_C',
  text:['u_C = U₀·cos(2πt/T₀ + φ) : U₀ et φ restent à trouver.','À t = 0, la courbe donne u_C(0). U₀ et φ valent…'],
  verifie:{...VF([
    [`U₀ = ${U0v} V et φ = 0`,true,'Oui : à t = 0, u_C est maximale, donc cos φ = 1 : φ = 0 et U₀ = u_C(0).'],
    [`U₀ = ${U0v} V et φ = π/2`,false,'Tu as pris la phase d’un sinus. À t = 0, u_C est maximale : cos φ = 1, donc φ = 0.','Que vaut cos φ quand u_C est maximale ?'],
    [`U₀ = ${fr(2*U0,0)} V et φ = 0`,false,'Tu as lu l’amplitude de crête à crête. U₀ est la valeur maximale de u_C, mesurée depuis zéro.','L’amplitude se mesure-t-elle de zéro au sommet, ou de creux à sommet ?']]),
    reveal:[{p:{leg:1},d:600}]}},
{cle:'i-t',beat:4,scene:'couple',set:CP({K:2,t:0,uc:1,suit:0,ic:0,ig:0,tg:1,leg:1,ch:1,umin:-6,tit:'*u*_{C}(*t*)',sub:`*T*_{0} = ${T0v} ms`}),sujet:'l’expression de i(t) déduite de q(t)',
  text:['u_C est connue : déduis-en le courant dans le circuit.','On a q = C·u_C et i = dq/dt.'],
  deriv:[{tex:tx`q=C\,u_C=C\,U_0\cos\left(\dfrac{2\pi t}{T_0}\right)`,alt:'q = C uC = C U₀ cos(2πt/T₀)',r:'la charge de l’armature A'},{tex:tx`i=\dfrac{\mathrm{d}q}{\mathrm{d}t}`,alt:'i = dq/dt',r:'la définition de l’intensité'}],
  pari:{label:'i(t) = ?',reveal:[{p:{ic:1,ig:1},d:1300}],
    apres:{tex:[[tx`I_m=\dfrac{2\pi}{T_0}\,C\,U_0=${TN(IM*1e3,0)}\ \mathrm{mA}`,`I_m = (2π/T₀)·C·U₀ = ${Imv} mA`]]},
    ...VF([
    ['−(2π/T₀)·C·U₀·sin(2πt/T₀)',true,'Oui : on dérive q, le facteur 2π/T₀ sort et la dérivée de cos donne −sin.'],
    ['+(2π/T₀)·C·U₀·sin(2πt/T₀)',false,'Tu as perdu un signe. La dérivée de cos(u) est −u′·sin(u).','Quelle est la dérivée de cos(u) ?'],
    ['−C·U₀·sin(2πt/T₀)',false,'Tu as oublié le facteur 2π/T₀. La dérivée de cos(at) contient a.','Que sort de la dérivée de cos(at) en plus de −sin(at) ?']])}},
{cle:'rappel',beat:4,scene:'couple',set:CP({K:2,t:T0/2,uc:1,suit:1,ic:0,ig:1,tg:0,leg:0,ch:1,lig:1,bar:0,umin:-6,tit:'*u*_{C}(*t*)',sub:`*T*_{0} = ${T0v} ms`}),sujet:'l’énergie de la bobine quand u_C atteint son minimum',
  text:[`Quand u_C atteint −${U0v} V pour la première fois, l’énergie magnétique E_m de la bobine vaut…`],
  verifie:{...VF([
    ['0 µJ',true,'Oui : à cet instant le courant s’annule, donc E_m = ½·L·i² = 0. Toute l’énergie est revenue dans le condensateur.'],
    [`${Etv} µJ`,false,'Tu as compté E_m et E_e au maximum ensemble. Quand l’un est au maximum, l’autre est nul : le courant est nul quand u_C est extrémale.','Quand E_e est maximale, que vaut i ?'],
    [`${fr(ET/2*1e6,0)} µJ`,false,'Tu as supposé que la bobine garde la moitié de l’énergie. Quand i = 0, E_m = ½·L·i² = 0.','Que vaut ½·L·i² quand i = 0 ?']]),
    reveal:[{p:{bar:1,ic:1},d:900}]}},
{cle:'periode-energie',beat:4,scene:'courbe',set:CN({amo:0,tit:'*E*_{e} au cours du temps',sub:SUBLC}),sujet:'la période de l’énergie E_e',
  text:[`Le circuit n’a pas de résistance : T₀ = ${T0v} ms. L’énergie électrique vaut E_e = ½·C·u_C².`,'Deux maxima successifs de E_e sont séparés de…'],
  verifie:{...VF([
    [`T₀/2, soit ${T02} ms`,true,`Oui. u_C = ${U0v} V et u_C = −${U0v} V donnent la même énergie, car u_C est au carré : E_e est maximale deux fois par période.`],
    [`T₀, soit ${T0v} ms`,false,`T₀ sépare deux maxima de u_C. Mais à T₀/2, u_C = −${U0v} V, et ½·C·(−${U0v})² vaut ½·C·${U0v}².`,`Calcule E_e à t = 0, puis à t = T₀/2, où u_C = −${U0v} V.`],
    [`T₀/4, soit ${T04} ms`,false,'T₀/4 sépare un maximum de E_e d’un maximum de E_m : le condensateur est vide à cet instant.','À t = T₀/4, u_C = 0 : que vaut E_e ?']]),
    reveal:[{p:{ee:1},d:900},{p:{em:1},d:900},{p:{dbl:1},d:500}],
    apres:{html:'<p><b>Une période lue sur un graphe d’énergie se double avant d’écrire T₀.</b></p>'}}},

/* ===== 5. une bobine réelle ===== */
{cle:'amorti-pari',beat:5,scene:'courbe',set:CV({curve:0,Rt:RT,tit:'Avec une résistance',sub:`*r* = ${rv} Ω · *R* = ${Rv} Ω · *C* = ${Cv} µF · *L* = ${Lv} H`}),
  text:['Le circuit a maintenant une résistance : celle d’un conducteur ohmique, et celle de la bobine.',`K est en (2), C chargé sous ${U0v} V.`],
  pari:{label:'u_C(t) :',reveal:[{p:{curve:1},d:2400},{p:{nom:1,mot:1},d:400}],
    apres:{html:'<p>L’<b>amortissement</b> : la résistance dissipe l’énergie par effet Joule, et l’amplitude des oscillations décroît. C’est le régime pseudo-périodique.</p>'},
    ...BET([
    ['la même sinusoïde, d’amplitude constante','Tu as pensé que la résistance ne change rien. Sans générateur, rien ne remplace l’énergie que la résistance reçoit et dissipe par effet Joule : l’amplitude baisse.'],
    ['des oscillations dont l’amplitude diminue','Oui : la résistance dissipe de l’énergie à chaque oscillation.',1],
    ['des oscillations dont l’amplitude augmente','Tu as pensé que R nourrit le va-et-vient. Elle ne fournit aucune énergie : elle en dissipe.']])}},
{cle:'pseudo-pari',beat:5,scene:'courbe',set:CV({curve:1,nom:1,mot:1,Rt:RT,tit:'Pseudo-période et période propre',sub:`*R* + *r* = ${RTv} Ω`}),
  text:[`T₀ = ${T0v} ms est la période du circuit sans résistance.`,'Sur cette courbe amortie, la durée entre deux maxima successifs est la pseudo-période T.'],
  pari:{label:'La pseudo-période T, comparée à T₀ :',reveal:[{p:{gh:1},d:900},{p:{lect:1},d:500}],
    apres:{html:`<p><b>Pour un amortissement faible, R ne change presque pas le rythme : elle freine.</b></p><p>Le mot : [[pseudoperiode|pseudo-période]].</p><p>Au bac : « la pseudopériode est égale à la période propre » (2020 N, Ex. IV, II-3).</p><p class="small">Pour aller plus loin : calculé avec R + r = ${fr(RT,0)} Ω, T = ${Tpseudo} ms et T₀ = ${Ttrue} ms.</p>`},
    ...BET([
    ['voisine de T₀ : R freine l’amplitude, pas le rythme','Oui : la résistance freine l’amplitude, presque pas le rythme.',1],
    ['nettement plus longue : R freine, donc ralentit','Tu as cru que R change nettement le rythme. Elle freine l’amplitude ; la pseudo-période reste voisine de T₀.'],
    ['plus courte : plus R est grande, plus ça oscille vite','Tu as pris la résistance pour un accélérateur. Elle freine l’amplitude ; le rythme reste voisin de T₀.']])}},
{cle:'regimes',beat:5,scene:'courbe',ctl:'rlc',needLabel:'Fais les trois réglages d’abord',set:CV({curve:1,nom:1,mot:0,Rt:RT,gh:0,lect:0,axeFixe:1}),sujet:'les régimes d’amortissement',
  text:['Bouge chacun des trois curseurs, R, L et C.','Regarde le nom du régime et la forme de u_C.',{t:'R freine : un peu, les oscillations s’éteignent ; beaucoup, il n’y en a plus.',fort:true}]},
{cle:'ed-amortie',beat:5,scene:'circuit',set:CI({K:2,rr:1,rn:0,fi:1,fc:1,fu:1,fr:1,tit:'L’équation amortie'}),sujet:'l’équation différentielle avec la résistance totale R + r',
  text:['K est en (2) : la maille contient le condensateur, le conducteur ohmique et la bobine (L, r).','Avec les flèches du schéma :'],
  deriv:[{tex:tx`u_C+u_R+u_L=0`,alt:'uC + uR + uL = 0',r:'la maille, sans générateur'},{tex:tx`u_R=R\,i`,alt:'uR = R i',r:'la loi d’Ohm'},{tex:tx`u_L=r\,i+L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}`,alt:'uL = r i + L di/dt',r:'la bobine, en convention récepteur'},{tex:tx`i=C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}`,alt:'i = C duC/dt',r:'la convention'}],
  pari:{label:'L’équation en u_C ?',
    apres:{tex:[[tx`\dfrac{\mathrm{d}^2q}{\mathrm{d}t^2}+\dfrac{R+r}{L}\,\dfrac{\mathrm{d}q}{\mathrm{d}t}+\dfrac{1}{LC}\,q=0`,'d²q/dt² + ((R + r)/L) dq/dt + q/(LC) = 0']],html:'<p class="small">On l’établit, on ne la résout pas.</p>'},
    ...VF([
    ['d²u_C/dt² + ((R + r)/L)·du_C/dt + u_C/(LC) = 0',true,'Oui : le terme en du_C/dt vient de (R + r)·i = (R + r)·C·du_C/dt, divisé par L·C.'],
    ['d²u_C/dt² + (R/L)·du_C/dt + u_C/(LC) = 0',false,'Tu as oublié r, qui est dans u_L. La résistance totale de la maille est R + r.','Quelle résistance figure dans u_L ?'],
    ['d²u_C/dt² + (R + r)·C·du_C/dt + u_C/(LC) = 0',false,'Tu as groupé (R + r)·C, comme dans RC. Ici le terme vient de L : le coefficient est (R + r)/L.','Par quoi divise-t-on la maille pour isoler d²u_C/dt² : L·C, ou L ?']])}},

/* ===== 6. l'énergie perdue ===== */
{cle:'escalier-pari',beat:6,scene:'courbe',set:CN({amo:RT,ee:1,em:1,et:0,tit:'*E*_{e} et *E*_{m}',sub:`*R* + *r* = ${RTv} Ω`}),
  text:['Avec la résistance, l’énergie totale E_t = E_e + E_m n’est plus constante.','E_t baisse le plus vite quand…'],
  pari:{reveal:[{p:{et:1,qj:1},d:1500}],
    apres:{html:'<p>E_t est plate là où i = 0, et tombe là où |i| est maximal : c’est l’effet Joule.</p>'},
    ...BET([
    ['u_C est extrémale','Tu as cru que l’énergie se perd quand le condensateur est chargé. Il ne passe alors aucun courant : rien n’est dissipé.'],
    ['|i| est maximal','Oui : la puissance dissipée est (R + r)·i², maximale quand |i| l’est.',1],
    ['tout le temps, au même rythme','Tu as pris la perte pour un rythme régulier. Elle suit i² : nulle quand i = 0, maximale quand |i| l’est.']])}},
{cle:'dEdt',beat:6,scene:'courbe',set:CN({amo:RT,ee:1,em:1,et:1,qj:1,sub:`*R* + *r* = ${RTv} Ω`}),sujet:'la dérivée de l’énergie totale',
  text:['L’escalier dit que E_t baisse quand le courant passe. Calcule de combien, à chaque instant.'],
  deriv:[{tex:tx`E_t=\dfrac{1}{2}\,C\,u_C^{2}+\dfrac{1}{2}\,L\,i^{2}`,alt:'Et = ½ C uC² + ½ L i²',r:'l’énergie totale'},{tex:tx`\dfrac{\mathrm{d}E_t}{\mathrm{d}t}=C\,u_C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}+L\,i\,\dfrac{\mathrm{d}i}{\mathrm{d}t}`,alt:'dEt/dt = C uC duC/dt + L i di/dt',r:'la dérivée de u², c’est 2u·u′'},{tex:tx`\dfrac{\mathrm{d}E_t}{\mathrm{d}t}=i\left(u_C+L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}\right)`,alt:'dEt/dt = i (uC + L di/dt)',r:'C·du_C/dt = i'}],
  pari:{label:'Avec la maille amortie, dE_t/dt = …',
    apres:{tex:[[tx`\dfrac{\mathrm{d}E_t}{\mathrm{d}t}=-(R+r)\,i^{2}\le0`,'dEt/dt = −(R + r) i² ≤ 0']],html:'<p>Les marches plates : i = 0. Si R + r est grande, l’effet Joule dissipe l’énergie avant que la bobine ait pu recharger le condensateur à l’envers : c’est le régime apériodique, sans oscillation.</p>'},
    ...VF([
    ['−(R + r)·i²',true,'Oui : la maille donne u_C + L·di/dt = −(R + r)·i. La dérivée est négative dès que i ≠ 0 : c’est la puissance perdue par effet Joule.'],
    ['−R·i²',false,'Tu as écrit la maille sans la résistance de la bobine. r est dans la maille comme R.','Reprends la maille de l’équation amortie : u_R = R·i, mais u_L = r·i + L·di/dt.'],
    ['−(R + r)·i',false,'Tu as remplacé la parenthèse, mais oublié le i qui la multiplie.','La ligne 3 est i·( … ) : multiplie −(R + r)·i par i.']])}},
{cle:'joule-calc',beat:6,scene:'courbe',set:CV({curve:1,pts:1,Rt:RT,tit:'L’énergie dissipée',sub:`*C* = ${Cv} µF · *R* + *r* = ${RTv} Ω`}),sujet:'l’énergie dissipée entre deux maxima de u_C',
  text:['À un maximum de u_C, i = C·du_C/dt = 0.','Entre t = 0 et le maximum suivant, l’énergie dissipée vaut…'],
  verifie:{...VF([
    [`${sciH(E_DISS,1)} J`,true,`Oui : à chaque maximum i = 0, donc E_t = ½·C·u_C². L’énergie perdue est ½·C·(${U0v}² − ${UTlu}²).`],
    [`${sciH(E_DISS_FAUX_DU,1)} J`,false,'Tu as calculé ½·C·(ΔU)². L’énergie suit le carré de la tension : on fait l’écart des énergies, pas celui des tensions.','Calcule E_t à chaque maximum, puis la différence.'],
    [`${sciH(E_DISS_FAUX_X2,1)} J`,false,'Tu as doublé le résultat. L’énergie dissipée est l’écart entre deux énergies, chacune avec son ½.','Le ½ de ½·C·u² est-il présent dans les deux termes ?']]),
    apres:{html:`<p>E_t(0) = ${ET0v} µJ ; E_t(T) = ${ETTv} µJ. Les sujets la notent ΔE, E_j = |ΔE_t| ou |E_th|.</p>`}}},

/* ===== 7. l'entretien ===== */
{cle:'entretien-pari',beat:7,scene:'courbe',set:CV({curve:1,Rt:RT,tit:'L’entretien',sub:`*R* + *r* = ${RTv} Ω · un générateur G en série`}),
  text:['On veut des oscillations qui durent : on ajoute un générateur G en série dans la maille.','G doit…'],
  pari:{reveal:[{p:{ent:1,gh:1,rep:1,et:1},d:2000}],
    apres:{html:'<p><b>G ne fixe pas le rythme : il rend l’énergie dissipée.</b></p><p>L’amplitude reste constante, et la période est T₀.</p>'},
    ...BET([
    ['imposer au circuit sa propre fréquence','Tu as pris l’entretien pour un régime forcé. Ici G n’impose rien : les oscillations gardent leur période T₀.'],
    ['rendre à chaque instant l’énergie dissipée','Oui : G compense l’effet Joule, E_t ne baisse plus.',1],
    ['charger le condensateur plus fort au départ','Tu as cru qu’entretenir, c’est donner plus d’énergie au départ. Elle serait dissipée à nouveau : il faut en rendre à chaque instant.']])}},
{cle:'entretien-ed',beat:7,scene:'circuit',set:CI({jeu:'entretien',K:2,rr:1,rn:0,fi:1,fc:1,fu:1,fr:1,fg:1,tit:'*u*_{G} = *k*·*i*',sub:'un générateur G en série dans la maille'}),sujet:'l’équation différentielle de l’entretien',
  text:['G applique la tension u_G = k·i, proportionnelle au courant.','Avec les flèches du schéma :'],
  deriv:[{tex:tx`u_C+(R+r)\,i+L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}=k\,i`,alt:'uC + (R + r) i + L di/dt = k i',r:'la maille : u_C + u_R + u_L = u_G'},{tex:tx`i=C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}`,alt:'i = C duC/dt',r:'la convention'}],
  pari:{label:'Le coefficient de du_C/dt ?',
    apres:{tex:[[tx`\dfrac{\mathrm{d}^2u_C}{\mathrm{d}t^2}+\dfrac{R+r-k}{L}\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}+\dfrac{u_C}{LC}=0`,'d²uC/dt² + ((R + r − k)/L) duC/dt + uC/(LC) = 0']],html:`<p>Avec k = R + r = ${kEnt} Ω, le terme en du_C/dt disparaît : on retrouve d²u_C/dt² + u_C/(LC) = 0, de période T₀.</p>`},
    ...VF([
    ['(R + r − k)/L',true,'Oui : k·i passe de l’autre côté de la maille, avec le signe moins : (R + r − k)·i = (R + r − k)·C·du_C/dt.'],
    ['(R + r + k)/L',false,'Tu as perdu un signe. k·i est dans le second membre : en le passant à gauche, il change de signe.','Quand on passe k·i de droite à gauche, que devient son signe ?'],
    ['(R + r)/L',false,'Tu as oublié u_G. Le terme k·i est dans la maille : il modifie le coefficient.','Le générateur G est-il dans la maille ?']])}},

/* ===== 8. mesurer ===== */
{cle:'oscillo',beat:8,scene:'circuit',set:CI({jeu:'oscillo',K:2,rr:1,rn:0,osc:0,tit:'Mesurer',sub:'voie *Y*_{1} aux bornes de *C*'}),sujet:'le branchement de l’oscilloscope pour voir i',
  text:['Un oscilloscope ne montre que des tensions : la voie Y₁, aux bornes de C, montre u_C.','Pour voir l’allure de i, la voie Y₂ va aux bornes…'],
  verifie:{...VF([
    ['du conducteur ohmique',true,'Oui : u_R = R·i est l’image de i, à R près.'],
    ['de la bobine',false,'Tu as pris u_L pour l’image de i. u_L = r·i + L·di/dt n’est pas proportionnelle à i.','u_L est-elle proportionnelle à i ?'],
    ['du condensateur',false,'Tu as pris u_C pour l’image de i. i = C·du_C/dt : u_C n’est pas proportionnelle à i.','u_C est-elle proportionnelle à i ?']]),
    reveal:[{p:{osc:1,fr:1},d:800}],
    apres:{html:'<p>i = u_R/R. Le montage : un générateur charge C (K en 1) ; K en 2 relie C à la bobine (L, r) et à R en série.</p><p>Avec la masse entre C et R, la voie Y₂ mesure la tension en sens inverse de la flèche de u_R : elle montre −u_R. On inverse la voie Y₂ (fonction INV de l’oscilloscope) pour voir +u_R, donc i.</p>'}}},

/* ===== 9. retour à l'énigme ===== */
{cle:'retour-savary',beat:9,scene:'circuit',set:CI({jeu:'savary',rv:1}),sujet:'pourquoi un condensateur qui se vide se recharge à l’envers',
  text:()=>[rappelSavary(),'Condensateur vide, le courant est au plus fort : l’inductance du fil de décharge joue le rôle de la bobine. Ce courant, qui garde son sens, charge le condensateur à l’envers.','Puis tout recommence en sens inverse : le courant change de sens, et les aiguilles de Savary l’ont gardé. La résistance du fil amortit.',{t:'Comme une bobine, le fil de décharge retient le courant : il recharge le condensateur à l’envers.',fort:true}]},

/* ===== 10. au bac ===== */
{cle:'bac',beat:10,scene:'courbe',set:CB23({rep:0,tit:'Sujet 2023 N, Ex. 3, §2'}),
  text:[`Bac PC 2023, session normale, exercice 3, §2, question 2-1 (${fr(S23.bareme[0],2)} pt) : « Établir l’équation différentielle vérifiée par la tension u_C(t) entre les bornes du condensateur. »`,'Quel est ton premier geste ?'],
  verifie:{...VF([
    ['écrire la maille avec les flèches du schéma',true,'Oui : u_C + u_L = 0, avec les flèches du schéma, est le point de départ de toute la question.'],
    ['écrire u_C = U₀·cos(2πt/T₀) et la dériver',false,'Tu as pris « établir » pour « vérifier ». Dériver une solution écrite à l’avance, c’est la vérifier ; ici on part de la maille.','Établir, c’est partir des lois du circuit ; la solution se vérifie après.'],
    ['lire T₀ sur la courbe de la figure',false,'Aucune valeur n’est demandée en 2-1. Commence par l’équation : la maille.','T₀ sert à 2-2-1 ; 2-1 demande l’équation.']]),
    apres:{html:`<p>La bobine (b) du sujet est celle du §1 : L = ${fr(S23.L,0)} H, résistance négligeable. Le schéma du sujet porte la flèche de i ; les flèches de tension se posent en convention récepteur.</p>`}}},
{cle:'bac-ed',beat:10,scene:'circuit',set:FL({tit:'Sujet 2023 N, Ex. 3, §2',sub:'la bobine (b), de résistance négligeable'}),sujet:'la rédaction de la question 2-1',
  text:['Voici comment on rédige la question 2-1, ligne après ligne.',`Barème imprimé en marge du sujet : ${fr(S23.bareme[0],2)} pt.`],
  deriv:[{tex:tx`u_C+u_L=0`,alt:'uC + uL = 0',r:'on part de la maille : il n’y a pas de générateur'},{tex:tx`u_L=L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}`,alt:'uL = L di/dt',r:'la bobine (b) a une résistance négligeable'},{tex:tx`i=C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}`,alt:'i = C duC/dt',r:'on veut une équation en u_C seule'},{tex:tx`LC\,\dfrac{\mathrm{d}^2u_C}{\mathrm{d}t^2}+u_C=0`,alt:'L C d²uC/dt² + uC = 0',r:'on remplace dans la maille'},{tex:tx`\dfrac{\mathrm{d}^2u_C}{\mathrm{d}t^2}+\dfrac{1}{LC}\,u_C=0`,alt:'d²uC/dt² + uC/(LC) = 0',r:'on divise par L·C'}]},
{cle:'bac-C',beat:10,scene:'courbe',set:CB23({rep:0,tit:'Sujet 2023 N, Ex. 3, §2'}),sujet:'la capacité lue sur la figure 4',
  text:[`Question 2-2-1 (${fr(S23.bareme[1],1)} pt) : « Trouver la valeur de la capacité C du condensateur. (On prend π² = ${pi2}). »`,`La figure 4 a pour coin d’étalonnage « ${fr(S23.divV,0)}V / ${d1(S23.divT*1e3)} ms » ; la bobine (b) a L = ${fr(S23.L,0)} H. C = ?`],
  verifie:{...VF([
    [`${sciH(S23.C,1)} F`,true,`Oui : T₀ = 4 divisions = ${Tms23} ms, et C = T₀²/(4π²·L) = ${sciH(S23.C,1)} F.`],
    [`${sciH(S23.CFaux1,1)} F`,false,'Tu as lu la demi-période pour la période. T₀ est la durée entre deux maxima successifs : quatre divisions.','Entre deux maxima successifs de u_C, combien de divisions ?'],
    [`${sciR(S23.CFaux2,1)} F`,false,'Tu as lu l’étalon de l’axe, une division, comme la période. La période se compte sur la courbe.','La flèche d’étalonnage est-elle une période de la courbe ?']]),
    reveal:[{p:{rep:1},d:800}],
    apres:{html:`<div class="rlc-copie"><p><b>Littéral.</b> T₀ = 2π√(LC), donc C = T₀²/(4π²·L).</p><p><b>Lecture.</b> T₀ = 4 × ${d1(S23.divT*1e3)} ms = ${Tms23} ms.</p><p><b>Numérique.</b> C = (${Tms23} × 10<sup>−3</sup>)²/(4 × ${pi2} × ${fr(S23.L,0)}) = ${sciH(S23.C,1)} F.</p></div><p class="small">Consigne imprimée sur les sujets : « On donnera les expressions littérales avant de passer aux applications numériques. »</p>`}}},
{cle:'bac-Em',beat:10,scene:'courbe',set:CB23({rep:1,tc:1,en:0,tit:'Sujet 2023 N, Ex. 3, §2'}),sujet:'l’énergie magnétique à un instant donné',
  text:[`Question 2-2-2 (${fr(S23.bareme[2],2)} pt) : « Trouver l’énergie magnétique E_m emmagasinée dans la bobine à l’instant t = ${tc23} ms. »`,`u_C(t) = ${fr(S23.U0,0)}·cos(2πt/T₀) donne u_C = ${ucLu} V à cet instant ; C = ${Cs23} µF.`],
  verifie:{...VF([
    [`${sciH(S23.Em,1)} J`,true,'Oui : E_m = E_t − E_e, avec E_t = ½·C·U₀² (u_C maximale, i = 0) et E_e = ½·C·u_C² à t.'],
    [`${sciH(S23.Ee,1)} J`,false,'Tu as pris E_e pour E_m. E_e = ½·C·u_C² est l’énergie du condensateur : E_m est ce qui reste de E_t.','½·C·u_C² est-elle l’énergie du condensateur ou celle de la bobine ?'],
    [`${sciH(S23.Et,1)} J`,false,'Tu as pris E_t pour E_m. E_t est l’énergie totale : E_m n’en est qu’une part, à cet instant.','À t, le condensateur a-t-il encore une énergie ?']]),
    reveal:[{p:{en:1},d:800}]}},
{cle:'bac-2a',beat:10,scene:'courbe',set:CB25({etal:1,rep:0,lect:0,tit:'Sujet 2025 N, Ex. 3, Partie 2'}),sujet:'la pseudo-période lue sur la figure 3',
  text:[`Bac PC 2025, session normale, exercice 3, partie 2 : K bascule en (2) quand u_C = U₀ = ${U25} V ; la figure 3 donne u_C(t).`,`Question 2-2-1 (${fr(S25.bareme[0],1)} pt) : « En exploitant la courbe de la figure 3, déterminer : la valeur de la pseudopériode des oscillations. »`],
  verifie:{...VF([
    [`${sciH(S25.T,1)} s`,true,`Oui : la pseudo-période est de quatre divisions : T = 4 × ${TdivS25} s = ${sciH(S25.T,1)} s.`],
    [`${sciH(S25.TFaux1,1)} s`,false,'Tu as pris la flèche imprimée, une division, pour la pseudo-période. C’est l’échelle de l’axe, pas une période.','La flèche imprimée mesure-t-elle une période de la courbe ?'],
    [`${sciH(S25.TFaux2,1)} s`,false,'Tu as lu la demi-pseudo-période : entre un maximum et un minimum. T va d’un maximum au maximum suivant.','Entre deux maxima successifs, combien de divisions ?']]),
    reveal:[{p:{rep:1},d:800}]}},
{cle:'bac-2b',beat:10,scene:'courbe',set:CB25({etal:0,rep:1,lect:0,tit:'Sujet 2025 N, Ex. 3, Partie 2'}),sujet:'la dérivée de l’énergie totale, copie du sujet 2025',
  text:[`Question 2-3 (${fr(S25.bareme[1],1)} pt) : « Montrer que : dE_T/dt = −r.i², avec E_T l’énergie totale du circuit à un instant t. »`],
  deriv:[{tex:tx`E_T=\dfrac{1}{2}\,C_0\,u_C^{2}+\dfrac{1}{2}\,L\,i^{2}`,alt:'E_T = ½ C₀ uC² + ½ L i²',r:'l’énergie totale'},{tex:tx`\dfrac{\mathrm{d}E_T}{\mathrm{d}t}=i\left(u_C+L\,\dfrac{\mathrm{d}i}{\mathrm{d}t}\right)`,alt:'dE_T/dt = i (uC + L di/dt)',r:'C₀·du_C/dt = i'}],
  pari:{label:'La ligne suivante ?',
    apres:{tex:[[tx`\dfrac{\mathrm{d}E_T}{\mathrm{d}t}=-r\,i^{2}`,'dE_T/dt = −r i²']]},
    ...VF([
    ['u_C + L·di/dt = −r·i',true,'Oui : la maille u_C + r·i + L·di/dt = 0 donne cette ligne, et dE_T/dt = i·(−r·i).'],
    ['u_C + L·di/dt = 0',false,'Tu as oublié r, dans la bobine du sujet. La maille est u_C + r·i + L·di/dt = 0.','La bobine du sujet a-t-elle une résistance ?'],
    ['u_C + L·di/dt = r·i',false,'Tu as perdu un signe en passant r·i de l’autre côté de la maille.','Quand r·i change de membre, que devient son signe ?']])}},
{cle:'bac-2c',beat:10,scene:'courbe',set:CB25({etal:0,rep:1,lect:1,tit:'Sujet 2025 N, Ex. 3, Partie 2'}),sujet:'l’énergie dissipée lue sur la figure 3',
  text:[`Question 2-4 (${fr(S25.bareme[2],1)} pt) : « Calculer |E_th| l’énergie dissipée par effet Joule dans le circuit entre les instants t = 0 et t = t_A. »`,`Sur la figure : ${U25} V à t = 0 et ${uA25} V en t_A ; C₀ = ${C25} µF (Partie 1).`],
  verifie:{...VF([
    ['½·C₀·U₀² − ½·C₀·u_A²',true,`Oui : i = 0 aux deux instants, donc E_T = ½·C₀·u_C². Ici ${sciR(S25.Ej,1)} J.`],
    ['½·C₀·(U₀ − u_A)²',false,'L’énergie suit le carré : on fait l’écart des énergies, pas celui des tensions.','L’énergie dissipée est-elle ½·C₀·(ΔU)², ou la différence de deux énergies ?'],
    ['½·C₀·U₀² − ½·C₀·u_A² − ½·L·I_m²',false,'Tu as compté une énergie magnétique. Aux maxima de u_C, i = 0 : ½·L·i² est nulle.','Aux maxima de u_C, que vaut ½·L·i² ?']]),
    apres:{html:`<p>i = 0 aux deux instants, donc E_T = ½·C₀·u_C² ; |E_th| = ${sciR(S25.Ej,1)} J. Ailleurs : ΔE (2022), E_j = |ΔE_t| (2024).</p>`}}},
{cle:'bac-redige',beat:10,scene:'circuit',set:FL({tit:'Sujet 2012 R, question 6',sub:`*E* = ${fr(S12.E,0)} V · *C* = ${sciRF(S12.C,1)} F`}),sujet:'rédiger la conservation de l’énergie totale',
  text:[`Bac PC 2012, rattrapage, une question neuve. Le condensateur, chargé sous E = ${fr(S12.E,0)} V, se décharge à t = 0 dans une bobine de résistance négligeable ; C = ${sciR(S12.C,1)} F.`,
    '« On rappelle que l’énergie totale E_T du circuit est, à chaque instant, la somme des énergies : électrique et magnétique, emmagasinées respectivement dans le condensateur et la bobine. Montrer que l’énergie E_T se conserve. Calculer sa valeur. »'],
  redige:{sur:0.75,consigne:'Prends une feuille. Écris ta réponse comme au bac : la démonstration d’abord, puis la valeur. Ensuite, on compare.',
    indices:['Une grandeur se conserve quand sa dérivée par rapport au temps est nulle. Dérive E_T, puis cherche la maille dans le résultat.','À t = 0, le courant est nul : quelle énergie reste-t-il à calculer ?'],
    lignes:[
      {t:'J’ai écrit la somme : E_T~=~½·C·u_C²~+~½·L·i², ou <i>q</i>²/(2·C)~+~½·L·i².',p:0.125},
      {t:'J’ai dérivé, avec i = C·du_C/dt : dE_T/dt~=~i·(u_C~+~L·di/dt).',p:0.125},
      {t:'J’ai utilisé la maille, u_C~+~L·di/dt~=~0, et conclu : dE_T/dt~=~0, donc E_T se conserve.',p:0.25},
      {t:'J’ai l’expression littérale : à t~=~0, i~=~0 et u_C~=~E, donc E_T~=~½·C·<i>E</i>².',p:0.125},
      {t:`J’ai la valeur avec son unité : E_T~≈~${fr(S12.ET,2)}~J.`,p:0.125}],
    note:'Le sujet compte 0,75 point pour cette question. Le partage ligne par ligne est le nôtre. Tu peux aussi remplacer q(t) et i(t) par leurs expressions : cos² + sin² = 1 donne une somme constante, et vaut les lignes 2 et 3. E_T = <i>Q</i><sub>m</sub>²/(2·C), avec <i>Q</i><sub>m</sub> = C·<i>E</i>, vaut la ligne 4.'}},

/* ===== 11. bilan ===== */
{cle:'q1',beat:11,scene:'quiz',set:{qi:0,rv:0},sujet:'R mise à tort dans la période propre',
  text:['Une copie : T₀ = 2π√((R + r)·C).',{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{...VF([
    ['R n’est pas dans T₀ : T₀ = 2π√(LC)',true,'Oui : seules L et C fixent la période propre. R freine l’amplitude, pas la période.'],
    ['il fallait 2π√(L/C)',false,'Tu as pris le rapport L/C. √(L/C) n’est pas une durée ; T₀ = 2π√(L·C) : c’est un produit.','La période propre contient-elle un produit L·C, ou un rapport ?'],
    ['aucune erreur : R freine, donc elle entre dans T₀',false,'Tu as cru que freiner change la période propre. R ne change pas T₀ ; elle amortit l’amplitude.','Que devient T₀ dans le circuit sans résistance, puis avec ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q2',beat:11,scene:'quiz',set:{qi:1,rv:0},sujet:'l’énergie dissipée entre deux maxima',
  text:[`Une copie : « Entre deux maxima successifs de u_C, ${d1(Q2.Ua)} V puis ${d1(Q2.Ub)} V, avec C = ${Cv} µF : énergie dissipée = ½·C·(${d1(Q2.Ua)} − ${d1(Q2.Ub)})² = ${fr(Q2.faux*1e6,0)} µJ. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{...VF([
    ['il fallait l’écart des carrés des tensions',true,`Oui : l’énergie suit le carré, donc ½·C·(U₁² − U₂²) = ${sciH(Q2.juste,2)} J.`],
    ['aucune erreur : l’énergie suit l’écart des tensions',false,'Tu as pris l’énergie proportionnelle à la tension. Elle suit le carré : on fait l’écart des énergies.','L’énergie du condensateur est-elle proportionnelle à u_C, ou à son carré ?'],
    ['il manque ½·L·i² aux deux maxima',false,'Aux maxima de u_C, i = 0 : ½·L·i² est nulle. Rien ne manque de ce côté.','Que vaut i à un maximum de u_C ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'fin',beat:11,scene:'end',seq:[{p:{n:6},d:3600,w:300}],
  text:['Fin de la séance.'],html:()=>profileHTML()}
];
// les étapes à geste : « Suivant » attend les trois réglages
STEPS.forEach(st=>{if(st.ctl==='rlc')st.need=()=>S.rlcBouges.length>=3;});

// une espace insécable avant « % » ; un nombre ne se sépare pas de son unité
const pct=s=>typeof s==='string'?s.replace(/(\d) %/g,'$1 %').replace(/(\d) (µJ|µF|mH|ms|mA|kΩ|Ω|µs|mJ|V|H|A|J|F|s)(?=[\s.,;:)<]|$)/g,'$1 $2'):s;
const pctP=p=>typeof p==='string'?pct(ix(p)):p&&typeof p==='object'?{...p,t:pct(ix(p.t))}:p;
const pctOpts=P=>{if(!P)return;if(typeof P.label==='string')P.label=pct(ix(P.label));if(P.opts)P.opts.forEach(o=>{o.t=pct(o.t);o.fb=pct(o.fb);o.indice=pct(o.indice);});
  if(P.apres){const d=Object.getOwnPropertyDescriptor(P.apres,'html');if(d&&!d.get&&typeof P.apres.html==='string')P.apres.html=pct(ix(P.apres.html));
    else if(d&&d.get){const f=d.get;Object.defineProperty(P.apres,'html',{get:()=>pct(ix(f())),enumerable:true,configurable:true});}}};
STEPS.forEach(st=>{
  if(typeof st.text==='function'){const f=st.text;st.text=()=>{const v=f();return (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=='').map(pctP);};}
  else st.text=(Array.isArray(st.text)?st.text:[st.text]).filter(x=>x!=null&&x!=='').map(pctP);
  if(st.deriv)st.deriv.forEach(x=>{x.r=pct(ix(x.r));});
  pctOpts(st.pari);pctOpts(st.verifie);
  if(st.redige){const R=st.redige;R.lignes.forEach(l=>{l.t=pct(ix(l.t)).replace(/~/g,'\u00a0');});R.indices=(R.indices||[]).map(x=>pct(ix(x)));R.note=pct(ix(R.note));}
});

/* ---------- les mots ---------- */
const mots={
  periodepropre:{t:'période propre',d:'La période <i>T</i><sub>0</sub> = 2π√(<i>LC</i>) des oscillations d’un circuit sans résistance. William Thomson (le futur Lord Kelvin) montre en 1853 que la décharge d’une bouteille de Leyde dans une bobine doit osciller, et il en donne la fréquence (source secondaire : Encyclopædia Britannica 1911, Wikipédia).'},
  pseudoperiode:{t:'pseudo-période',d:'Quand l’amortissement est faible, la durée <i>T</i> entre deux maxima successifs de <i>u</i><sub>C</sub>. Elle est voisine de la période propre <i>T</i><sub>0</sub> ; les sujets prennent <i>T</i> ≈ <i>T</i><sub>0</sub>.'},
};
Object.values(mots).forEach(m=>{m.d=pct(m.d);});

/* ---------- la fin : une ligne de résultat, les exercices, le détail ---------- */
const bet=k=>{const st=STEPS.find(s=>s.cle===k),j=S.first[k];return (!st||j==null)?null:!!st.pari.opts[j].juste;};
function profileHTML(){
  const {phrase}=ctx.bilan();
  const P=STEPS.filter(s=>s.pari&&!s.verifie&&!s.pari.opts.some(o=>o.ok)),pv=P.filter(s=>bet(s.cle)!=null);
  const Q=[['q1','R mise à tort dans la période propre'],['q2','l’énergie dissipée entre deux maxima']];
  const res=Q.map(([k])=>ctx.juste(k));
  const ligne=`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${ix(Q[i][1])}</li>`).join('');
  const bets=[];
  const a=bet('decharge-pari');if(a!=null)bets.push(a?'tu avais prévu que u_C passe sous zéro':`« u_C s’arrête à 0 », comme en RC, ou « u_C reste à ${U0v} V » t’a tenté`);
  const b=bet('savary');if(b!=null)bets.push(b?'tu as lu dans les aiguilles un courant qui change de sens':'tu n’avais pas lu dans les aiguilles un courant qui change de sens');
  const c=bet('quart');if(c!=null)bets.push(c?'tu savais que le courant est au plus fort quand le condensateur est vide':'« le courant est nul » ou « il change de sens » t’a tenté');
  const d=bet('isochrone');if(d!=null)bets.push(d?'tu savais que la durée ne dépend pas de la charge':'tu avais cru que la charge de départ change la durée');
  const e=bet('amorti-pari');if(e!=null)bets.push(e?'tu savais que la résistance fait baisser l’amplitude':'tu n’avais pas prévu que la résistance fait baisser l’amplitude');
  const f=bet('pseudo-pari');if(f!=null)bets.push(f?'tu savais que la pseudo-période est voisine de T₀':'tu avais cru que R change nettement le rythme');
  const h=bet('escalier-pari');if(h!=null)bets.push(h?'tu avais prévu que l’énergie se perd là où |i| est maximal':'tu n’avais pas prévu que l’énergie se perd là où |i| est maximal');
  const k=bet('entretien-pari');if(k!=null)bets.push(k?'tu savais que G rend l’énergie dissipée':'« G impose sa fréquence » ou « plus de charge au départ » t’a tenté');
  return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/rlc-libre/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length?`<p class="small">Tes paris : ${ix(bets.join(' ; '))}.</p>`:''}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>La décharge comme en RC, et le montage : l’exercice 2. La période propre : l’exercice 1.</li><li>Les signes dans l’équation, et r oubliée : les exercices 3 et 6.</li><li>La phase et i(t) : l’exercice 4. L’énergie et T₀/2 : l’exercice 5.</li><li>L’entretien : l’exercice 6. Un sujet complet : l’exercice 7.</li></ol></div></details>`;
}

/* ---------- contrôles par étape ---------- */
S.rlcBouges=[];S.rlcPos=null;
const CTL={
  rlc:{html:()=>`<div class="ctl"><div class="rl-cur">`+
      [['R','R',4],['L','L',CRANS_L.length],['C','C',CRANS_C.length]].map(([k,n,len])=>`<label><span><i>${n}</i></span><input id="sl-${k}" type="range" min="0" max="${len-1}" step="1" value="${k==='R'?I_CRAN_DEPART:k==='L'?0:CRANS_C.length-1}" aria-label="${n}"><output id="so-${k}" for="sl-${k}"></output></label>`).join('')
      +`</div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="rlcauto">Montre-moi un exemple</button></div></div><p class="ctl-note" id="rlcfb"></p>`,
    init(st){const sc=scenes.courbe,fb=$('#rlcfb'),ks=['R','L','C'];
      const I={},Oo={};ks.forEach(k=>{I[k]=$(`#sl-${k}`);Oo[k]=$(`#so-${k}`);});
      const val=()=>{const L=CRANS_L[+I.L.value],C=CRANS_C[+I.C.value],Rt=cransRt(L,C)[+I.R.value];return {L,C,Rt};};
      const lab=()=>{const {L,C,Rt}=val();Oo.R.textContent=`${fr(Rt-R_BOB,0)} Ω`;Oo.L.textContent=`${fr(L,2)} H`;Oo.C.textContent=`${fr(C*1e6,1)} µF`;};
      const note=()=>{const {L,C,Rt}=val(),fait=S.rlcBouges.length>=3;
        fb.innerHTML=ix(`<i>R</i> + <i>r</i> = ${fr(Rt,0)} Ω (<i>r</i> = ${rv} Ω) ; <i>T</i><sub>0</sub> = ${d1(periodePropre(L,C)*1e3)} ms ; régime ${NOM_REGIME[regime(Rt,L,C)]}.<br>${ks.map(k=>`${S.rlcBouges.includes(k)?'✓':'·'} ${k}`).join(' ; ')}${fait?'.<br><b>L et C règlent la période propre, R l’amortissement.</b>':''}`);};
      const poser=(k,v,marquer)=>{I[k].value=v;const {L,C,Rt}=val();sc.p.L=L;sc.p.C=C;sc.p.Rt=Rt;sc.render();lab();
        S.rlcPos={R:+I.R.value,L:+I.L.value,C:+I.C.value};
        if(marquer&&!S.rlcBouges.includes(k))S.rlcBouges.push(k);
        note();ctx.majNav();};
      let seq=0,enCours=false;
      ks.forEach(k=>I[k].addEventListener('input',()=>{seq++;enCours=false;ctx.stop();poser(k,I[k].value,true);}));
      // l'exemple : trois réglages, un à la fois, chacun différent du réglage de départ. L passe à 0,40 H (la période double),
      // C à 5,0 µF (elle raccourcit), R au cran le plus faible (l'amortissement diminue). L'axe des temps ne bouge pas.
      $('#rlcauto').addEventListener('click',()=>{if(enCours)return;ctx.stop();enCours=true;const mon=++seq;
        [['L',CRANS_L.length-1],['C',1],['R',0]].forEach(([k,v],j)=>setTimeout(()=>{if(mon!==seq||ctx.etape()!==st)return;poser(k,v,true);if(j===2)enCours=false;},j*700));});
      if(S.rlcPos)setTimeout(()=>{if(ctx.etape()===st){ks.forEach(k=>poser(k,S.rlcPos[k],false));}},900);
      else {lab();note();}}}
};

// « Passer » : un bouton du panneau mène à une autre étape
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);

return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,
  reset(){S.rlcBouges=[];S.rlcPos=null;},
  plain:s=>s.replace(/ ?%/g,' pour cent').replace(/Ω/g,' ohms').replace(/µ/g,'micro').replace(/π/g,' pi ').replace(/φ/g,' phi ').replace(/Δ/g,' delta '),
  demonter(){root.removeEventListener('click',surSaut);}};
});
}
