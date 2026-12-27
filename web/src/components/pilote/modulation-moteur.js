/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Ondes électromagnétiques et modulation d'amplitude » (plan : docs/refonte/specs/modulation.md), chapitre « 4- Applications »
 * du domaine Ondes (PC et SM ; le cadre SVT n'a pas ce chapitre). Capacités 1.3.4.1 à 1.3.4.19.
 *
 * Seize parties, 46 étapes : l'énigme (un poste réglé sur 540 kHz fait entendre une voix de quelques centaines
 * de hertz), ce qu'il faut savoir, l'anneau de Hertz et la fréquence qui ne change pas, sans air, une tension sinusoïdale, une voix qu'on ne sépare pas
 * d'une autre, le multiplieur (la figure-clé : l'écran où l'enveloppe suit s(t)), la lecture de l'écran, les réglages (la
 * surmodulation, la porteuse trop lente), le spectre, le circuit bouchon, la démodulation (diode, condensateur, constante de
 * temps, composante continue), le récepteur entier, le retour à l'énigme, deux sujets du bac (2023 N, 2025 N), le bilan.
 * L'étape `lambda-voix` du plan est coupée : la phrase sur la taille d'une antenne n'a pas de source (plan §10 point 5).
 *
 * Les scènes vivent dans modulation-scenes-{a,b,c}.js, les données sourcées et les calculs dans modulation-outils.js : AUCUN nombre
 * affiché n'est écrit à la main ici, il vient d'un calcul ou d'une donnée sourcée. Le déroulé, les paris et les dérivations sont
 * dans noyau.js. Ce qui reste local : le curseur R du détecteur (`R`).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./modulation-autrement";
import {
  fr, sciH, sciR, TN, TS, outilsModulation, COURBE0, SAVF, SAVLC, C_LUM, F_CADRAN, F_AUDITION, D_RELAIS, T_RELAIS, T_RELAIS_KM, T_RELAIS_INV, LAM_MIN, LAM_MAX,
  NU_MIN, NU_MAX, NU_MIN_MICRO, NU_MAX_MICRO, NU_MIN_PROD, NU_MAX_PROD, SIN, K_MULT, PM, KPM, U0, SM, FP, FS, TS_, TP, BASE_T, A_AM, M_AM, UMAX, UMIN,
  NB_OSC, RAPPORT_FPFS, FP_DEMI, FP_LENT, NB_OSC_LENT, M_SURMOD, U0_SURMOD, U0_FRONTIERE, SM_COND, U0_COND_FAUX2, U0_COND_FAUX3, RAP, TS_DIV,
  RAIE_LAT, FS_SPECTRE, F1_STATION, F2_STATION, FS_MAX_STATIONS, F_JOINT, N0_BOUCHON, L_ACCORD, C_ACCORD, PI2, C_DET, CRANS_R, I_CRAN_CONT, R_PARI, TAU_PARI,
  R_COND, TAU_COND, RAPPORT_TP, diagnosticUc, RAPPORT_TS, tauDe, SORTIE_AMP, MOYENNE_UC, S10, S23, S25, Q1, Q2, Q3, Q4, M_FAUX_UMAX, FP_LU_FAUX, FS_LU_FAUX, DUREE_ECRAN, SENS_A, SENS_B, STATIONS,
} from "./modulation-outils";
import { scenesA } from "./modulation-scenes-a";
import { scenesB } from "./modulation-scenes-b";
import { scenesC } from "./modulation-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {E,clamp,scenes,S,defs}=ctx;
const $=ctx.$;
const tx=String.raw;
const O=outilsModulation(ctx);
const NBSP=' ';

/* ---------- les nombres du texte, tous calculés ---------- */
const d1=x=>fr(x,1), d2=x=>fr(x,2);
const ts=(x,d=1)=>TS(x*(1+1e-9),d);
const kHz=(f,d=1)=>`${fr(f/1e3,d)}${NBSP}kHz`;
const ms=(t,d=1)=>`${fr(t*1e3,d)}${NBSP}ms`;
const f540=fr(F_CADRAN/1e3,0), Fpk=d1(FP/1e3), fsH=fr(FS,0), U0v=d1(U0), Smv=d1(SM), Av=d1(A_AM), mv=d2(M_AM), kv=d2(K_MULT), Pmv=d1(PM), kPm=d2(KPM);
const Umaxv=d1(UMAX), Uminv=d1(UMIN), Tsms=d1(TS_*1e3), Tpms=fr(TP*1e3,3), nOsc=fr(NB_OSC,0), tdiv=fr(TS_DIV,0), rFpFs=fr(RAPPORT_FPFS,0);
const c8=`3,00 × 10<sup>8</sup> m·s<sup>−1</sup>`;
const iA='<i>A</i>', im='<i>m</i>', ik='<i>k</i>';

/* ---------- les copies du bilan qui se jouent sur la scène « quiz » ---------- */
const QUIZ=[
  {titre:'',tag:'',big:`*U*_{max} = ${d1(Q1.Umax)} V et *U*_{min} = ${d1(Q1.Umin)} V`,sub:`*m* = (${d1(Q1.Umax)} − ${d1(Q1.Umin)})/${d1(Q1.Umax)} = ${d2(Q1.copie)}`,r1:'le dénominateur est *U*_{max} + *U*_{min}',r2:`*m* = ${d1(Q1.Umax-Q1.Umin)}/${d1(Q1.Umax+Q1.Umin)} = ${d2(Q1.m)}`},
  {titre:'',tag:'',big:`*f*_{p} = 1/(${fr(Q2.nEnv,0)} × ${d1(Q2.base*1e3)} ms)`,sub:`*f*_{s} = 1/(${fr(Q2.nOsc,1)} × ${d1(Q2.base*1e3)} ms)`,r1:`l’enveloppe se répète en ${fr(Q2.nEnv,0)} divisions : c’est le signal modulant`,r2:`*f*_{s} = ${d1(Q2.fs/1e3)} kHz et *f*_{p} = ${fr(Q2.fp/1e3,0)} kHz`},
  {titre:'',tag:'',big:`*C* = 1/(4π²*L f*_{p}) = ${sciH(Q3.copie,1).replace(/<sup>(.*?)<\/sup>/,'^{$1}')} F`,sub:`*L* = ${d1(Q3.L*1e3)} mH ; *f*_{p} = ${fr(Q3.fp/1e3,0)} kHz`,r1:'la fréquence est au carré dans la formule',r2:`*C* = 1/(4π²*L f*_{p}^{2}) = ${sciH(Q3.C,1).replace(/<sup>(.*?)<\/sup>/,'^{$1}')} F`},
  {titre:'',tag:'',big:`*T*_{p} = ${d1(Q4.Tp*1e6)} µs ; *T*_{s} = ${d2(Q4.Ts*1e3)} ms ; *RC* = ${d2(Q4.RC*1e3)} ms`,sub:'*T*_{p} ≪ *RC* < *T*_{s} : détection de bonne qualité',r1:`*RC* vaut ${fr(Q4.rapportTp,0)} *T*_{p} et reste sous *T*_{s}`,r2:'la copie est juste'},
];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,QUIZ);

/* ---------- des écritures pour le panneau ---------- */
const sb=(a,b)=>`<i>${a}</i><sub>${b}</sub>`;
const IX={'F_p1':sb('F','p1'),'F_p2':sb('F','p2'),'F_p':sb('F','p'),'f_p':sb('f','p'),'f_s':sb('f','s'),'T_p':sb('T','p'),'T_s':sb('T','s'),'S_m':sb('S','m'),'P_m':sb('P','m'),'U_m':sb('U','m'),
  'U_max':sb('U','max'),'U_min':sb('U','min'),'u_s':sb('u','s'),'u_C':sb('u','C'),'U₀':sb('U','0'),'N₀':sb('N','0'),'T₀':sb('T','0'),'C₀':sb('C','0'),'R₀':sb('R','0'),'C₁':sb('C','1'),
  'C₂':sb('C','2'),'R₂':sb('R','2'),'C₃':sb('C','3'),'R₃':sb('R','3'),'p(t)':'<i>p</i>(<i>t</i>)','u(t)':'<i>u</i>(<i>t</i>)','s(t)':'<i>s</i>(<i>t</i>)','τ':'<i>τ</i>','ν':'<i>ν</i>','φ':'<i>φ</i>','k·':'<i>k</i>·','A·m':'<i>A</i>·<i>m</i>'};
const KEYS=Object.keys(IX).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&'));
const IXRE=new RegExp(KEYS.join('|'),'g');
const ix=s=>typeof s!=='string'?s:s.split(/(<sub>.*?<\/sub>|<sup>.*?<\/sup>|<i>.*?<\/i>|<[^>]+>|\[\[[^\]]*\]\])/).map((p,i)=>i%2?p:p.replace(IXRE,m=>IX[m]).replace(/²/g,'<sup>2</sup>').replace(/<\/i><sup>2<\/sup>/g,'</i><sup style="margin-left:.12em">2</sup>')).join('');

// un pari : neutre à l'écran ; `juste` (3ᵉ case) ne sert qu'au profil de fin
const BET=t=>({opts:t.map(([x,fb,j])=>({t:ix(x),fb:ix(fb),juste:!!j,vrai:!!j}))});
// une question : une bonne réponse ; chaque option fausse a son explication et son indice (second essai)
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>({t:ix(x),ok,fb:ix(fb),indice:ix(indice)}))});

// le titre et le sous-titre de la scène : les mêmes écritures, dans le mini-balisage du SVG (*x* italique, _{…} indice)
const sbx=(a,b)=>`*${a}*_{${b}}`;
const IXF={'F_p1':sbx('F','p1'),'F_p2':sbx('F','p2'),'F_p':sbx('F','p'),'f_p':sbx('f','p'),'f_s':sbx('f','s'),'T_p':sbx('T','p'),'T_s':sbx('T','s'),'S_m':sbx('S','m'),'P_m':sbx('P','m'),'U_m':sbx('U','m'),
  'U_max':sbx('U','max'),'U_min':sbx('U','min'),'u_s':sbx('u','s'),'u_C':sbx('u','C'),'U₀':sbx('U','0'),'N₀':sbx('N','0'),'T₀':sbx('T','0'),'C₀':sbx('C','0'),'R₀':sbx('R','0'),'p(t)':'*p*(*t*)','u(t)':'*u*(*t*)','s(t)':'*s*(*t*)','τ':'*τ*'};
const sx=s=>typeof s!=='string'?s:s.replace(IXRE,m=>IXF[m]||m);
/* les états de scène : chaque étape les donne en entier, rien ne se hérite à l'aveugle */
const CI=o=>({jeu:'poste',tit:'',sub:'',station:0,freq:0,cad:0,son:0,ouv:0,sigs:0,ch:0,chn:0,et:0,ea:0,air:1,appel:0,snd:0,relais:0,dur:0,noms:0,etg:0,...o,tit:sx(o.tit||''),sub:sx(o.sub||'')});
const CB=o=>({...COURBE0,...o,tit:sx(o.tit||''),sub:sx(o.sub||'')});
const AM=o=>CB({jeu:'am',voie:'S',...o});
const DT=o=>CB({jeu:'detect',R:R_PARI,capa:1,...o});
const SP=o=>CB({jeu:'spectre',...o});
const BAC=o=>CB({jeu:'bac23n',...o});
const SUBF=`F_p = ${Fpk} kHz · f_s = ${fsH} Hz`;
const pts=(arr)=>arr; // (lisibilité)

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’anneau de Hertz',court:'Hertz'},{name:'Sans air',court:'Vide'},
  {name:'Une tension sinusoïdale',court:'Sinus'},{name:'Envoyer une voix',court:'Voix'},{name:'Le message et la porteuse',court:'Porteuse'},{name:'Lire l’écran',court:'Lecture'},
  {name:'On change les réglages',court:'Réglages'},{name:'Les fréquences du signal',court:'Spectre'},{name:'Choisir la station',court:'Accord'},{name:'Retrouver le message',court:'Message'},
  {name:'Le récepteur entier',court:'Récepteur'},{name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}];

/* ---------- le retour de ce que l'élève avait parié sur le cadran ---------- */
function rappelCadran(){const j=S.first['cadran-pari'];if(j==null)return '';
  return j===1?'Tu avais prévu que le son du haut-parleur est celui d’une voix, bien en dessous de '+f540+' kHz.':'Tu avais pensé à autre chose : le son du haut-parleur reste celui de la voix, et '+f540+' kHz est un autre nombre.';}

/* ---------- les citations du bac, recopiées mot pour mot de docs/sujets/pc/ondes-em-modulation.md ---------- */
const copie=(...l)=>`<div class="mo-copie">${l.map(x=>`<p>${x}</p>`).join('')}</div>`;

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'cadran-pari',beat:0,scene:'circuit',set:CI({tit:'Un poste radio',sub:`réglé sur ${f540} kHz`,cad:1}),
  text:[`Le poste est réglé sur ${f540} kHz, et il te fait entendre une voix.`],
  pari:{label:'Le son du haut-parleur a une fréquence…',reveal:[{p:{son:1},d:1000}],
    apres:{html:`<p>Une voix va de quelques centaines de hertz à quelques kilohertz. Ton oreille n’entend rien au-delà d’environ ${kHz(F_AUDITION,0)} : un son de ${f540} kHz serait inaudible.</p><p><b>Alors, que veut dire ${f540} kHz ?</b></p>`},
    ...BET([
    [`de ${f540} kHz`,`Tu as pris le nombre du cadran pour celui du son. L’oreille s’arrête vers ${kHz(F_AUDITION,0)} : un son de ${f540} kHz ne s’entendrait pas.`],
    ['de quelques centaines de hertz','Oui : le son est celui d’une voix. Le nombre du cadran est autre chose, et la leçon va le chercher.',1],
    ['qui dépend de la distance à la station','Tu as lié la fréquence du son à la distance. En s’éloignant, le son s’affaiblit : sa fréquence ne change pas.']])}},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-f',beat:1,scene:'courbe',set:CB({jeu:'sinus',tit:'Une tension qui se répète',sub:'',sUm:2,sF:SAVF.f,sBase:SAVF.duree/4,sGrad:1,sRep:0,sCote:0}),sujet:'la fréquence d’une tension, d’après sa durée et son nombre d’oscillations',
  text:['Avant de chercher ce que dit le cadran, deux rappels.',`Cette tension fait ${SAVF.N} oscillations en ${ms(SAVF.duree)}. Sa fréquence vaut…`],
  verifie:{...VF([
    [`${fr(SAVF.f/1e3,1)} kHz`,true,`Oui : T = ${ms(SAVF.duree,1)}/${SAVF.N} = ${ms(SAVF.T,2)}, et f = 1/T = ${fr(SAVF.f/1e3,1)} kHz.`],
    [`${fr(SAVF.fMs,1)} Hz`,false,`Tu as écrit T en millisecondes dans 1/T. Convertis avant d’inverser : T = ${sciR(SAVF.T,1)} s.`,'Dans f = 1/T, dans quelle unité faut-il écrire T pour obtenir des hertz ?'],
    [`${fr(SAVF.fInv,0)} Hz`,false,'Tu as divisé le nombre d’oscillations par la durée, et pris ce quotient pour la période. La période est la durée divisée par le nombre d’oscillations.','T est la durée d’une seule oscillation : comment la tirer de la durée totale ?']]),
    reveal:[{p:{sRep:1},d:800}],
    apres:{tex:[[tx`T=\dfrac{${TN(SAVF.duree*1e3,1)}\ \text{ms}}{${SAVF.N}}=${ts(SAVF.T,1)}\ \text{s}`,`T = ${ms(SAVF.duree)}/${SAVF.N} = ${ms(SAVF.T,2)}`],[tx`f=\dfrac{1}{T}=${ts(SAVF.f,1)}\ \text{Hz}`,`f = 1/T = ${sciR(SAVF.f,1)} Hz`]]}}},
{cle:'sav-lc',beat:1,scene:'circuit',set:CI({jeu:'lc',tit:'Un circuit LC',sub:`L = ${fr(SAVLC.L*1e3,0)} mH · C = ${d1(SAVLC.C*1e6)} µF`}),sujet:'la fréquence propre d’un circuit LC',
  text:['Rappel du chapitre RLC : T₀ = 2π√(LC), et N₀ = 1/T₀.','Pour ce circuit, N₀ vaut…'],
  verifie:{...VF([
    [`${sciR(SAVLC.N0,1)} Hz`,true,'Oui : N₀ est l’inverse de T₀, soit 1/(2π√(LC)).'],
    [`${sciR(SAVLC.T0,1)} Hz`,false,'Tu as pris T₀ pour N₀. N₀ = 1/T₀ : c’est l’inverse de la période, pas la période.','N₀ est-elle une durée, ou une fréquence ?'],
    [`${sciR(SAVLC.N0Racine,1)} Hz`,false,'Tu as oublié la racine : N₀ = 1/(2π√(LC)), et non 1/(2πLC).','Dans T₀, la racine porte-t-elle sur LC ?']]),
    apres:{tex:[[tx`N_0=\dfrac{1}{T_0}=\dfrac{1}{2\pi\sqrt{LC}}`,'N₀ = 1/(2π√(LC))'],[tx`N_0=\dfrac{1}{2\pi\sqrt{${ts(SAVLC.L*SAVLC.C,1)}}}\approx ${ts(SAVLC.N0,1)}\ \text{Hz}`,`N₀ ≈ ${sciR(SAVLC.N0,1)} Hz`]]}}},

/* ===== 2. l'anneau de Hertz ===== */
{cle:'hertz-pari',beat:2,scene:'circuit',tag:'Hertz',set:CI({jeu:'hertz',tit:'L’expérience de Hertz',sub:'deux tiges, une bobine, un anneau',et:1}),
  text:['Hertz relie deux tiges de métal à une bobine qui fait jaillir des étincelles entre elles.','Plus loin dans la salle, un anneau de fil, ouvert sur un petit intervalle, n’est relié à rien.'],
  pari:{label:'Dans l’intervalle de l’anneau…',reveal:[{p:{ea:1},d:800}],
    apres:{html:'<p>Quelque chose a traversé la salle sans fil, et apporté assez d’énergie pour une étincelle : une [[ondeem|onde électromagnétique]]. Les tiges sont une [[antenne|antenne]] émettrice, l’anneau une antenne réceptrice.</p>'},
    ...BET([
    ['il ne se passe rien','Tu penses qu’il faut un fil. Aucun fil ne relie l’anneau à la bobine, et pourtant l’anneau reçoit quelque chose.'],
    ['passe un courant, sans étincelle','Tu penses que ce qui arrive ne porte guère d’énergie. Il en porte assez pour faire jaillir une étincelle.'],
    ['jaillit une étincelle','Oui : sans fil, quelque chose a apporté assez d’énergie à l’anneau pour une étincelle.',1]])}},
{cle:'meme-frequence',beat:2,scene:'circuit',set:CI({tit:'Émettre, recevoir',sub:`antenne de la station : ${f540} kHz`,station:1}),sujet:'la fréquence de l’onde et celle de la tension de l’antenne réceptrice',
  text:[`L’antenne de la station est alimentée par une tension sinusoïdale de ${f540} kHz.`],
  pari:{label:'L’onde émise, puis la tension créée dans l’antenne du poste :',reveal:[{p:{freq:1},d:700}],
    apres:{html:'<p>L’onde émise a la fréquence de la tension qui alimente l’antenne ; dans l’antenne réceptrice, elle crée une tension de même fréquence. Une même antenne peut émettre et recevoir : celle d’un téléphone portable fait les deux.</p>'},
    ...VF([
    [`${f540} kHz, puis ${f540} kHz`,true,'Oui : la fréquence ne change pas d’une antenne à l’autre. Seule l’amplitude baisse avec la distance.'],
    [`${f540} kHz, puis moins en s’éloignant`,false,'Tu as pris l’amplitude pour la fréquence. En s’éloignant, l’onde s’affaiblit : son amplitude baisse, pas sa fréquence.','Qu’est-ce qui baisse quand on s’éloigne : l’amplitude ou la fréquence ?'],
    [`${f540} kHz, puis la fréquence propre de l’antenne du poste`,false,'Tu penses que le récepteur impose sa fréquence. C’est l’onde qui impose la sienne : la tension créée a la même fréquence qu’elle.','Qui fixe la fréquence de la tension créée : l’onde reçue, ou l’antenne ?']])}},

/* ===== 3. sans air ===== */
{cle:'vide-pari',beat:3,scene:'circuit',set:CI({jeu:'cloche',tit:'Un téléphone sous cloche',sub:'',air:0}),
  text:['On a pompé l’air de la cloche.','On appelle maintenant le téléphone.'],
  pari:{label:'L’appel…',reveal:[{p:{appel:1},d:1100},{p:{snd:1},d:800}],
    apres:{html:'<p>L’appel arrive : une onde électromagnétique se propage dans le vide. Le son, onde mécanique, ne sort presque plus de la cloche. L’onde a apporté de l’énergie au téléphone, sans transporter de matière.</p>'},
    ...BET([
    ['n’arrive pas au téléphone','Tu penses qu’une onde a besoin d’air pour avancer. Le son en a besoin ; une onde électromagnétique, non.'],
    ['arrive au téléphone, aussitôt','Oui : une onde électromagnétique se propage sans milieu, et rien ne la freine ici.',1],
    ['arrive, mais avec du retard','Tu penses que, sans air, l’onde peine à avancer. Sans milieu, rien ne la freine : elle arrive aussitôt.']])}},
{cle:'celerite-em',beat:3,scene:'circuit',set:CI({jeu:'cloche',tit:'Le trajet de l’appel',sub:`antenne relais à ${fr(D_RELAIS/1e3,1)} km`,air:0,appel:1,relais:1}),sujet:'la durée d’un trajet à la célérité de la lumière',
  text:[`Dans le vide, et presque autant dans l’air, une onde électromagnétique se propage à c = ${c8}.`],
  pari:{label:'Durée du trajet :',reveal:[{p:{dur:1},d:800}],
    apres:{tex:[[tx`t=\dfrac{d}{c}=\dfrac{${ts(D_RELAIS,1)}}{${ts(C_LUM,2)}}=${ts(T_RELAIS,1)}\ \text{s}`,`t = d/c = ${sciR(T_RELAIS,1)} s`]]},
    ...VF([
    [`${sciR(T_RELAIS,1)} s`,true,`Oui : t = d/c, avec d = ${sciR(D_RELAIS,1)} m. L’onde met ${fr(T_RELAIS*1e6,0)} µs.`],
    [`${sciR(T_RELAIS_KM,1)} s`,false,`Tu as gardé ${fr(D_RELAIS/1e3,1)} pour la distance, en kilomètres. Convertis : d = ${sciR(D_RELAIS,1)} m.`,`Dans c = ${c8}, la distance se compte en quelle unité ?`],
    [`${sciR(T_RELAIS_INV,1)} s`,false,'Tu as renversé la relation : c/d est l’inverse d’une durée. La durée est la distance divisée par la célérité.','La durée s’obtient-elle par d/c ou par c/d ? Regarde les unités.']])}},
{cle:'lumiere',beat:3,scene:'courbe',set:CB({jeu:'domaines',tit:'Les ondes électromagnétiques',sub:'axe des fréquences'}),sujet:'la fréquence de la lumière visible, d’après sa longueur d’onde',
  text:['La lumière visible est aussi une onde électromagnétique.',`Dans le vide, ses longueurs d’onde vont de ${fr(LAM_MIN*1e9,0)} à ${fr(LAM_MAX*1e9,0)} nm, et ν = c/λ.`],
  pari:{label:'La lumière visible va de…',reveal:[{p:{vis:1},d:1100}],
    apres:{html:'<p>La lumière n’occupe qu’un domaine étroit des fréquences des ondes électromagnétiques. Les ondes radio sont bien plus bas.</p>'},
    ...VF([
    [`${sciR(NU_MIN,1)} à ${sciR(NU_MAX,1)} Hz`,true,'Oui : ν = c/λ, avec λ en mètres : 800 nm donnent la plus petite fréquence, 400 nm la plus grande.'],
    [`${sciR(NU_MIN_MICRO,1)} à ${sciR(NU_MAX_MICRO,1)} Hz`,false,`Tu as lu les nanomètres comme des micromètres. 1 nm = 10<sup>−9</sup> m : ${fr(LAM_MAX*1e9,0)} nm = ${sciR(LAM_MAX,2)} m.`,'Combien de mètres dans un nanomètre ?'],
    [`${sciR(NU_MIN_PROD,1)} à ${sciR(NU_MAX_PROD,1)} Hz`,false,'Tu as multiplié c par λ. La fréquence est c/λ : une longueur d’onde plus courte donne une fréquence plus haute.','Une longueur d’onde plus courte donne-t-elle une fréquence plus haute, ou plus basse ?']])}},

/* ===== 4. une tension sinusoïdale ===== */
{cle:'sinus',beat:4,scene:'courbe',set:CB({jeu:'sinus',tit:'Une tension rapide',sub:`${fr(SIN.sens,0)} V par division · ${fr(SIN.base*1e3,2)} ms par division`,sUm:SIN.Um,sF:SIN.f,sBase:SIN.base,sGrad:0}),sujet:'l’expression d’une tension sinusoïdale lue sur l’écran',
  text:['Une tension sinusoïdale a trois grandeurs : U_m son amplitude, f sa fréquence, φ sa phase à l’origine.','Ici, φ = 0.'],
  tex:[[tx`u(t)=U_m\cos(2\pi f\,t+\varphi)`,'u(t) = U_m cos(2πft + φ)']],
  pari:{label:'Son expression :',reveal:[{p:{sRep:1,sCote:1},d:900}],
    apres:{html:`<p>f = 1/T = ${sciR(SIN.f,1)} Hz. Pour transporter un message, on fera varier l’une de ces trois grandeurs au rythme du message.</p>`},
    ...VF([
    [`u(t) = ${d1(SIN.Um)} cos(2π·${sciR(SIN.f,1)} <i>t</i>)`,true,`Oui : U_m = ${d1(SIN.Um)} V, et f = 1/T = 1/(${fr(SIN.T*1e3,2)} ms).`],
    [`u(t) = ${d1(SIN.Um)} cos(2π·${sciR(SIN.T,1)} <i>t</i>)`,false,'Tu as écrit la période à la place de la fréquence dans cos(2πft). La fréquence est l’inverse de la période.','Dans cos(2πft), f est-elle la période, ou son inverse ?'],
    [`u(t) = ${d1(SIN.crete)} cos(2π·${sciR(SIN.f,1)} <i>t</i>)`,false,`Tu as lu l’écart crête à crête, ${d1(SIN.crete)} V. L’amplitude U_m est la hauteur au-dessus de l’axe.`,'L’amplitude se mesure-t-elle de l’axe au sommet, ou d’un sommet à l’autre ?']])}},

/* ===== 5. envoyer une voix ===== */
{cle:'melange-pari',beat:5,scene:'courbe',set:SP({mode:'voix',tit:'Deux stations, une antenne',sub:''}),
  text:['Deux stations émettent chacune une voix, directement.','Une voix mêle des sons graves et aigus, de quelques centaines de hertz à quelques kilohertz.','Sur cet axe, une bande montrera les fréquences qu’occupe une voix. Ton antenne reçoit les deux à la fois.'],
  pari:{label:'La voix de la station 1, seule, se retrouve…',reveal:[{p:{bande:1},d:1300},{p:{lien:1},d:700}],
    apres:{html:'<p>Les deux voix occupent les mêmes fréquences : aucun filtre ne les sépare.</p>'},
    ...BET([
    ['en gardant la plus forte','Tu penses qu’on garde la voix la plus forte. Les deux voix arrivent mêlées : la force ne dit pas laquelle est laquelle.'],
    ['en filtrant ses fréquences','Tu penses qu’un filtre sépare les voix. Un filtre garde une bande de fréquences ; ici les deux voix occupent la même.'],
    ['en aucun cas, ici','Oui : les deux voix occupent les mêmes fréquences, aucun filtre ne les sépare.',1]])}},

/* ===== 6. le message et la porteuse ===== */
{cle:'enveloppe-pari',beat:6,scene:'courbe',set:AM({voie:'AB',tr:0,tit:'Le multiplieur',sub:'p(t) sur E₁ · u(t) sur E₂'}),
  text:['Pour ne plus mêler les stations, chacune confie sa voix à une tension de haute fréquence F_p qui lui est propre : sa [[porteuse|porteuse]] p(t), sur E₁.','Sur E₂, le message u(t) = U₀ + s(t), où U₀ est une tension constante, la [[continue|composante continue]].','Le [[multiplieur|multiplieur]] donne u_s(t) = k·p(t)·u(t).'],
  pari:{label:'u_s sera faite…',reveal:[{p:{voie:'S',tr:0},d:60},{p:{tr:1},d:1800},{p:{env:1},d:900}],
    apres:{html:'<p>L’amplitude de u_s suit u(t) : c’est la [[modam|modulation d’amplitude]]. La courbe qui joint les sommets est l’[[enveloppe|enveloppe]] : elle a la forme de s(t).</p>'},
    ...BET([
    ['d’oscillations rapides, plus hautes quand u(t) est grand','Oui : u(t) multiplie p(t), donc elle fixe la hauteur des oscillations.',1],
    ['d’oscillations rapides, plus serrées quand u(t) est grand','Tu as mis l’information dans la fréquence. Ici la fréquence des oscillations reste celle de p(t) : c’est leur hauteur qui change.'],
    ['de la courbe u(t), avec de petites oscillations dessus','Tu as additionné. Le multiplieur multiplie : u(t) devient l’amplitude des oscillations de p(t).']])}},
{cle:'multiplieur',beat:6,scene:'courbe',set:AM({env:1,lab:1,tit:'Le multiplieur',sub:'p(t) = P_m cos(2πF_p t) · s(t) = S_m cos(2πf_s t)'}),sujet:'la mise en facteur de l’expression de u_s',
  text:['On met k·P_m·U₀ en facteur. Quelle est la ligne suivante ?'],
  deriv:[{tex:tx`u_s=k\,p(t)\,u(t)`,alt:'u_s = k p(t) u(t)',r:'le multiplieur'},{tex:tx`u_s=k\,P_m\cos(2\pi F_p t)\,\bigl(U_0+S_m\cos(2\pi f_s t)\bigr)`,alt:'u_s = k P_m cos(2πF_p t) (U₀ + S_m cos(2πf_s t))',r:'on remplace p(t) et u(t)'}],
  pari:{label:'La ligne suivante ?',
    apres:{tex:[[tx`A=k\,P_m\,U_0`,'A = k P_m U₀'],[tx`m=\dfrac{S_m}{U_0}`,'m = S_m/U₀']],html:'<p><i>m</i> est le [[taux|taux de modulation]]. L’amplitude <i>A</i>[1 + <i>m</i> cos(2π f_s t)] = k·P_m·(U₀ + s(t)) est une fonction affine de s(t) : c’est ce que veut dire « moduler en amplitude ». Au bac : « Montrer, en précisant les expressions de A et de m, que… » (2017 N, question 1).</p>'},
    ...VF([
    [`${ik}·P_m·U₀[1 + (S_m/U₀) cos(2π f_s t)] cos(2π F_p t)`,true,'Oui : on divise le crochet par U₀, donc s(t) devient (S_m/U₀) cos(2π f_s t).'],
    [`${ik}·P_m·U₀[1 + (U₀/S_m) cos(2π f_s t)] cos(2π F_p t)`,false,'Tu as renversé le rapport. Mettre U₀ en facteur divise S_m par U₀, pas l’inverse.','En mettant U₀ en facteur, par quoi divise-t-on S_m ?'],
    [`${ik}·P_m·U₀[1 + S_m cos(2π f_s t)] cos(2π F_p t)`,false,'Tu as oublié de diviser S_m par U₀ en mettant U₀ en facteur. Le facteur 1 du crochet vient de U₀/U₀.','Après avoir mis U₀ en facteur, que devient le terme S_m cos(2π f_s t) ?']])}},
{cle:'role-U0',beat:6,scene:'courbe',set:AM({env:1,lab:1,tit:'Pourquoi U₀ ?',sub:''}),sujet:'le rôle de la composante continue U₀',
  text:['L’amplitude de u_s vaut k·P_m·(U₀ + s(t)).','Imagine qu’on supprime U₀.'],
  pari:{label:'Sans U₀, l’enveloppe de u_s…',reveal:[{p:{gh:1},d:500},{p:{U0:0},d:1800}],
    apres:{html:'<p>k·P_m·s(t) serait tantôt positive, tantôt négative ; or une amplitude ne peut pas être négative : l’enveloppe devient |s(t)|, deux fois plus rapide, qui n’a plus la forme de s(t). On ajoute U₀ pour que U₀ + s(t) reste positive : c’est la première étape de la modulation ; la seconde est la multiplication.</p>'},
    ...VF([
    ['prend la forme de |s(t)|',true,'Oui : l’amplitude négative se lit en valeur absolue, donc l’enveloppe est |s(t)|.'],
    ['garde la forme de s(t)',false,'Tu as laissé une amplitude négative. Une amplitude ne peut pas l’être : sa valeur absolue remplace la valeur signée.','Une amplitude peut-elle être négative ?'],
    ['devient plate, nulle',false,'Tu as pensé que, sans U₀, il n’y a plus de signal. Il reste k·P_m·s(t), qui varie : l’enveloppe n’est pas nulle.','Que reste-t-il de l’amplitude quand U₀ disparaît ?']])}},

/* ===== 7. lire l'écran ===== */
{cle:'lire-F',beat:7,scene:'courbe',set:AM({tit:'Deux rythmes sur un écran',sub:`${d1(BASE_T*1e3)} ms par division · ${nOsc} oscillations sur l’écran`}),sujet:'la porteuse et le signal modulant lus sur l’écran',
  text:['Sur cet écran, deux rythmes : la porteuse F_p et le message f_s.'],
  pari:{label:'F_p et f_s valent :',reveal:[{p:{crochet:1},d:1000},{p:{ts:1},d:800}],
    apres:{tex:[[tx`T_p=\dfrac{${TN(DUREE_ECRAN*1e3,1)}\ \text{ms}}{${nOsc}}=${TN(TP*1e3,3)}\ \text{ms}`,`T_p = ${ms(DUREE_ECRAN)}/${nOsc} = ${ms(TP,3)}`],[tx`F_p=\dfrac{1}{T_p}=${TN(FP/1e3,1)}\ \text{kHz}\qquad f_s=\dfrac{1}{T_s}=${TN(FS,0)}\ \text{Hz}`,`F_p = ${Fpk} kHz ; f_s = ${fsH} Hz`]],
      html:`<p>Les oscillations rapides sont celles de la porteuse ; l’enveloppe se répète à la fréquence du message. Dans les sujets : F_p ou f_p pour la porteuse, f_s pour le signal modulant (2017 N, 2023 N) ; on trouve aussi F et f (2025 R). Ici F_p/f_s = ${rFpFs}, réduit pour qu’on voie les oscillations ; à la radio, F_p dépasse cent fois f_s.</p>`},
    ...VF([
    [`F_p = ${Fpk} kHz et f_s = ${fsH} Hz`,true,`Oui : T_p = ${ms(DUREE_ECRAN)}/${nOsc} = ${ms(TP,3)}, et l’enveloppe se répète en ${tdiv} divisions, soit ${ms(TS_)}.`],
    [`F_p = ${fsH} Hz et f_s = ${Fpk} kHz`,false,'Tu as échangé les deux rôles. La porteuse est la plus rapide : c’est elle qui a la plus grande fréquence.','Laquelle des deux se répète le plus souvent sur l’écran ?'],
    [`F_p = ${d1(FP_LU_FAUX/1e3)} kHz et f_s = ${fr(FS_LU_FAUX,0)} Hz`,false,`Tu as compté ${ms(2*BASE_T)} par division : la base de temps est ${ms(BASE_T)} par division.`,'Combien vaut une division, en temps ?']])}},
{cle:'entrees',beat:7,scene:'courbe',set:AM({voie:'A',tit:'Les entrées',sub:`voie A : ${fr(SENS_A,0)} V par division`}),sujet:'U₀ et S_m lus sur la voie qui montre u(t)',
  text:['Au bac, on lit parfois U₀ et S_m sur la voie qui montre u(t) (2021 N).'],
  pari:{label:'U₀ et S_m valent :',reveal:[{p:{cotes:1},d:900}],
    apres:{tex:[[tx`U_0=\dfrac{${TN(U0+SM,1)}+${TN(U0-SM,1)}}{2}=${TN(U0,1)}\ \text{V}`,`U₀ = (${d1(U0+SM)} + ${d1(U0-SM)})/2 = ${d1(U0)} V`],[tx`S_m=\dfrac{${TN(U0+SM,1)}-${TN(U0-SM,1)}}{2}=${TN(SM,1)}\ \text{V}`,`S_m = (${d1(U0+SM)} − ${d1(U0-SM)})/2 = ${d1(SM)} V`]]},
    ...VF([
    [`U₀ = ${d1(U0)} V et S_m = ${d1(SM)} V`,true,'Oui : U₀ est le niveau moyen, S_m la moitié de l’écart entre le plus haut et le plus bas.'],
    [`U₀ = ${d1(U0)} V et S_m = ${d1(2*SM)} V`,false,'Tu as pris l’écart entre le plus haut et le plus bas pour S_m. S_m est la hauteur au-dessus du niveau moyen : la moitié de cet écart.','S_m se mesure-t-elle du niveau moyen au sommet, ou d’un sommet à l’autre ?'],
    [`U₀ = ${d1(2*U0)} V et S_m = ${d1(2*SM)} V`,false,'Tu as lu les extrema sans diviser par 2. Le niveau moyen est la moitié de la somme, et S_m la moitié de l’écart.','Le niveau moyen est-il la somme des extrema, ou sa moitié ?']])}},
{cle:'porteuse-pari',beat:7,scene:'courbe',set:AM({gh:1,tit:'Une autre porteuse',sub:`F_p : ${Fpk} → ${d1(FP_DEMI/1e3)} kHz · u(t) inchangée`}),
  text:['On ne touche pas à u(t). On divise par deux la fréquence de la porteuse.'],
  pari:{label:'L’enveloppe…',reveal:[{p:{Fp:FP_DEMI},d:1900},{p:{env:1},d:800}],
    apres:{html:'<p><b>L’enveloppe n’a pas bougé : le message est dans l’amplitude.</b> La porteuse ne fixe que le nombre d’oscillations sous l’enveloppe.</p>'},
    ...BET([
    ['garde sa forme et sa période','Oui : l’enveloppe vient de u(t), que tu n’as pas touchée. Seules les oscillations deviennent moins nombreuses.',1],
    ['s’étire : sa période double','Tu as lié l’enveloppe à la porteuse. L’enveloppe est celle de u(t) : elle ne dépend pas de la fréquence de la porteuse.'],
    ['se resserre : sa période est divisée par deux','Tu as fait suivre à l’enveloppe un changement de la porteuse. Sa période vient de u(t), pas de la porteuse.']])}},
{cle:'taux',beat:7,scene:'courbe',set:AM({env:1,tit:'Le taux de modulation, lu',sub:`${fr(SENS_B,0)} V par division`}),sujet:'le taux de modulation lu avec U_max et U_min',
  text:['On cherche m sur l’écran, avec U_max et U_min : les niveaux des renflements et des resserrements de l’enveloppe.'],
  deriv:[{tex:tx`U_{\max}=A\,(1+m)`,alt:'U_max = A (1 + m)',r:'au renflement, cos(2π f_s t) = 1',p:{ext:1},d:600},{tex:tx`U_{\min}=A\,(1-m)`,alt:'U_min = A (1 − m)',r:'au resserrement, cos(2π f_s t) = −1'}],
  pari:{label:'m = ?',
    apres:{tex:[[tx`A=\dfrac{U_{\max}+U_{\min}}{2}`,'A = (U_max + U_min)/2']]},
    ...VF([
    ['(U_max − U_min)/(U_max + U_min)',true,'Oui : U_max − U_min = 2Am et U_max + U_min = 2A, donc le rapport vaut m.'],
    ['(U_max − U_min)/U_max',false,'Tu as divisé par U_max seul. Le dénominateur est U_max + U_min, qui vaut 2A.','Que vaut U_max + U_min, en fonction de A ?'],
    ['(U_max + U_min)/(U_max − U_min)',false,'Tu as inversé le rapport. U_max − U_min vaut 2Am et U_max + U_min vaut 2A : c’est la somme qui divise.','Que vaut U_max − U_min, en fonction de A et de m ?']])}},
{cle:'taux-num',beat:7,scene:'courbe',set:AM({env:1,ext:1,tit:'Le taux de modulation, lu',sub:`${fr(SENS_B,0)} V par division · U₀ = ${U0v} V`}),sujet:'A et m lus sur l’écran',
  text:[`Les traits marquent les niveaux des renflements et des resserrements. Lis-les, à ${fr(SENS_B,0)} V par division.`],
  pari:{label:'A et m valent :',reveal:[{p:{vext:1},d:800},{p:{aline:1},d:800}],
    apres:{html:`<p>A = (${Umaxv} + ${Uminv})/2 = ${Av} V, la moitié de U₀ : A = k·P_m·U₀ et ici k·P_m = ${kPm}. Et m = ${Smv}/${U0v} = ${mv} = S_m/U₀.</p>`},
    ...VF([
    [`A = ${Av} V et m = ${mv}`,true,'Oui : A est la moitié de la somme des extrema, et m le rapport de leur écart à leur somme.'],
    [`A = ${U0v} V et m = ${mv}`,false,'Tu as pris A pour U₀. A = k·P_m·U₀ : ici le multiplieur divise par deux, et A se lit sur l’enveloppe.','A se lit-elle sur l’enveloppe, ou sur la tension u(t) ?'],
    [`A = ${U0v} V et m = ${d2(M_FAUX_UMAX)}`,false,'Tu as pris A pour U₀, et divisé par U_max seul pour m. A = (U_max + U_min)/2, et m = (U_max − U_min)/(U_max + U_min).','Comment A et m se calculent-ils avec U_max et U_min ?']])}},

/* ===== 8. on change les réglages ===== */
{cle:'rappel',beat:8,scene:'courbe',set:AM({noir:1,tit:'Rappel',sub:''}),sujet:'le taux de modulation et la fréquence de l’enveloppe',
  text:['Mi-parcours : une pause, puis un rappel.',`Une station émet sur F_p = ${fr(RAP.Fp/1e6,1)} MHz une voix de fréquence f_s = ${fr(RAP.fs/1e3,1)} kHz, avec U₀ = ${d1(RAP.U0)} V et S_m = ${d1(RAP.Sm)} V.`,'Quel est le taux de modulation, et à quelle fréquence l’enveloppe se répète-t-elle ?'],
  verifie:{...VF([
    [`m = ${d2(RAP.m)} ; ${fr(RAP.fs/1e3,1)} kHz`,true,`Oui : m = S_m/U₀ = ${d2(RAP.m)}, et l’enveloppe se répète à la fréquence du message, ${fr(RAP.fs/1e3,1)} kHz.`],
    [`m = ${d2(RAP.m)} ; ${fr(RAP.Fp/1e6,1)} MHz`,false,'Tu as donné à l’enveloppe la fréquence de la porteuse. L’enveloppe suit le message : sa fréquence est f_s.','L’enveloppe se répète-t-elle au rythme de la porteuse, ou à celui du message ?'],
    [`m = ${d1(RAP.mFaux)} ; ${fr(RAP.Fp/1e6,1)} MHz`,false,'Tu as renversé le taux, U₀/S_m, et donné à l’enveloppe la fréquence de la porteuse. m = S_m/U₀ ; l’enveloppe suit le message.','Dans le taux, laquelle des deux tensions divise l’autre ? Et qui donne son rythme à l’enveloppe ?']])}},
{cle:'surmod-pari',beat:8,scene:'courbe',set:AM({env:1,gh:1,tit:'On baisse U₀',sub:`S_m = ${Smv} V · U₀ : ${U0v} → ${d1(U0_SURMOD)} V`}),
  text:[`On garde S_m = ${Smv} V et on baisse la composante continue U₀ de ${U0v} à ${d1(U0_SURMOD)} V.`,'On module donc plus fort.','Les pointillés montrent l’enveloppe actuelle.'],
  pari:{label:`Avec U₀ = ${d1(U0_SURMOD)} V, l’enveloppe…`,reveal:[{p:{U0:U0_FRONTIERE},d:1300},{p:{zero:1},d:600},{p:{att:1},d:600},{p:{U0:U0_SURMOD,zero:0},d:1300},{p:{ghS:1},d:800}],
    apres:{html:'<p><b>L’enveloppe ne reproduit plus s(t) : c’est la [[surmod|surmodulation]].</b> Moduler plus fort n’a pas transmis plus de message : le message reçu serait déformé.</p>'},
    ...BET([
    ['suit s(t), plus marquée encore',`Tu penses qu’en modulant plus fort, on transmet mieux le message. Au creux, U₀ + s(t) vaut ${d1(U0_SURMOD)} − ${d1(SM)} = ${d1(U0_SURMOD-SM)} V : l’amplitude ne peut pas suivre.`],
    ['suit s(t), avec des creux sous zéro','Tu penses qu’une amplitude peut être négative. Une amplitude ne passe pas sous zéro : arrivée à zéro, l’enveloppe se replie.'],
    ['suit s(t) jusqu’à zéro, puis se replie','Oui : U₀ + s(t) devient négative pendant une partie de la période, et l’enveloppe remonte au lieu de descendre.',1]])}},
{cle:'conditions',beat:8,scene:'courbe',set:AM({U0:U0_SURMOD,env:1,gh:1,ghS:1,tit:'Éviter le repli',sub:`S_m = ${Smv} V · U₀ = ${d1(U0_SURMOD)} V`}),sujet:'la condition pour éviter la surmodulation',
  text:['Le repli vient de U₀ + s(t), qui devient négative pendant une partie de la période.',`Une autre station module une voix dont les extrema de s(t) sont séparés de ${d1(U0_COND_FAUX2)} V, avec le même multiplieur.`],
  pari:{label:'Pour cette station, la plus petite valeur de U₀ sans repli :',reveal:[{p:{U0:U0_FRONTIERE},d:1300},{p:{zero:1},d:600},{p:{U0:U0,zero:0},d:1300}],
    apres:{html:'<p>Sans repli : U₀ ≥ S_m, soit m = S_m/U₀ ≤ 1. À m = 1, l’enveloppe touche zéro ; la condition d’une modulation de bonne qualité s’écrit <b>m &lt; 1</b>.</p>'},
    ...VF([
    [`${d1(SM_COND)} V`,true,`Oui : U₀ + s(t) reste positive tant que U₀ ≥ S_m. Pour cette station, U₀ = ${d1(SM_COND)} V est la limite.`],
    [`${d1(U0_COND_FAUX2)} V`,false,'Tu as pris l’écart donné, crête à crête, pour S_m. S_m en est la moitié : U₀ doit compenser la plus grande valeur négative de s(t), soit S_m.','Les extrema de s(t) sont séparés de 2·S_m : que vaut S_m ?'],
    [`${d2(U0_COND_FAUX3)} V`,false,'Tu as comparé U₀ à k·P_m·S_m, une grandeur de sortie. La condition porte sur les entrées : U₀ et S_m.','U₀ et S_m sont-elles des tensions d’entrée ou de sortie du multiplieur ?']])}},
{cle:'F-grand-pari',beat:8,scene:'courbe',set:AM({gh:1,tit:'Une porteuse lente',sub:`f_s = ${fsH} Hz · F_p : ${Fpk} → ${d1(FP_LENT/1e3)} kHz`}),
  text:[`On garde le message et on ralentit la porteuse : ${d1(FP_LENT/1e3)} kHz.`],
  pari:{label:'Les sommets des oscillations…',reveal:[{p:{Fp:FP_LENT},d:2000},{p:{som:1},d:700}],
    apres:{html:`<p>${fr(FP_LENT/FS,0)} oscillations par période du message : les sommets ne dessinent plus s(t). <b>Deuxième condition : F_p ≫ f_s.</b></p>`},
    ...BET([
    ['dessinent toujours la forme de s(t)','Tu penses que l’enveloppe est là quelle que soit la porteuse. Avec si peu de sommets, ils ne la dessinent plus.'],
    ['sont trop peu nombreux pour dessiner s(t)','Oui : les sommets sont sur l’enveloppe, mais trop espacés ; le creux de s(t) tombe entre deux.',1],
    ['dessinent s(t) avec une période plus longue','Tu as lié la période de l’enveloppe à la porteuse. Elle reste celle du message : ce sont les sommets qui manquent.']])}},

/* ===== 9. les fréquences du signal ===== */
{cle:'trois-raies',beat:9,scene:'courbe',set:SP({mode:'am',Fa:FP,fa:FS,tit:'Le spectre',sub:`A = ${Av} V · m = ${mv} · F_p = ${Fpk} kHz · f_s = ${fsH} Hz`}),sujet:'les fréquences présentes dans u_s',
  text:['Le [[spectre|spectre de fréquences]] d’un signal montre les sinusoïdes qui le composent : leur fréquence et leur amplitude.','Outil de maths : cos a · cos b = ½[cos(a − b) + cos(a + b)].'],
  deriv:[{tex:tx`u_s=A\cos(2\pi F_p t)+A\,m\cos(2\pi f_s t)\cos(2\pi F_p t)`,alt:'u_s = A cos(2πF_p t) + A m cos(2πf_s t) cos(2πF_p t)',r:'on développe'}],
  pari:{label:'Les fréquences présentes dans u_s :',reveal:[{p:{raies:1},d:1200},{p:{noms:1},d:700}],
    apres:{tex:[[tx`A\,m\cos(2\pi f_s t)\cos(2\pi F_p t)`,'A m cos(2πf_s t) cos(2πF_p t)'],[tx`=\dfrac{A\,m}{2}\cos 2\pi(F_p-f_s)t`,'= (A m/2) cos 2π(F_p − f_s)t'],[tx`\quad+\dfrac{A\,m}{2}\cos 2\pi(F_p+f_s)t`,'+ (A m/2) cos 2π(F_p + f_s)t']],
      html:'<p>Hauteur A au centre, A·m/2 de chaque côté. Au bac : « Représenter l’allure du spectre de fréquences » (2023 N, 3-3).</p>'},
    ...VF([
    ['F_p − f_s, F_p et F_p + f_s',true,'Oui : u_s contient la porteuse et deux raies latérales, à F_p − f_s et F_p + f_s.'],
    ['f_s et F_p',false,'Tu as cru que le message garde sa fréquence f_s dans u_s. La multiplication par la porteuse la déplace autour de F_p.','Le produit des deux cosinus contient-il encore une raie à f_s ?'],
    ['F_p et F_p + f_s',false,'Tu as oublié un côté. La somme et la différence des fréquences donnent deux raies latérales, F_p − f_s et F_p + f_s.','cos a · cos b contient cos(a − b) et cos(a + b) : combien de raies latérales ?']])}},
{cle:'spectre-pari',beat:9,scene:'courbe',set:SP({mode:'am',Fa:FP,fa:FS,raies:1,tit:'Le spectre',sub:`f_s : ${fsH} Hz → ${d1(FS_SPECTRE/1e3)} kHz`}),
  text:[`La voix monte : f_s passe de ${fsH} Hz à ${d1(FS_SPECTRE/1e3)} kHz.`],
  pari:{label:'Des trois raies…',reveal:[{p:{fa:FS_SPECTRE},d:1800},{p:{noms:1},d:700}],
    apres:{html:'<p>Le signal occupe une bande de F_p − f_s à F_p + f_s : sa largeur est 2f_s.</p>'},
    ...BET([
    ['celle du milieu glisse ; les deux autres la suivent','Tu as fait suivre toute la figure à f_s. La raie centrale est la porteuse : elle ne bouge pas quand le message change.'],
    ['celle du milieu reste ; les deux autres s’écartent','Oui : la porteuse reste en F_p, et les raies latérales s’écartent de f_s de chaque côté.',1],
    ['celle du milieu glisse ; les deux autres s’écartent','Tu as lié la raie centrale à f_s. Elle est à F_p, que le message ne change pas.']])}},
{cle:'stations',beat:9,scene:'courbe',set:SP({mode:'bandes',raies:1,tit:'Deux stations voisines',sub:`F_p1 = ${fr(F1_STATION/1e3,0)} kHz · F_p2 = ${fr(F2_STATION/1e3,0)} kHz`}),sujet:'la plus grande fréquence de voix de deux stations voisines',
  text:['Chaque station occupe de F_p − f_s à F_p + f_s.','Leurs bandes ne doivent pas se recouvrir.','La plus grande fréquence f_s de la voix est :'],
  pari:{reveal:[{p:{bande:1},d:1300},{p:{lien:1},d:600}],
    apres:{tex:[[tx`F_{p1}+f_s\le F_{p2}-f_s`,'F_p1 + f_s ≤ F_p2 − f_s'],[tx`f_s\le\dfrac{F_{p2}-F_{p1}}{2}`,'f_s ≤ (F_p2 − F_p1)/2']],html:'<p>Chaque station a sa porteuse : leurs spectres se rangent côte à côte, là où les deux voix de « Envoyer une voix » se recouvraient.</p>'},
    ...VF([
    [`${d1(FS_MAX_STATIONS/1e3)} kHz`,true,'Oui : les deux bandes se touchent au milieu des porteuses, et chacune s’étend de f_s de chaque côté.'],
    [`${d1(2*FS_MAX_STATIONS/1e3)} kHz`,false,'Tu as compté un seul côté de chaque bande. Les deux bandes se partagent l’écart des porteuses : chacune en prend la moitié.','Chaque bande s’étend-elle d’un seul côté de sa porteuse ?'],
    [`${fr(4*FS_MAX_STATIONS/1e3,0)} kHz`,false,'Tu as mis le facteur 2 du mauvais côté. f_s est plus petite que l’écart des porteuses, pas plus grande.','f_s doit-elle être plus petite ou plus grande que l’écart des porteuses ?']])}},

/* ===== 10. choisir la station ===== */
{cle:'bouchon-pari',beat:10,scene:'courbe',set:SP({mode:'stations',raies:1,coin:1,tit:'Le circuit bouchon',sub:'trois stations reçues'}),
  text:['L’antenne reçoit toutes les stations.',`On la relie à un circuit LC parallèle, le [[bouchon|circuit bouchon]], dont la fréquence propre est N₀ = ${f540} kHz.`,'On regarde la tension à ses bornes.'],
  pari:{label:'Aux bornes du circuit, il reste surtout…',reveal:[{p:{bouchon:1},d:1500}],
    apres:{html:'<p>Le circuit bouchon garde la station dont la porteuse a sa fréquence propre, même si une autre est plus forte : c’est le circuit d’accord. Pour changer de station, on change C.</p>'},
    ...BET([
    [`la station de ${f540} kHz`,'Oui : le circuit ne garde que les tensions de fréquence voisine de sa fréquence propre, quelle que soit leur hauteur.',1],
    [`la station de ${fr(STATIONS[0].F/1e3,0)} kHz`,'Tu penses que le circuit garde la plus forte. Il choisit par la fréquence : sa fréquence propre, pas la hauteur.'],
    ['les trois stations, comme reçues','Tu penses qu’un circuit ne trie pas. Le circuit bouchon trie : il garde la fréquence de sa fréquence propre.']])}},
{cle:'accord',beat:10,scene:'courbe',set:SP({mode:'accord',raies:1,coin:1,bouchon:1,tit:'Accorder',sub:`L = ${d2(L_ACCORD*1e3)} mH · N₀ = ${f540} kHz`}),sujet:'la capacité qui accorde un circuit bouchon',
  text:[`Pour capter la station de ${f540} kHz, on règle C. On prend π² = ${fr(PI2,0)}, comme les sujets qui le donnent.`],
  deriv:[{tex:tx`N_0=\dfrac{1}{2\pi\sqrt{LC}}`,alt:'N₀ = 1/(2π√(LC))',r:'chapitre RLC'},{tex:tx`N_0^{2}=\dfrac{1}{4\pi^{2}LC}`,alt:'N₀² = 1/(4π²LC)',r:'on élève au carré'}],
  pari:{label:'C = ?',
    apres:{tex:[[tx`C=\dfrac{1}{4\pi^{2}L\,N_0^{2}}=\dfrac{1}{40\times${TN(L_ACCORD*1e3,2)}\times10^{-3}\times(${ts(N0_BOUCHON,1)})^{2}}`,`C = 1/(40 × ${d2(L_ACCORD*1e3)} × 10⁻³ × (${sciR(N0_BOUCHON,1)})²)`],[tx`C\approx ${ts(C_ACCORD,1)}\ \text{F}`,`C ≈ ${sciR(C_ACCORD,1)} F`]]},
    ...VF([
    ['1/(4π²·L·N₀²)',true,'Oui : on isole C dans N₀² = 1/(4π²LC), donc C = 1/(4π²L·N₀²).'],
    ['4π²·L·N₀²',false,'Tu as laissé C au dénominateur de N₀² = 1/(4π²LC) sans le passer de l’autre côté : C = 1/(4π²L·N₀²), pas le produit.','En isolant C dans N₀² = 1/(4π²LC), C reste-t-il au dénominateur ?'],
    ['1/(2π·L·N₀²)',false,'Tu as gardé 2π au lieu de 4π² : en élevant au carré, 2π devient 4π², et N₀ devient N₀².','Quand on élève 1/(2π√(LC)) au carré, que devient 2π ?']])}},

/* ===== 11. retrouver le message ===== */
{cle:'diode',beat:11,scene:'courbe',set:DT({capa:0,tit:'La diode',sub:''}),sujet:'ce que fait une diode à la tension modulée',
  text:['[[demod|Démoduler]], c’est retrouver s(t) à partir de u_s.','Une [[diode|diode]] ne laisse passer le courant que dans le sens de sa pointe.'],
  pari:{label:'Aux bornes de R, on voit…',reveal:[{p:{diode:1},d:1400}],
    apres:{html:'<p>La diode garde les alternances positives : leurs sommets dessinent l’enveloppe du haut.</p>'},
    ...VF([
    ['les alternances positives seules',true,'Oui : la diode conduit quand u_s est positive et bloque quand elle est négative.'],
    ['les alternances négatives seules',false,'Tu as pris le sens de la diode à l’envers. La pointe du triangle est tournée vers R : le courant va dans ce sens, quand u_s est positive.','Dans quel sens la pointe du triangle laisse-t-elle passer le courant ?'],
    ['u_s entière, inchangée',false,'Tu as ignoré la diode. Elle bloque le courant dans un sens : la moitié des alternances ne passe pas.','Une diode laisse-t-elle passer le courant dans les deux sens ?']])}},
{cle:'condensateur',beat:11,scene:'courbe',set:DT({diode:1,R:R_COND,tit:'La diode et le condensateur',sub:`C = ${fr(C_DET*1e9,0)} nF`}),sujet:'la décharge du condensateur du détecteur',
  text:['À chaque sommet, la diode conduit et C se charge.','Juste après, la tension d’entrée redescend sous celle de C.'],
  pari:{label:'Entre deux sommets, C…',reveal:[{p:{uc:1},d:1700}],
    apres:{html:'<p>La diode est alors bloquée : C ne peut se décharger que dans R. Charge rapide aux sommets, décharge lente dans R, avec la constante de temps <i>τ</i> = <i>RC</i> du chapitre RC. Diode, R et C forment le [[detecteur|détecteur d’enveloppe]].</p>'},
    ...VF([
    ['se décharge dans R',true,'Oui : la diode est bloquée, donc la seule voie de décharge est R.'],
    ['se décharge à travers la diode',false,'Tu as fait conduire la diode dans le mauvais sens. Quand la tension d’entrée est plus basse que celle de C, la diode est bloquée.','La diode laisse-t-elle repartir le courant de C vers l’entrée ?'],
    ['garde toute sa charge',false,'Tu as oublié R, branchée en parallèle sur C. C se décharge dans R tant qu’elle est plus haute que la tension d’entrée.','Quel chemin le courant de C peut-il prendre quand la diode est bloquée ?']])}},
{cle:'rc-pari',beat:11,scene:'courbe',set:DT({diode:1,uc:0,R:R_PARI,denv:1,rup:1,tit:`R = ${fr(R_PARI/1e3,0)} kΩ`,sub:`C = ${fr(C_DET*1e9,0)} nF · T_s = ${Tsms} ms`}),
  text:[`On prend R = ${fr(R_PARI/1e3,0)} kΩ et C = ${fr(C_DET*1e9,0)} nF.`,`Le message a pour période T_s = ${Tsms} ms.`],
  pari:{label:'La tension aux bornes de C…',reveal:[{p:{uc:1,lect:1},d:2000}],
    apres:{html:`<p><i>τ</i> = ${ms(TAU_PARI)}, autant que T_s : le condensateur n’a pas le temps de suivre la descente de l’enveloppe.</p>`},
    ...BET([
    ['suit l’enveloppe, en plus lisse','Tu penses que plus lent veut dire mieux. Ici le condensateur se décharge si lentement qu’il ne suit plus la descente de l’enveloppe.'],
    ['suit chaque oscillation rapide','Tu as pris le condensateur pour trop rapide. Avec cette résistance, il se décharge lentement : il ne suit pas la porteuse.'],
    ['reste haute et rate les creux','Oui : τ est aussi grand que T_s, donc C n’a pas le temps de se décharger jusqu’aux creux de l’enveloppe.',1]])}},
{cle:'rc-glisse',beat:11,scene:'courbe',set:DT({diode:1,uc:1,R:CRANS_R[I_CRAN_CONT],denv:1,rup:1,lect:1,tit:'Choisir R',sub:`C = ${fr(C_DET*1e9,0)} nF`}),ctl:'R',sujet:'l’effet de R sur le détecteur d’enveloppe',
  text:['Change R et regarde u_C.'],needLabel:'Essaie les extrêmes'},
{cle:'rc-condition',beat:11,scene:'courbe',set:DT({diode:1,uc:1,R:R_COND,denv:1,rup:1,lect:0,tit:'La condition',sub:''}),sujet:'la condition d’un détecteur d’enveloppe de bonne qualité',
  text:[`Au cran ${fr(R_COND/1e3,1)} kΩ, u_C suit l’enveloppe.`],
  pari:{label:'Une détection de bonne qualité demande :',reveal:[{p:{lect:1,sub:sx(`T_p = ${Tpms} ms · T_s = ${Tsms} ms`)},d:900}],
    apres:{tex:[[tx`T_p\ll\tau=RC<T_s`,'T_p ≪ τ = RC < T_s']],html:`<p>On écrit aussi T_p ≪ <i>τ</i> ≪ T_s. Ici ${Tpms} ms &lt; ${ms(TAU_COND,2)} &lt; ${Tsms} ms : un facteur ${fr(RAPPORT_TP,0)} d’un côté, ${fr(RAPPORT_TS,0)} de l’autre. C’est une concession de l’écran : avec F_p/f_s réduit à ${rFpFs}, la fenêtre est trop étroite pour un vrai « ≪ ». À la radio, T_s dépasse T_p plus de cent fois, et <i>τ</i> peut dépasser T_p de beaucoup en restant sous T_s : cette fenêtre n’existe que si F_p ≫ f_s.</p>`},
    ...VF([
    ['T_p ≪ τ < T_s',true,'Oui : τ assez long pour ne pas suivre la porteuse, assez court pour suivre l’enveloppe.'],
    ['τ ≪ T_p < T_s',false,'Tu as inversé la condition : un τ plus court que T_p suivrait la porteuse, pas l’enveloppe.','Un condensateur qui se décharge très vite suit-il la porteuse ou l’enveloppe ?'],
    ['T_p < T_s ≪ τ',false,'Tu penses que plus grand est mieux. Un τ bien plus long que T_s rate les creux de l’enveloppe.','Un τ très long laisse-t-il à u_C le temps de descendre avec l’enveloppe ?']])}},
{cle:'continue-pari',beat:11,scene:'courbe',set:DT({diode:1,uc:1,R:R_COND,hp:1,rup:1,tit:'Après le détecteur',sub:`R = ${fr(R_COND/1e3,1)} kΩ`}),
  text:['u_C a la forme de s(t).','On ajoute un condensateur C₂ en série, puis une résistance R₂.'],
  pari:{label:'En sortie, on obtient…',reveal:[{p:{sortie:1},d:1700}],
    apres:{html:'<p>Le condensateur en série ne bloque que la partie constante : ce [[passehaut|filtre passe-haut]] ôte la composante continue, et laisse passer ce qui varie. Il reste le message, prêt pour l’amplificateur et le haut-parleur.</p>'},
    ...BET([
    ['la même forme, centrée sur zéro','Oui : le condensateur en série arrête la partie constante et laisse passer ce qui varie.',1],
    ['une tension nulle : C₂ bloque tout','Tu as vu C₂ comme un interrupteur ouvert, comme en régime permanent. Une tension qui varie traverse le condensateur : seule la partie constante est arrêtée.'],
    [`la seule valeur moyenne, environ ${fr(MOYENNE_UC,0)} V`,'Tu as confondu le filtre avec celui qui garde la continue. Ici C₂ fait l’inverse : il arrête la valeur moyenne.']])}},

/* ===== 12. le récepteur entier ===== */
{cle:'etages',beat:12,scene:'circuit',set:CI({jeu:'recepteur',tit:'Trois étages',sub:''}),sujet:'le rôle de chaque étage d’un récepteur',
  text:['Un récepteur radio, dessiné comme dans un sujet de bac.','Chaque étage joue un rôle dans la réception.'],
  pari:{label:'Rôles de X, Y, Z :',reveal:[{p:{noms:1},d:1000}],
    apres:{html:'<p>Y et Z font la démodulation. Trois filtres : le circuit bouchon garde une bande de fréquences, le détecteur garde l’enveloppe, le condensateur en série ôte la continue.</p>'},
    ...VF([
    ['sélectionner, détecter l’enveloppe, ôter la continue',true,'Oui : on choisit la station, on suit l’enveloppe, puis on ôte la composante continue.'],
    ['sélectionner, ôter la continue, détecter l’enveloppe',false,'Tu as échangé Y et Z. La diode et le condensateur détectent l’enveloppe d’abord ; le condensateur en série ôte la continue ensuite.','Quel étage contient la diode, et que fait-il ?'],
    ['détecter l’enveloppe, ôter la continue, sélectionner',false,'Tu as mis la réception à l’envers. On sélectionne la station avant de démoduler : X est le circuit bouchon.','Que fait le circuit bouchon, et à quel étage est-il ?']])}},
{cle:'chaine',beat:12,scene:'circuit',set:CI({ch:1,tit:'De la voix à l’oreille',sub:''}),sujet:'l’ordre des opérations de l’émission à la réception',
  text:['Six cases mènent de la voix au son du haut-parleur.'],
  pari:{label:'Dans l’ordre :',reveal:[{p:{chn:6},d:2600}],
    apres:{html:'<p>À l’émission : le micro capte la voix, la modulation la confie à la porteuse, l’antenne émet. À la réception : l’accord sélectionne, la détection démodule, le haut-parleur rend le son.</p>'},
    ...VF([
    ['micro, modulation, antenne, accord, détection, haut-parleur',true,'Oui : on module avant d’émettre, et on sélectionne avant de démoduler.'],
    ['micro, antenne, modulation, accord, détection, haut-parleur',false,'Tu as placé la modulation après l’antenne. On module avant d’émettre : l’antenne émet déjà l’onde modulée.','L’antenne émet-elle la voix seule, ou l’onde déjà modulée ?'],
    ['micro, antenne, modulation, détection, accord, haut-parleur',false,'Tu as aussi échangé l’accord et la détection. On sélectionne la station avant de démoduler.','Peut-on démoduler avant d’avoir choisi la station ?']])}},

/* ===== 13. retour à l'énigme ===== */
{cle:'retour',beat:13,scene:'circuit',set:CI({ouv:1,sigs:1,tit:'Le même poste, ouvert',sub:`réglé sur ${f540} kHz`}),
  text:()=>[rappelCadran(),`${f540} kHz est la fréquence de la porteuse de la station. La voix est dans son amplitude.`,`Le circuit d’accord garde ${f540} kHz parmi toutes les ondes reçues ; la diode et le condensateur suivent l’enveloppe ; le condensateur en série ôte la composante continue.`,{t:'La porteuse transporte, l’amplitude porte le message.',fort:true}]},

/* ===== 14. au bac ===== */
{cle:'bac',beat:14,scene:'courbe',set:BAC({tit:'Sujet 2023 N, Ex. 3, §3',sub:'figure 5'}),sujet:'le premier geste devant un oscillogramme sans valeurs chiffrées',
  text:['Bac PC 2023, session normale, exercice 3, §3 : la question 3-1 (0,5 pt) porte sur la figure 5.'],
  html:()=>copie('« La courbe de la figure 5 représente l’évolution temporelle de la tension u(t) associée à un signal modulé en amplitude. L’expression mathématique de u(t) est de la forme : u(t) = <i>A</i>(1 + <i>m</i>.cos(2π f_s.<i>t</i>)).cos(2π f_p.<i>t</i>) avec <i>A</i> est une constante, <i>m</i> est le taux de modulation, f_s et f_p sont respectivement les fréquences du signal modulant et de la porteuse. »','« 3-1. (0,5) Choisir la bonne proposition : »'),
  pari:{label:'Pour 3-1, premier geste :',reveal:[{p:{etal:1},d:900}],
    apres:{html:`<p>Chaque flèche du repère couvre une division : 1 division = ${fr(S23.divT*1e3,0)} ms en temps, ${fr(S23.divV,0)} V en tension.</p>`},
    ...VF([
    ['lire l’échelle du repère, 1 ms et 2 V par division',true,'Oui : les flèches « 2V » et « 1 ms » couvrent chacune une division. Elles donnent l’échelle, pas une période.'],
    ['lire T_s = 1 ms sur la flèche « 1 ms »',false,'Tu as pris l’étalonnage pour une période. La flèche ne couvre qu’une division : elle donne l’échelle.','La flèche couvre une seule division : elle donne l’échelle.'],
    ['lire f_s et f_p dans l’expression de u(t)',false,'Tu as cherché dans l’énoncé ce qui se lit sur la figure. L’expression ne contient aucune valeur : tout se lit sur la figure.','L’expression de u(t) contient-elle des valeurs numériques ?']])}},
{cle:'bac-ed',beat:14,scene:'courbe',set:BAC({etal:1,tit:'Sujet 2023 N, Ex. 3, §3',sub:'figure 5'}),
  text:['Les trois questions suivantes valent 0,5 point chacune.','La question 3-2-b n’est pas traitée ici.','« 3-2. Répondre par vrai ou faux en justifiant : a- (0,5) Le taux de modulation est <i>m</i> = 0,4. »','« 3-3. (0,5) Représenter l’allure du spectre de fréquences du signal modulé u(t) sans respect d’échelle très précise. »'],
  deriv:[
    {tex:tx`1\ \text{division}=${TN(S23.divT*1e3,0)}\ \text{ms}=${S23.divV}\ \text{V}`,alt:`1 division = ${fr(S23.divT*1e3,0)} ms = ${S23.divV} V`,r:'le repère couvre une division, ce n’est pas une période',p:{etal:1}},
    {tex:tx`T_s=${S23.Ts/S23.divT}\times 1\ \text{ms}=${TN(S23.Ts*1e3,0)}\ \text{ms}\ ;\ f_s=\dfrac{1}{T_s}=${TN(S23.fs,0)}\ \text{Hz}`,alt:`T_s = ${fr(S23.Ts*1e3,0)} ms ; f_s = ${fr(S23.fs,0)} Hz`,r:'d’un renflement au suivant : d’un renflement au resserrement, ce n’est qu’une demi-période',p:{rep:1}},
    {tex:tx`T_p=\dfrac{1\ \text{ms}}{${S23.nOscDiv}}=${TN(S23.Tp*1e3,2)}\ \text{ms}\ ;\ f_p=${TN(S23.fp/1e3,0)}\ \text{kHz}`,alt:`T_p = ${fr(S23.Tp*1e3,2)} ms ; f_p = ${fr(S23.fp/1e3,0)} kHz`,r:`3-1 : ${fr(S23.nOscDiv,0)} oscillations rapides sur une division : f_p = ${fr(S23.fp/1e3,0)} kHz pour la porteuse, f_s = ${fr(S23.fs,0)} Hz pour le signal modulant`,p:{rep:2}},
    {tex:tx`m=\dfrac{${S23.Umax}-${S23.Umin}}{${S23.Umax}+${S23.Umin}}=${TN(S23.m,1)}`,alt:`m = (${S23.Umax} − ${S23.Umin})/(${S23.Umax} + ${S23.Umin}) = ${fr(S23.m,1)}`,r:`3-2-a : U_max = ${fr(S23.Umax/S23.divV,0)} × ${fr(S23.divV,0)} V et U_min = ${fr(S23.Umin/S23.divV,0)} × ${fr(S23.divV,0)} V ; m n’est pas 0,4 : faux`,p:{bext:1}},
    {tex:tx`A=\dfrac{${S23.Umax}+${S23.Umin}}{2}=${S23.A}\ \text{V}\ ;\ \dfrac{A\,m}{2}=${S23.lat}\ \text{V}`,alt:`A = ${S23.A} V ; A·m/2 = ${S23.lat} V`,r:`3-3 : trois raies à ${fr((S23.fp-S23.fs)/1e3,1)}, ${fr(S23.fp/1e3,1)} et ${fr((S23.fp+S23.fs)/1e3,1)} kHz, A au centre`,p:{braies:1}}]},
{cle:'bac2-role',beat:14,scene:'circuit',set:CI({jeu:'bac25n',etg:2,tit:'Sujet 2025 N, Ex. 3, partie 3',sub:`f_p = ${fr(S25.fp/1e3,0)} kHz · L = ${fr(S25.L*1e3,0)} mH`}),sujet:'le rôle de l’étage 2 d’une chaîne de réception',
  text:['Bac PC 2025, session normale, exercice 3, partie 3. Question 3-1 (0,25 pt) : « Quel est le rôle de l’étage 2 ? »'],
  html:()=>copie('« On utilise une chaine électronique simplifiée représentée sur la figure 4 pour sélectionner et démoduler une onde électromagnétique modulée en amplitude. »'),
  pari:{label:'3-1, rôle de l’étage 2 :',
    apres:{html:'<p>Barème imprimé : 0,25 point.</p>'},
    ...VF([
    ['démoduler : garder l’enveloppe, sans sa composante continue',true,'Oui : la diode, le condensateur C₀ et la résistance détectent l’enveloppe, et C₂ en série ôte la composante continue.'],
    ['sélectionner : garder l’onde de fréquence f_p',false,'Tu as pris l’étage 2 pour le circuit d’accord. Le circuit bouchon est dans l’étage 1 : l’étage 2 contient la diode.','Où est la bobine en parallèle avec le condensateur variable, dans le schéma ?'],
    ['moduler : multiplier le signal par la porteuse',false,'Tu as pris la réception pour l’émission. Il n’y a pas de multiplieur ici : la diode et les condensateurs démodulent.','Un multiplieur « X » figure-t-il dans le schéma de l’étage 2 ?']])}},
{cle:'bac2-c1',beat:14,scene:'circuit',set:CI({jeu:'bac25n',etg:1,tit:'Sujet 2025 N, Ex. 3, partie 3',sub:`f_p = ${fr(S25.fp/1e3,0)} kHz · L = ${fr(S25.L*1e3,0)} mH`}),sujet:'la capacité qui accorde le circuit de l’étage 1',
  text:['Question 3-2 (0,75 pt) : « Trouver la valeur C₁ à laquelle il faut ajuster la capacité C pour capter le signal modulé de fréquence f_p = 162 kHz sachant que L = 2 mH (on prend π² = 10). »'],
  html:()=>copie('« Dans cette chaine on utilise une diode D considérée idéale, la bobine (b) (supposée aussi idéale) et le condensateur de capacité C₀ précédemment utilisé. »'),
  deriv:[{tex:tx`C_1=\dfrac{1}{4\pi^{2}L\,f_p^{2}}`,alt:'C₁ = 1/(4π² L f_p²)',r:'l’accord : N₀ = f_p, comme pour le circuit bouchon'}],
  pari:{label:'C₁ = ?',
    apres:{tex:[[tx`C_1=\dfrac{1}{40\times ${TN(S25.L*1e3,0)}\times10^{-3}\times(${ts(S25.fp,2)})^{2}}`,`C₁ = 1/(40 × ${fr(S25.L*1e3,0)} × 10⁻³ × (${sciR(S25.fp,2)})²)`],[tx`C_1\approx ${ts(S25.C1,1)}\ \text{F}`,`C₁ ≈ ${sciR(S25.C1,1)} F`]]},
    ...VF([
    [`${sciR(S25.C1,1)} F`,true,`Oui : C₁ = 1/(4π²L·f_p²), avec π² = ${fr(PI2,0)}, L = ${fr(S25.L*1e3,0)} mH et f_p = ${fr(S25.fp/1e3,0)} kHz.`],
    [`${sciR(S25.C1Faux1,1)} F`,false,'Tu as oublié 4π² dans le dénominateur : avec π² = 10, c’est un facteur 40.','Le dénominateur de C₁ contient-il 4π² ?'],
    [`${sciR(S25.C1Faux2,1)} F`,false,'Tu as laissé f_p à la puissance 1. Dans N₀² = 1/(4π²LC), la fréquence est au carré.','La fréquence est-elle au carré dans la formule de C ?']])}},
{cle:'bac2-rc',beat:14,scene:'circuit',set:CI({jeu:'bac25n',etg:2,tit:'Sujet 2025 N, Ex. 3, partie 3',sub:`f_p = ${fr(S25.fp/1e3,0)} kHz · f_s = ${fr(S25.fs/1e3,0)} kHz · R₀ = ${fr(S25.R0/1e3,1)} kΩ · C₀ = ${fr(S25.C0*1e6,0)} µF`}),sujet:'la qualité du détecteur d’enveloppe du sujet 2025',
  text:['Question 3-3 (0,5 pt) : « La fréquence du signal modulant est f_s = 5 kHz. Si on ajuste R à la valeur R₀ = 1,5 kΩ, aura-t-on une démodulation de bonne qualité ? Justifier. »',`C₀ = ${fr(S25.C0*1e6,0)} µF vient de la partie 1 du même sujet.`],
  deriv:[{tex:tx`\tau=R_0C_0=${TN(S25.R0/1e3,1)}\times10^{3}\times 1\times10^{-6}=${ts(S25.tau,1)}\ \text{s}`,alt:`τ = R₀C₀ = ${sciR(S25.tau,1)} s`,r:'la constante de temps du détecteur'},
    {tex:tx`T_p=\dfrac{1}{f_p}=\dfrac{1}{${ts(S25.fp,2)}}\approx ${ts(S25.Tp,1)}\ \text{s}\ ;\ \tau\gg T_p`,alt:`T_p = 1/f_p ≈ ${sciR(S25.Tp,1)} s, donc τ ≫ T_p`,r:'première moitié de la condition'}],
  pari:{label:'Troisième ligne : T_s et la conclusion.',
    apres:{tex:[[tx`T_s=\dfrac{1}{f_s}=${ts(S25.Ts,1)}\ \text{s}`,`T_s = 1/f_s = ${sciR(S25.Ts,1)} s`],[tx`T_p\ll\tau\ \text{mais}\ \tau>T_s`,'T_p ≪ τ, mais τ > T_s']],html:'<p>La condition T_p ≪ τ &lt; T_s n’est pas remplie : réponse « non », justifiée par la comparaison chiffrée. Barème imprimé : 0,5 point.</p>'},
    ...VF([
    [`T_s = ${sciR(S25.Ts,1)} s ; non : τ dépasse T_s`,true,`Oui : T_s = 1/(${fr(S25.fs/1e3,0)} × 10<sup>3</sup>) = ${ms(S25.Ts,2)}, et τ = ${ms(S25.tau,1)} la dépasse. u_C ne redescend pas avec l’enveloppe.`],
    [`T_s = ${fr(S25.TsFaux,1)} s ; oui : τ reste sous T_s`,false,`Tu as gardé ${fr(S25.fs/1e3,0)} au lieu de ${fr(S25.fs/1e3,0)} × 10<sup>3</sup> Hz : f_s est en kilohertz.`,'Écris f_s en hertz avant d’inverser.'],
    [`T_s = ${sciR(S25.Ts,1)} s ; oui : τ ≫ T_p suffit`,false,'Tu n’as vérifié qu’une moitié de la condition. τ doit aussi rester plus petit que T_s.','Compare aussi τ et T_s.']])}},
{cle:'bac-redige',beat:14,scene:'circuit',set:CI({jeu:'recepteur',tit:'Sujet 2010 N, question 2-2',sub:`f = ${fr(S10.f/1e3,0)} kHz · L = ${fr(S10.L*1e3,1)} mH`}),sujet:'rédiger une vérification : la station est-elle dans la plage du circuit d’accord ?',
  text:[`Bac PC 2010, session normale, une question neuve. Un montage à trois étages doit recevoir une émission de fréquence f = ${fr(S10.f/1e3,0)} kHz.`,
    `L’étage X : une bobine, L = ${fr(S10.L*1e3,1)} mH, et un condensateur de capacité C ajustable entre C₁ = ${fr(S10.C1*1e12,1)} pF et C₂ = ${fr(S10.C2*1e12,1)} pF.`,
    '« S’assurer que l’étage X permet la sélection de l’émission désirée. »'],
  redige:{sur:1,consigne:'Prends une feuille. Écris ta réponse comme au bac : l’expression littérale d’abord, puis la valeur. Ensuite, on compare.',
    indices:['« S’assurer », c’est calculer puis comparer. Quelle condition lie la fréquence propre de l’étage X et f ?','Isole C dans f = 1/(2π√(LC)), convertis en unités SI, puis compare à C₁ et C₂.'],
    lignes:[
      {t:'J’ai écrit la condition d’accord : la fréquence propre de X égale <i>f</i>, soit <i>f</i>~=~1/(2π√(<i>LC</i>)).',p:0.25},
      {t:'J’ai l’expression littérale : <i>C</i>~=~1/(4π²·<i>L</i>·<i>f</i>²).',p:0.25},
      {t:`J’ai la valeur avec son unité : <i>C</i>~≈~${sciR(S10.C,1)}~F, soit environ ${fr(S10.C*1e12,0)}~pF.`,p:0.25},
      {t:'J’ai comparé et conclu : C₁~<~<i>C</i>~<~C₂, donc l’étage X peut sélectionner l’émission.',p:0.25}],
    note:`Le sujet compte 1 point pour cette question. Le partage ligne par ligne est le nôtre. Autre méthode juste : les deux fréquences limites, environ ${fr(S10.f2/1e3,0)} kHz pour C₂ et ${fr(S10.f1/1e3,0)} kHz pour C₁, encadrent ${fr(S10.f/1e3,0)} kHz. Leurs expressions et leurs valeurs valent les lignes 2 et 3, l’encadrement vaut la ligne 4.`}},

/* ===== 15. bilan ===== */
{cle:'q1',beat:15,scene:'quiz',set:{qi:0,rv:0},sujet:'le taux de modulation calculé avec les extrema',
  text:['Quelle erreur contient cette copie ?'],
  verifie:{...VF([
    [`le dénominateur : m = ${d1(Q1.Umax-Q1.Umin)}/${d1(Q1.Umax+Q1.Umin)} = ${d2(Q1.m)}`,true,'Oui : m = (U_max − U_min)/(U_max + U_min). Le dénominateur est la somme des extrema.'],
    [`le rapport : m = U_min/U_max = ${d2(Q1.faux)}`,false,'Tu as pris le rapport des extrema. m compare l’écart des extrema à leur somme, pas l’un à l’autre.','m est-il le rapport des deux extrema, ou celui de leur écart à leur somme ?'],
    ['aucune : m compare l’écart à U_max',false,'Tu as laissé U_max seul au dénominateur. Il faut U_max + U_min, qui vaut 2A.','Que vaut U_max + U_min, en fonction de A ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q2',beat:15,scene:'quiz',set:{qi:1,rv:0},sujet:'la porteuse et le signal modulant lus sur un écran',
  text:[`Écran à ${d1(Q2.base*1e3)} ms par division : l’enveloppe se répète en ${fr(Q2.nEnv,0)} divisions, une oscillation rapide dure ${fr(Q2.nOsc,1)} division. Quelle erreur contient cette copie ?`],
  verifie:{...VF([
    [`les rôles : f_p = ${fr(Q2.fp/1e3,0)} kHz et f_s = ${d1(Q2.fs/1e3)} kHz`,true,'Oui : la porteuse est l’oscillation rapide, le signal modulant l’enveloppe. Les deux rôles étaient échangés.'],
    [`la période : ${fr(Q2.nEnv/2,1)} divisions prises pour la période, f_s = ${d1(Q2.demi/1e3)} kHz`,false,`Tu as pris la moitié de la durée de l’enveloppe. Elle se répète en ${fr(Q2.nEnv,0)} divisions : c’est la période entière du signal modulant.`,'D’un renflement au suivant, combien de divisions comptes-tu ?'],
    ['aucune : la porteuse se lit sur l’enveloppe',false,'Tu as pris l’enveloppe pour la porteuse. La porteuse est l’oscillation rapide ; l’enveloppe est le message.','Quelle courbe porte le message : l’oscillation rapide ou l’enveloppe ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q3',beat:15,scene:'quiz',set:{qi:2,rv:0},sujet:'la capacité d’accord d’un circuit bouchon',
  text:[`L = ${d1(Q3.L*1e3)} mH ; capter f_p = ${fr(Q3.fp/1e3,0)} kHz (π² = ${fr(PI2,0)}). Quelle erreur contient cette copie ?`],
  verifie:{...VF([
    [`f_p : son carré manque, C = ${sciR(Q3.C,1)} F`,true,'Oui : N₀² = 1/(4π²LC) donne C = 1/(4π²L·f_p²). La fréquence est au carré.'],
    [`4π² : il est en trop, C = ${sciR(Q3.sans4pi2,1)} F`,false,'Tu as retiré 4π², qui est bien dans la formule. L’erreur est que f_p n’est pas au carré.','La formule de C contient-elle 4π² ?'],
    ['aucune : c’est la formule de l’accord',false,'Tu as validé la formule sans vérifier le carré. C = 1/(4π²L·f_p²) : la copie n’a mis f_p qu’à la puissance 1.','La fréquence est-elle au carré dans la copie ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q4',beat:15,scene:'quiz',set:{qi:3,rv:0},sujet:'la qualité d’un détecteur d’enveloppe',
  text:['Quelle erreur contient cette copie ?'],
  verifie:{...VF([
    [`aucune : RC vaut ${fr(Q4.rapportTp,0)} T_p et reste sous T_s`,true,'Oui : la copie est juste. RC est bien plus grand que T_p et plus petit que T_s.'],
    [`le sens : RC doit dépasser T_s = ${d2(Q4.Ts*1e3)} ms`,false,'Tu penses que plus grand est mieux. Un RC plus long que T_s rate les creux de l’enveloppe.','Un RC plus long que T_s laisse-t-il u_C descendre avec l’enveloppe ?'],
    [`la condition : RC doit rester sous T_p = ${d1(Q4.Tp*1e6)} µs`,false,'Tu as inversé la condition. Un RC sous T_p suivrait la porteuse, pas l’enveloppe.','Un condensateur qui se décharge en moins de T_p suit-il la porteuse ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'fin',beat:15,scene:'end',seq:[{p:{n:6},d:3800,w:300}],
  text:['Fin de la séance.'],html:()=>profileHTML()}
];
// l'étape à geste : « Suivant » attend les trois réglages de R
const cransVus=()=>S.moVus||[];
STEPS.forEach(st=>{if(st.ctl==='R')st.need=()=>{const v=cransVus();return v.includes(0)&&v.includes(CRANS_R.length-1)&&v.includes(I_CRAN_CONT);};});

// une espace insécable entre un nombre et son unité
const pct=s=>typeof s==='string'?s.replace(/(\d) (kHz|MHz|Hz|µF|nF|mH|µs|ms|kΩ|Ω|km|nm|V|J|s|W|F)(?=[\s.,;:)<]|$)/g,'$1'+NBSP+'$2').replace(/(\d) %/g,'$1'+NBSP+'%'):s;
const pctP=p=>typeof p==='string'?pct(ix(p)):p&&typeof p==='object'?{...p,t:pct(ix(p.t))}:p;
const pctOpts=P=>{if(!P)return;if(typeof P.label==='string')P.label=pct(ix(P.label));if(P.opts)P.opts.forEach(o=>{o.t=pct(o.t);o.fb=pct(o.fb);o.indice=pct(o.indice);});
  if(P.apres){const d=Object.getOwnPropertyDescriptor(P.apres,'html');if(d&&!d.get&&typeof P.apres.html==='string')P.apres.html=pct(ix(P.apres.html));}};
STEPS.forEach(st=>{
  if(typeof st.text==='function'){const f=st.text;st.text=()=>{const v=f();return (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=='').map(pctP);};}
  else st.text=(Array.isArray(st.text)?st.text:[st.text]).filter(x=>x!=null&&x!=='').map(pctP);
  if(st.deriv)st.deriv.forEach(x=>{x.r=pct(ix(x.r));});
  pctOpts(st.pari);pctOpts(st.verifie);
  if(st.redige){const R=st.redige;R.lignes.forEach(l=>{l.t=pct(ix(l.t)).replace(/~/g,'\u00a0');});R.indices=(R.indices||[]).map(x=>pct(ix(x)));R.note=pct(ix(R.note));}
  if(typeof st.html==='function'){const f=st.html;st.html=()=>pct(ix(f()));}
});

/* ---------- les mots ---------- */
const mots={
  ondeem:{t:'onde électromagnétique',d:`Une perturbation qui peut se propager sans milieu matériel, à la célérité <i>c</i> = ${c8} dans le vide. Elle transporte de l’énergie, sans transporter de matière. La lumière visible en est une, dans un domaine étroit de fréquences.`},
  antenne:{t:'antenne',d:'Un conducteur relié à un circuit électrique. Émettrice, elle émet une onde électromagnétique de la fréquence de la tension qui l’alimente ; réceptrice, elle reçoit une onde et en tire une tension de même fréquence. Une même antenne peut émettre et recevoir. En décembre 1901, Marconi annonça avoir reçu à Terre-Neuve la lettre S envoyée de Cornouailles, à environ 3 500 km : aucun témoin indépendant ne l’a confirmé (source secondaire : Wikipédia, Guglielmo Marconi).'},
  porteuse:{t:'porteuse',d:'La tension sinusoïdale de haute fréquence F_p qui sert de transport au message : p(t) = P_m cos(2π F_p t). Chaque station a la sienne.'},
  continue:{t:'composante continue',d:'Une tension constante U₀, ajoutée au message : u(t) = U₀ + s(t). Elle garde u(t) positive.'},
  multiplieur:{t:'multiplieur',d:'Un composant à deux entrées, E₁ et E₂, et une sortie S : la tension de sortie est le produit des deux entrées, multiplié par une constante <i>k</i> : u_s = <i>k</i>·u₁·u₂. On le dessine comme un rectangle « X ».'},
  modam:{t:'modulation d’amplitude',d:'Rendre l’amplitude d’un signal de haute fréquence fonction affine de la tension qui porte le message, la tension modulante.'},
  enveloppe:{t:'enveloppe',d:'La courbe qui joint les sommets d’un signal modulé. Pour u_s, elle a la forme de u(t).'},
  taux:{t:'taux de modulation',d:'<i>m</i> = S_m/U₀ : le rapport de l’excursion du message à la composante continue.'},
  surmod:{t:'surmodulation',d:'Quand U₀ + s(t) devient négative pendant une partie de la période (<i>m</i> &gt; 1) : l’enveloppe se replie et ne reproduit plus s(t).'},
  spectre:{t:'spectre de fréquences',d:'Pour un signal, la liste des sinusoïdes qui le composent : une raie par fréquence, de hauteur égale à l’amplitude.'},
  bouchon:{t:'circuit bouchon',d:'Une bobine et un condensateur en parallèle. Il ne garde que les tensions de fréquence voisine de sa fréquence propre N₀ = 1/(2π√(<i>LC</i>)) : c’est le circuit d’accord. On change de station en changeant <i>C</i>.'},
  demod:{t:'démoduler',d:'Retrouver le message s(t) à partir de la tension modulée.'},
  diode:{t:'diode',d:'Un dipôle qui ne laisse passer le courant que dans un sens, celui de la pointe du triangle de son symbole. Idéale, elle conduit dans ce sens et bloque dans l’autre.'},
  detecteur:{t:'détecteur d’enveloppe',d:'Une diode, un conducteur ohmique R et un condensateur C en parallèle : il suit l’enveloppe de la tension modulée.'},
  passehaut:{t:'filtre passe-haut',d:'Un circuit qui laisse passer les tensions qui varient et arrête la partie constante. Un condensateur en série, suivi d’une résistance, en est un.'},
};
Object.values(mots).forEach(m=>{m.d=pct(ix(m.d));});

/* ---------- la fin : une ligne de résultat, les exercices, le détail ---------- */
const bet=k=>{const st=STEPS.find(s=>s.cle===k),j=S.first[k];return (!st||j==null)?null:!!st.pari.opts[j].juste;};
function profileHTML(){
  const {phrase}=ctx.bilan();
  const P=STEPS.filter(s=>s.pari&&!s.verifie&&!s.pari.opts.some(o=>o.ok)),pv=P.filter(s=>bet(s.cle)!=null);
  const Q=[['q1','le taux de modulation par les extrema'],['q2','la porteuse et le signal modulant sur un écran'],['q3','la capacité d’accord'],['q4','la qualité du détecteur']];
  const res=Q.map(([k])=>ctx.juste(k));
  const ligne=`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${ix(Q[i][1])}</li>`).join('');
  const B=[['cadran-pari','tu avais prévu que le son du haut-parleur est celui d’une voix','« 540 kHz » ou « la distance » t’a tenté pour la fréquence du son'],
    ['hertz-pari','tu avais prévu l’étincelle de l’anneau','« rien » ou « un courant sans étincelle » t’a tenté pour l’anneau'],
    ['vide-pari','tu savais que l’appel arrive aussitôt dans le vide','tu avais cru qu’une onde électromagnétique a besoin d’air'],
    ['melange-pari','tu avais vu que deux voix aux mêmes fréquences ne se séparent pas','tu avais cru qu’on sépare deux voix par la force ou par un filtre'],
    ['enveloppe-pari','tu avais prévu que u(t) fixe la hauteur des oscillations','tu avais mis le message dans la fréquence, ou additionné'],
    ['porteuse-pari','tu savais que l’enveloppe ne dépend pas de la porteuse','tu avais lié l’enveloppe à la porteuse'],
    ['surmod-pari','tu avais prévu le repli de l’enveloppe','tu n’avais pas prévu le repli de l’enveloppe'],
    ['F-grand-pari','tu avais vu que trop peu de sommets ne dessinent plus s(t)','tu avais cru que l’enveloppe existe quelle que soit la porteuse'],
    ['spectre-pari','tu savais que seules les raies latérales s’écartent','tu avais fait glisser la raie centrale avec f_s'],
    ['bouchon-pari','tu savais que le circuit bouchon trie par la fréquence','tu avais cru qu’il garde la station la plus forte, ou qu’il ne trie pas'],
    ['rc-pari','tu avais prévu que u_C rate les creux','tu avais cru que plus lent est mieux, ou que u_C suit la porteuse'],
    ['continue-pari','tu savais que C₂ ôte la composante continue','tu avais cru que C₂ bloque tout, ou garde la moyenne']];
  const bets=B.map(([k,a,b])=>{const r=bet(k);return r==null?null:r?a:b;}).filter(Boolean);
  return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/modulation/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length?`<p class="small">Tes paris : ${ix(bets.join(' ; '))}.</p>`:''}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>L’onde électromagnétique, l’antenne, la célérité, la lumière : l’exercice 1.</li><li>Le multiplieur, A et m, les conditions de bonne qualité : l’exercice 2. La lecture d’un écran : l’exercice 3.</li><li>Le spectre : l’exercice 4. L’accord du circuit bouchon : l’exercice 5.</li><li>Le détecteur d’enveloppe : l’exercice 6. Les étages et la chaîne : l’exercice 7.</li></ol></div></details>`;
}

/* ---------- contrôles par étape : le curseur R du détecteur ---------- */
S.moVus=[];S.moPos=null;
const CTL={
  R:{html:()=>`<div class="ctl"><div class="rl-cur"><label><span><i>R</i></span><input id="sl-R" type="range" min="0" max="${CRANS_R.length-1}" step="1" value="${I_CRAN_CONT}" aria-label="R"><output id="so-R" for="sl-R"></output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="rauto">Montre-moi les réglages</button></div></div><p class="ctl-note" id="rnote"></p>`,
    init(st){const sc=scenes.courbe,I=$('#sl-R'),Oo=$('#so-R'),note=$('#rnote');
      const dig=R=>R<10000?1:0;
      const lab=()=>{const R=CRANS_R[+I.value];Oo.textContent=`${fr(R/1e3,dig(R))} kΩ`;};
      // la note ne donne que la mesure (R, τ) et ce que fait la courbe, calculé sur la simulation : jamais la comparaison de τ à T_p et T_s
      const dire=()=>{const R=CRANS_R[+I.value],tau=tauDe(R),dg=diagnosticUc(R);
        const diag=dg.dents?`u_C retombe de ${d1(dg.chute)} V entre deux sommets de la porteuse : elle dessine des dents.`
          :dg.rate?`Aux creux de l’enveloppe, u_C reste à ${d1(dg.creux)} V : elle ne descend pas jusqu’à l’enveloppe (${d1(UMIN)} V).`
          :`Aux creux de l’enveloppe, u_C descend à ${d1(dg.creux)} V, tout près de l’enveloppe (${d1(UMIN)} V).${dg.chute>0.3?` Elle a de petites dents (${d1(dg.chute)} V entre deux sommets), mais elle suit l’enveloppe.`:''}`;
        note.innerHTML=ix(`R = ${fr(R/1e3,dig(R))} kΩ ; τ = RC = ${ms(tau,tau<1e-3?2:1)}.<br>${diag}`);};
      const poser=(v,marquer,anim)=>{I.value=v;sc.p.R=CRANS_R[v];if(anim){sc.p.uc=0;sc.render();ctx.tween(sc,{uc:1},700);}else{sc.p.uc=1;sc.render();}lab();S.moPos=+v;
        if(marquer&&!S.moVus.includes(+v))S.moVus.push(+v);dire();ctx.majNav();};
      let seq=0,enCours=false;
      I.addEventListener('input',()=>{seq++;enCours=false;ctx.stop();poser(+I.value,true,true);});
      // l'exemple : le cran le plus petit, le plus grand, puis un cran du milieu, un à la fois
      $('#rauto').addEventListener('click',()=>{if(enCours)return;ctx.stop();enCours=true;const mon=++seq;[0,CRANS_R.length-1,I_CRAN_CONT].forEach((v,j)=>setTimeout(()=>{if(mon===seq&&ctx.etape()===st)poser(v,true,true);if(j===2)enCours=false;},j*900));});
      if(S.moPos!=null)setTimeout(()=>{if(ctx.etape()===st)poser(S.moPos,false,false);},900);
      // à l'entrée : R est posé tout de suite sur le cran de départ (pas de glissement depuis les 25 kΩ de l'étape d'avant), et ce cran est déjà à l'écran
      else{I.value=I_CRAN_CONT;sc.p.R=CRANS_R[I_CRAN_CONT];sc.render();S.moPos=I_CRAN_CONT;if(!S.moVus.includes(I_CRAN_CONT))S.moVus.push(I_CRAN_CONT);lab();dire();}}}
};

return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,
  reset(){S.moVus=[];S.moPos=null;},
  plain:s=>s.replace(/ ?%/g,' pour cent').replace(/Ω/g,' ohms').replace(/µ/g,'micro').replace(/π/g,' pi ').replace(/φ/g,' phi ').replace(/τ/g,' tau ').replace(/ν/g,' nu ').replace(/≪/g,' très petit devant ').replace(/Δ/g,' delta ')};
});
}
