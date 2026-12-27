/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le circuit RLC série : le régime sinusoïdal forcé » (plan : docs/refonte/specs/rlc-force.md), quatrième
 * chapitre du sous-domaine Électricité, suite directe de « Le circuit RLC série : oscillations libres ».
 * Filières SM-A et SM-B seulement : le régime forcé n'est ni au cadre PC ni au cadre SVT.
 *
 * Treize parties, 36 étapes : l'énigme (le courant oscille au rythme du GBF, pas au
 * sien ; les deux bouteilles de Lodge), ce qu'il faut savoir (sautable), libres, entretenues, forcées, deux courbes (le décalage horaire, l'impédance),
 * au rythme propre, balayer (la figure-clé : I(N) et la résonance), la résistance (N₀ ne bouge pas, le pic s'élargit,
 * la bande passante, Q), le condensateur (la surtension), la puissance (p(t), P = U·I·cos φ, pourquoi Z₀ = R + r),
 * mesurer, le retour à l'énigme, un exercice sur les valeurs de SM 2026 N, le bilan.
 *
 * Les scènes vivent dans rlc-force-scenes-{a,b,c,d}.js, les données sourcées et les calculs dans rlc-force-outils.js :
 * AUCUN nombre affiché n'est écrit à la main ici, il vient d'un calcul ou d'une donnée sourcée. Le déroulé, les paris et
 * les dérivations sont dans noyau.js.
 *
 * Ce qui reste local : les deux curseurs (`nr`), les boutons « passer » (ce qu'il faut savoir).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./rlc-force-autrement";
import {
  fr, sciH, sciF, S16, TN, outilsRlc, U_EFF, U_LU, U_MOITIE, L_H, C_F, RT, RT2, R_OHM, R_OHM2, R_BOB, T0, N0, N_ENIGME, N_ECRAN, I0, I0_2, I50, I125, Z125,
  Z125_FAUX_MAX, ECRAN, DN1, DN2, N1_2L, N2_2L, Q1, Q2_, N0_FANT, L_FANT, I_DEMI, I_DEMI_2, DN_FAUX, DN_DEMI, Q_FAUX_2PI, Q_FAUX_INV, Q_FAUX_INV2,
  UC_RESO, P_125, P_125_FAUX_COS, P_125_FAUX_RAD, P0, P_N1, P_FAUX_RAC2, P_FAUX_4, T0_FAUX_LC, T0_FAUX_UNITE, BP1, BAC, Q1_COPIE, Q3_COPIE, U_GBF_CHUTE,
  NPTS_CONNUS, NPTS_TOUS, PTS_APRES, N_AXE, tauH, phiAbs, Ieff,
} from "./rlc-force-outils";
import { scenesA } from "./rlc-force-scenes-a";
import { scenesB } from "./rlc-force-scenes-b";
import { scenesC } from "./rlc-force-scenes-c";
import { scenesD } from "./rlc-force-scenes-d";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {E,clamp,scenes,S,defs}=ctx;
const $=ctx.$;
const tx=String.raw;
const O=outilsRlc(ctx);

[['rlarw','s-ink'],['rlarwA','s-a']].forEach(([id,c])=>{const mk=E('marker',{id,viewBox:'0 0 10 10',refX:'8',refY:'5',markerWidth:'6',markerHeight:'6',orient:'auto-start-reverse'},defs);E('path',{d:'M0 0L10 5L0 10z',class:c},mk);});

/* ---------- les nombres du texte, tous calculés ---------- */
const d1=x=>fr(x,1), d0=x=>fr(x,0);
const Uv=d1(U_EFF), Umv=d1(U_LU), N0v=d0(N0), Lv=fr(L_H,2), Cv=fr(C_F*1e6,0), RTv=d0(RT), RT2v=d0(RT2), Rv=d0(R_OHM), R2v=d0(R_OHM2);
const T0v=d1(T0*1e3), I0v=d0(I0*1e3), I02v=d0(I0_2*1e3), I50v=d1(I50), I125v=d0(I125), Z125v=d0(Z125), Z125Mv=d0(Z125_FAUX_MAX);
const Nv=d0(N_ENIGME), Ne=d0(N_ECRAN), Idemi=d1(I_DEMI*1e3), Idemi2=d1(I_DEMI_2*1e3), N0f=d0(N0_FANT), Lf=fr(L_FANT,2);
const dn1=d0(DN1), dn2=d0(DN2), q1=d1(Q1), q2=d1(Q2_);
const P0v=fr(P0,2), PN1v=fr(P_N1,2), UCv=d0(UC_RESO), Pmv=d0(P_125*1e3);
const kHz=(x,d=1)=>fr(x/1e3,d);
const rv=d0(R_BOB);
const tauMs=fr(ECRAN.nTau*ECRAN.ms*1e3,1), TdivV=d0(ECRAN.nT), phiRad=fr(ECRAN.phiLu,2), phiDeg=fr(ECRAN.phiDeg,1);
/* une fraction de π (3π/8) : le numérateur et le dénominateur sont des entiers ; une fraction (3/16) sans π */
const pgcd=(a,b)=>b?pgcd(b,a%b):a;
const frac=(a,b)=>{const g=pgcd(a,b);return `${a/g}/${b/g}`;};
const piFrac=(a,b)=>{const g=pgcd(a,b),n=a/g,m=b/g;return `${n===1?'':n}π${m===1?'':'/'+m}`;};
const phiOk=piFrac(Math.round(2*ECRAN.nTau*2),Math.round(ECRAN.nT*2)), phiF1=piFrac(Math.round(2*(ECRAN.tauFaux/ECRAN.ms)*2),Math.round(ECRAN.nT*2));
const phiF2=frac(Math.round(ECRAN.nTau*2),Math.round(ECRAN.nT*2));
const tauFausseMs=d0(ECRAN.tauFaux*1e3);

/* ---------- les pièges des copies qui se jouent sur la scène « quiz » ---------- */
const QUIZ=[
  {titre:'',tag:'',big:`*I* = *I*_{0}/2 = ${d0(Q1_COPIE.faux*1e3)} mA`,sub:`la copie : *I*_{0} = ${d0(Q1_COPIE.I0*1e3)} mA, Δ*N* lu entre les deux points`,r1:`la droite est *I*_{0}/√2 = ${d0(Q1_COPIE.juste*1e3)} mA`,r2:'−3 dB, c’est *I*_{0}/√2, pas *I*_{0}/2'},
  {titre:'',tag:'',big:'*Z*_{0} = 0, donc *I*_{0} infinie',sub:'la copie : à la résonance, *L* et *C* se compensent',r1:'*R* et *r* restent en série avec *L* et *C*',r2:'*Z*_{0} = *R* + *r* : *I*_{0} = *U*/(*R* + *r*) est finie'},
  {titre:'',tag:'',big:`*Z* = *U*/*I* = ${d1(U_EFF)}/${fr(Q3_COPIE.I,3)} = ${d0(Q3_COPIE.Z)} Ω`,sub:`la copie, à ${d0(Q3_COPIE.N)} Hz : *U*_{m} = ${Umv} V, *I* = ${d0(Q3_COPIE.I*1e3)} mA`,r1:`${d1(U_EFF)} V et ${d0(Q3_COPIE.I*1e3)} mA sont deux valeurs efficaces`,r2:`*Z* = ${d0(Q3_COPIE.Z)} Ω : la copie est juste`},
];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,QUIZ);
scenesD(ctx,O);

/* ---------- des écritures pour le panneau : indices, exposants, lettres en italique ---------- */
const LETTRES='A-Za-zφτΔ', SUBS={'₀':'0','₁':'1','₂':'2','₃':'3'};
const SINGLES=['N','I','U','Z','P','Q','R','r','L','C','T','u','i','p','t','k','φ','τ','G'];
const SINGRE=new RegExp(`(^|[^\\p{L}_])(${SINGLES.join('|')})(?![\\p{L}_’'0-9₀-₉])`,'gu');
const ixTexte=s=>s
  .replace(SINGRE,(m,pre,l)=>`${pre}<i>${l}</i>`)
  .replace(new RegExp(`([${LETTRES}])_\\{?([A-Za-z0-9]+)\\}?`,'g'),'<i>$1</i><sub>$2</sub>')
  .replace(new RegExp(`([${LETTRES}])([₀₁₂₃])`,'g'),(m,a,b)=>`<i>${a}</i><sub>${SUBS[b]}</sub>`)
  .replace(/ΔN/g,'Δ<i>N</i>')
  .replace(/πN/g,'π<i>N</i>')
  .replace(/²/g,'<sup>2</sup>')
  .replace(/<\/i><sup>2<\/sup>/g,'</i><sup style="margin-left:.12em">2</sup>');
const ix=s=>typeof s!=='string'?s:s.split(/(<[^>]+>|\[\[[^\]]*\]\])/).map((p,i)=>i%2?p:ixTexte(p)).join('');

// un pari : neutre à l'écran ; `juste` (3ᵉ case) ne sert qu'au profil de fin
const BET=t=>({opts:t.map(([x,fb,j])=>({t:ix(x),fb:ix(fb),juste:!!j,vrai:!!j}))});
// une question : une bonne réponse ; chaque option fausse a son explication et son indice (second essai)
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>({t:ix(x),ok,fb:ix(fb),indice:ix(indice)}))});
// un bouton « passer » : seulement si la question d'entrée est réussie du premier coup
const boutonSaut=(cle,vers,oui,non)=>ctx.juste(cle)?`<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`:`<p class="small">${non}</p>`;

/* les états de scène : chaque étape les donne en entier, rien ne se hérite à l'aveugle */
const CI=o=>({jeu:'gbf',Nt:'',amp:0,vol:0,vc:0,lec:0,lecV:'',lecA:'',lecC:'',osc:0,cur:0,tit:'',sub:'',...o});
const CF=o=>({N:N_ENIGME,Rt:RT,tmax:60,reg:'perm',uo:1,ii:0,per:0,dec:0,trm:0,Nt:'',lectT:'',lect:0,tit:'',sub:'',...o});
const CB=o=>({jeu:'resonance',bpd:0,tit:'',sub:'',N:N_ECRAN,Rt:RT,perT:0,dec:0,np:0,c1:0,c2:0,em1:1,em2:1,pk2:0,ghL:0,nrm:0,sm:0,bp:0,bq:0,q:0,qr:0,lecN:0,pw:0,vo:0,mk:0,lc:0,Nm:N0,Rm:RT,pp:0,moy:0,b2a:0,b2b:0,mk2:0,...o});
const RES=o=>CB({jeu:'resonance',c1:1,...o});
const BACD=o=>CB({jeu:'bac26',c1:1,...o});
const SUBLC=`*L* = ${Lv} H · *C* = ${Cv} µF`;
const NT_N0='*N* = *N*_{0}', NT=n=>`*N* = ${d0(n)} Hz`;
const RETIRE=n=>({lec:0,...n});

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Libres, entretenues, forcées',court:'Régimes'},
  {name:'Deux courbes',court:'Courbes'},{name:'Au rythme propre',court:'Propre'},{name:'Balayer',court:'Balayer'},
  {name:'La résistance',court:'Rôle de R'},{name:'Aux bornes du condensateur',court:'Tension C'},{name:'La puissance',court:'Puissance'},
  {name:'Mesurer',court:'Mesurer'},{name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}];

/* ---------- le retour de ce que l'élève avait parié sur le GBF ---------- */
function rappelGBF(){const j=S.first['gbf-pari'];if(j==null)return '';
  return ['Tu avais prévu que le courant garde la fréquence propre : seul, oui ; branché sur un GBF, il prend celle du GBF.','Tu avais prévu que le courant prend la fréquence du GBF : c’est ce que fait tout circuit en régime forcé.','Tu avais pensé à un mélange des deux fréquences : en régime permanent, il ne reste que celle du GBF.'][j];}

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'gbf-pari',beat:0,scene:'couple',set:CF({N:N_ENIGME,Nt:NT(N_ENIGME),tmax:60,uo:1,ii:0,tit:'Un GBF dans le circuit',sub:`GBF à ${Nv} Hz`}),
  text:['Seul, le circuit de la leçon précédente oscille à son propre rythme.',`On y branche un [[gbf|GBF]] : il délivre une tension sinusoïdale de fréquence ${Nv} Hz, une autre que la sienne.`,'En régime permanent, le courant oscille…'],
  pari:{reveal:[{p:{uo:0},d:700},{p:{ii:1},d:2200},{p:{per:1},d:600}],
    apres:{html:'<p>Le circuit oscille au rythme du GBF : ce sont des [[forcees|oscillations forcées]]. Le GBF est l’[[excitateur|excitateur]], le circuit le [[resonateur|résonateur]].</p>'},
    ...BET([
    ['à la fréquence du circuit seul','Tu penses que le circuit garde son rythme. Seul, oui ; ici le GBF impose le sien.'],
    [`à la fréquence du GBF, ${Nv} Hz`,'Oui : en régime permanent, le courant a la fréquence du GBF.',1],
    ['aux deux fréquences, mêlées','Tu as supposé que les deux rythmes se superposent. En régime permanent, il ne reste que celui du GBF.']])}},
{cle:'lodge-pari',beat:0,scene:'circuit',tag:'années 1890 · hors examen',set:CI({jeu:'lodge',cur:0,tit:'Deux bouteilles',sub:'dessin illustratif'}),
  text:['Oliver Lodge décharge une bouteille de Leyde dans son circuit : c’est l’excitateur.','Plus loin, une seconde bouteille a son propre circuit, qu’un curseur modifie : c’est le résonateur.','On fait glisser le curseur de bout en bout. La seconde bouteille déborde d’une étincelle…'],
  pari:{reveal:[{p:{cur:1},d:2800},{p:{cur:0.62},d:1100}],   // le curseur finit sur la position accordée (CUR_ACCORD de la scène), étincelle allumée
    apres:{html:'<p>Lodge écrit qu’un récepteur mal accordé « ne résonne pas, ou mal ».</p><p>Pour le circuit RLC, la question reste ouverte : répond-il aussi fort à tous les rythmes imposés, ou fait-il comme la seconde bouteille ?</p><p class="small">Enrichissement, non demandé au bac. Source : Oliver Lodge, conférence de 1894 (Project Gutenberg).</p>'},
    ...BET([
    ['pour toutes les positions du curseur','Tu as pensé qu’une excitation assez forte fait toujours répondre le résonateur. Ici le curseur décide : une seule position convient.'],
    ['pour une seule position du curseur','Oui : une seule position accorde les deux circuits.',1],
    ['d’autant plus que le curseur va loin','Tu as pensé que plus le curseur va loin, plus la bouteille déborde. L’étincelle ne paraît qu’à une position.']])}},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'circuit',set:CI({jeu:'seul',tit:'Un circuit RLC série',sub:SUBLC}),sujet:'la période propre T₀ = 2π√(LC)',
  text:['Avant de répondre, un rappel.','Dans la leçon précédente, ce circuit, laissé seul, oscillait avec sa période propre.','La période propre T₀ est…'],
  verifie:{...VF([
    [`${T0v} ms`,true,`Oui : T₀ = 2π√(LC) = 2π√(${Lv} × ${Cv} × 10<sup>−6</sup>), avec C en farads.`],
    [`${d0(T0_FAUX_LC)} s`,false,'Tu as pris 2π√(L/C) : √(L/C) est en ohms, pas en secondes. C’est le produit L·C qui fixe la période.','La période propre contient-elle un produit L·C, ou un rapport L/C ?'],
    [`${d1(T0_FAUX_UNITE)} s`,false,`Tu as lu ${Cv} µF comme ${Cv} F. Convertis le préfixe : µ vaut 10<sup>−6</sup>.`,`Une capacité de ${Cv} µF vaut-elle ${Cv} F ?`]]),
    apres:{tex:[[tx`T_0=2\pi\sqrt{LC}=${TN(T0*1e3,1)}\ \mathrm{ms}`,`T₀ = 2π√(LC) = ${T0v} ms`]],get html(){return `<p>Sa [[frequencepropre|fréquence propre]] N₀ = 1/T₀ = 1/(2π√(LC)) ≈ ${N0v} Hz : ${N0v} oscillations par seconde.</p>${boutonSaut('sav-test','libre-force','Je le sais : passer à la suite','À retenir : T₀ = 2π√(LC), avec L en henrys et C en farads.')}`;}}}},

/* ===== 2. libres, entretenues, forcées ===== */
{cle:'libre-force',beat:2,scene:'circuit',set:CI({jeu:'entretien',tit:'Entretenues',sub:'*u*_{G} = *k*·*i*'}),sujet:'l’entretien n’impose pas de fréquence',
  text:['Dans la leçon précédente, un générateur de tension u_G = k·i compensait l’effet Joule.','Avec u_G = k·i, le circuit oscille…'],
  verifie:{...VF([
    ['à sa fréquence propre N₀',true,'Oui : G rend l’énergie dissipée sans fixer de rythme. Les oscillations gardent N₀.'],
    ['à une fréquence que le générateur G impose',false,'Tu as pris u_G = k·i pour un GBF. Elle suit le courant : elle n’a pas de fréquence à imposer.','u_G = k·i suit le courant : de quelle fréquence disposerait-elle ?'],
    ['à une fréquence fixée par k',false,'Tu as pris k pour un réglage de rythme. Il règle l’énergie rendue à chaque instant.','k règle l’énergie apportée, pas le rythme.']]),
    apres:{html:'<p>Libres et entretenues, elles gardent la fréquence propre. Forcées, elles prennent celle de l’excitateur.</p>'}}},
{cle:'efficace',beat:2,scene:'circuit',set:CI({jeu:'gbf',Nt:NT(N_ENIGME),amp:1,vol:1,lec:0,lecV:`${Uv} V`,lecA:`${I50v} mA`,tit:'Courant alternatif',sub:`*U*_{m} = ${Umv} V (lue à l’oscilloscope)`}),sujet:'la valeur efficace U = U_m/√2',
  text:['En mode alternatif, un voltmètre affiche la [[efficace|valeur efficace]] : U = U_m/√2.','Le voltmètre aux bornes du GBF affiche…'],
  verifie:{...VF([
    [`${Uv} V`,true,`Oui : U = ${Umv}/√2 = ${Uv} V.`],
    [`${Umv} V`,false,`${Umv} V est l’amplitude U_m. Les sujets donnent tantôt U, tantôt U_m : lis laquelle des deux on te donne.`,'Le voltmètre affiche-t-il le maximum de u(t), ou sa valeur efficace ?'],
    [`${d1(U_MOITIE)} V`,false,'Tu as divisé U_m par 2. La valeur efficace est U_m/√2, pas U_m/2.','U_m/√2 : divise-t-on par 2, ou par √2 ?']]),
    reveal:[{p:{lec:1},d:700}],
    apres:{html:`<p>De même, I = I_m/√2 : à ${Nv} Hz, l’ampèremètre lit ${I50v} mA.</p>`}}},

/* ===== 3. deux courbes ===== */
{cle:'decalage-pari',beat:3,scene:'couple',set:CF({N:N_ECRAN,Nt:NT(N_ECRAN),tmax:40,uo:1,ii:0,tit:`Le GBF à ${Ne} Hz`,sub:`*U* = ${Uv} V`}),
  text:[`Le GBF passe à ${Ne} Hz. Le courant prend cette fréquence.`,'Les maxima de u(t) et de i(t) arrivent…'],
  pari:{reveal:[{p:{ii:1},d:1500},{p:{dec:1},d:900}],
    apres:{html:'<p>Même période, mais décalées : i(t) passe par son maximum avant u(t).</p>'},
    ...BET([
    ['au même instant','Tu as supposé que u et i sont toujours en phase, comme pour un conducteur ohmique. Un condensateur et une bobine les décalent.'],
    ['à une demi-période d’écart','Tu as pensé à l’opposition, une demi-période d’écart. Ici le décalage est plus petit.'],
    ['à moins d’une demi-période d’écart','Oui : même période, mais les maxima ne coïncident pas.',1]])}},
{cle:'phase',beat:3,scene:'courbe',set:CB({jeu:'ecran',N:N_ECRAN,Rt:RT,tit:'L’écran',sub:`*L* = ${Lv} H · *R* + *r* = ${RTv} Ω · ${d0(ECRAN.ms*1e3)} ms/div`}),sujet:'le déphasage |φ| = 2πτ/T, avec τ lu sur l’écran',
  text:[`Le GBF est à ${Ne} Hz. Le [[dephasage|déphasage]] se tire du décalage horaire τ entre deux maxima voisins : |φ| = 2π·τ/T.`,'|φ| = ?'],
  verifie:{...VF([
    [`${phiOk} rad`,true,`Oui : τ = ${tauMs} div = ${tauMs} ms et T = ${TdivV} div = ${fr(ECRAN.T*1e3,1)} ms ; 2π × ${tauMs}/${TdivV} = ${phiOk} rad.`],
    [`${phiF1} rad`,false,`Tu as pris pour τ la constante de temps L/(R + r) = ${tauFausseMs} ms. Ici τ est un décalage lu sur l’écran.`,'Compte les divisions entre deux maxima voisins des deux voies.'],
    [`${phiF2} rad`,false,'Tu as calculé τ/T. Le rapport donne une fraction de tour : multiplie par 2π.','Un décalage d’une période entière vaut 2π.']]),
    reveal:[{p:{perT:1},d:800},{p:{dec:1},d:900}],
    apres:{tex:[[tx`|\varphi|=2\pi\,\dfrac{\tau}{T}`,'|φ| = 2π τ/T']],html:`<p>${phiOk} rad ≈ ${phiRad} rad, soit ${phiDeg}°. Ici i(t) passe la première. Le τ de cette formule est un décalage horaire ; celui de RC et RL est une constante de temps.</p>`}}},
{cle:'impedance',beat:3,scene:'circuit',set:CI({jeu:'gbf',Nt:NT(N_ECRAN),amp:1,vol:1,lec:1,lecV:`${Uv} V`,lecA:`${I125v} mA`,tit:'L’impédance',sub:`*N* = ${Ne} Hz · *U*_{m} = ${Umv} V · *U* = ${Uv} V · *I* = ${I125v} mA`}),sujet:'l’impédance Z = U/I en ohms',
  text:['L’[[impedance|impédance]] du circuit est Z = U/I. Elle se mesure en ohms.','Z = ?'],
  verifie:{...VF([
    [`${Z125v} Ω`,true,`Oui : Z = ${Uv}/${fr(I125*1e-3,3)} ≈ ${Z125v} Ω, avec deux valeurs efficaces.`],
    [`${RTv} Ω`,false,'Tu as pris Z = R + r, la résistance totale. À cette fréquence, Z se mesure avec ce que lisent les appareils.','R + r est la résistance totale ; Z se calcule avec ce que lisent les appareils.'],
    [`${Z125Mv} Ω`,false,'Tu as mêlé l’amplitude U_m et une valeur efficace I. Z = U/I demande deux valeurs efficaces.','U_m est une amplitude, I une valeur efficace : prends deux valeurs efficaces.']]),
    apres:{html:`<p>Z = ${Uv}/${fr(I125*1e-3,3)} ≈ ${Z125v} Ω. Elle dépasse R + r = ${RTv} Ω : à ${Ne} Hz, le circuit s’oppose au courant plus que ses seules résistances.</p>`}}},

/* ===== 4. au rythme propre ===== */
{cle:'i0-pari',beat:4,scene:'couple',tag:'pour aller plus loin · hors examen',set:CF({N:N0,Nt:NT_N0,tmax:60,reg:'trans',uo:0,ii:0,trm:0,lect:0,lectT:`*I*_{0} = ${I0v} mA`,tit:'Le GBF à *N*_{0}',sub:`*U* = ${Uv} V`}),
  text:['Le GBF est réglé à N₀ : il pousse le circuit à son propre rythme.','On le met en marche à t = 0.','Au fil des oscillations, l’amplitude de i(t)…'],
  pari:{reveal:[{p:{ii:1},d:3800},{p:{trm:1,lect:1},d:700}],
    apres:{html:`<p>En régime permanent, l’intensité efficace se fixe : I₀ = ${I0v} mA.</p>`},
    ...BET([
    ['grandit sans limite','Tu penses que pousser au bon rythme ajoute toujours. R et r dissipent à chaque période : l’amplitude monte jusqu’à ce que la perte égale l’apport.'],
    ['grandit, puis se stabilise','Oui : l’amplitude monte jusqu’à ce que l’énergie dissipée par R et r égale celle que le GBF apporte.',1],
    ['grandit, puis s’éteint','Tu as pensé que les oscillations forcées s’amortissent comme les libres. Ici le GBF apporte de l’énergie à chaque période : l’amplitude se stabilise.']])}},
{cle:'phase-pari',beat:4,scene:'couple',set:CF({N:N0,Nt:NT_N0,tmax:40,reg:'perm',uo:1,ii:0,tit:'Le décalage à *N*_{0}',sub:'*N* = *N*_{0}'}),
  text:['Le régime est permanent, et le GBF reste à N₀.','À N₀, le décalage horaire τ entre u(t) et i(t)…'],
  pari:{reveal:[{p:{ii:1},d:1500},{p:{dec:1},d:600}],
    apres:{html:'<p>À N₀, u(t) et i(t) sont en phase : τ = 0, φ = 0.</p>'},
    ...BET([
    ['s’annule','Oui : les deux maxima coïncident.',1],
    ['vaut un quart de période','Tu as repris la quadrature de u_C et i en oscillations libres. Ici ce sont u et i.'],
    ['est le plus grand','Tu as pensé qu’au rythme propre tout est au maximum, le décalage aussi. À N₀, il est nul.']])}},

/* ===== 5. balayer ===== */
{cle:'balayage-pari',beat:5,scene:'courbe',set:CB({jeu:'resonance',np:NPTS_CONNUS,c1:0,tit:'On balaie *N*',sub:`*U* = ${Uv} V`}),
  text:[`On fait varier la fréquence du GBF de ${Nv} à ${d0(N_AXE)} Hz. Trois points sont déjà connus.`,'Au-delà de N₀, quand N continue d’augmenter, I…'],
  pari:{reveal:[{p:{np:NPTS_CONNUS+PTS_APRES.length},d:300*PTS_APRES.length},{p:{np:NPTS_TOUS},d:300*(NPTS_TOUS-NPTS_CONNUS-PTS_APRES.length)},{p:{c1:1},d:1100},{p:{sm:1},d:500}],
    apres:{html:'<p><b>Le circuit répond le plus fort à sa fréquence propre : c’est la [[resonance|résonance d’intensité]].</b></p>'},
    ...BET([
    ['continue d’augmenter','Tu as prolongé la montée. Le circuit répond le plus fort à son propre rythme : plus loin, il répond moins.'],
    ['diminue','Oui : I passe par un maximum à N₀, puis redescend.',1],
    [`reste égale à I₀`,'Tu penses qu’une fois N₀ atteinte, le circuit garde son maximum. Il le perd dès qu’on s’en écarte, d’un côté comme de l’autre.']])}},
{cle:'resonance',beat:5,scene:'courbe',set:RES({sm:1,tit:'La résonance d’intensité',sub:SUBLC}),sujet:'la fréquence de résonance N₀ = 1/(2π√(LC))',
  text:['La résonance a lieu à N₀ = 1/(2π√(LC)).',`On remplace la bobine par une bobine de ${Lf} H, de même résistance ; C ne change pas.`,'La résonance a lieu à…'],
  verifie:{...VF([
    [`${N0f} Hz`,true,`Oui : √(LC) est multiplié par ${fr(Math.sqrt(L_FANT/L_H),0)}, donc N₀ est divisée par ${fr(Math.sqrt(L_FANT/L_H),0)}.`],
    [`${d0(N0/(L_FANT/L_H))} Hz`,false,`Tu as divisé N₀ par ${fr(L_FANT/L_H,0)}. L est sous une racine : N₀ est divisée par √${fr(L_FANT/L_H,0)}.`,'L est sous une racine.'],
    [`${d0(N0*(L_FANT/L_H)/2)} Hz`,false,'Tu as fait croître N₀ avec L. T₀ croît avec L, donc N₀ = 1/T₀ décroît.','Quand L grandit, la période propre T₀ grandit : et la fréquence propre ?']]),
    reveal:[{p:{ghL:1},d:1300}],
    apres:{html:`<p>L est multipliée par ${fr(L_FANT/L_H,0)} : √(LC) double, N₀ est divisée par ${fr(Math.sqrt(L_FANT/L_H),0)}.</p>`}}},
{cle:'rappel',beat:5,scene:'circuit',set:CI({jeu:'gbf',Nt:NT_N0,amp:1,vol:1,lec:1,lecV:`${Uv} V`,lecA:`${I0v} mA`,tit:'Rappel',sub:`*U* = ${Uv} V · *N* = *N*_{0}`}),sujet:'l’impédance à la résonance, U/I₀',
  text:['Mi-parcours : une pause, puis un rappel.','À la résonance, l’impédance Z₀ du circuit vaut…'],
  verifie:{...VF([
    [`${d0(U_EFF/I0)} Ω`,true,`Oui : Z₀ = U/I₀ = ${Uv}/${fr(I0,3)} = ${d0(U_EFF/I0)} Ω.`],
    [`${Z125v} Ω`,false,`Tu as gardé l’impédance de ${Ne} Hz. Z dépend de N : elle change quand on change la fréquence.`,'Z a-t-elle la même valeur à toutes les fréquences ?'],
    ['0 Ω',false,'Tu as pensé que L et C se compensent et que plus rien ne s’oppose au courant. L’ampèremètre lit pourtant une intensité finie.','Que lit l’ampèremètre à N₀ : un courant infini, ou un courant fini ?']])}},

/* ===== 6. la résistance ===== */
{cle:'r-pari',beat:6,scene:'courbe',set:RES({sm:1,tit:'Une autre résistance',sub:`*R* + *r* : ${RTv} Ω → ${RT2v} Ω · *U* = ${Uv} V`}),
  text:[`On remplace R = ${Rv} Ω par R = ${R2v} Ω.`,'Le sommet de la nouvelle courbe sera…'],
  pari:{reveal:[{p:{pk2:1},d:900}],
    apres:{html:`<p>N₀ ne dépend que de L et C. R abaisse le sommet : I₀ = ${I02v} mA.</p>`},
    ...BET([
    ['à N₀','Oui : N₀ = 1/(2π√(LC)) ne dépend pas de R.',1],
    ['à une fréquence plus basse','Tu as pensé qu’une résistance plus grande ralentit le circuit. N₀ ne dépend que de L et C.'],
    ['à une fréquence plus haute','Tu as pensé qu’une résistance plus grande accélère le circuit. N₀ ne dépend que de L et C.']])}},
{cle:'aigu-pari',beat:6,scene:'courbe',set:RES({sm:1,pk2:1,tit:'Plus pointue ?',sub:`${RTv} Ω et ${RT2v} Ω`}),
  text:['Pour comparer deux formes, on rapporte chaque courbe à sa hauteur : I/I₀.','Une résonance est d’autant plus [[acuite|aiguë]] que ce pic est étroit.',`Rapportée à sa hauteur, la courbe de ${RT2v} Ω sera…`],
  pari:{reveal:[{p:{c2:1,pk2:0},d:1300},{p:{nrm:1},d:1500}],
    apres:{html:'<p><b>Plus la résistance est grande, moins la résonance est aiguë.</b></p>'},
    ...BET([
    ['plus étroite','Tu as pensé que plus de résistance marque plus la résonance. Elle l’étale : le pic est plus large.'],
    ['aussi étroite','Tu as pensé que R ne change que la hauteur. Rapportées à leur hauteur, les deux courbes n’ont pas la même largeur.'],
    ['plus large','Oui : à résistance plus grande, le pic rapporté à sa hauteur est plus large.',1]])}},
{cle:'bande',beat:6,scene:'courbe',set:RES({sm:1,c2:1,em2:0.25,nrm:0,tit:'La bande passante',sub:`*R* + *r* = ${RTv} Ω · *I*_{0} = ${I0v} mA`}),sujet:'la largeur de la bande passante à −3 dB',
  text:['La [[bandepassante|bande passante à −3 dB]] : les fréquences où I ≥ I₀/√2.','Sa largeur est ΔN = N₂ − N₁.','ΔN = ?'],
  verifie:{...VF([
    [`${dn1} Hz`,true,`Oui : I₀/√2 = ${Idemi} mA ; la courbe le coupe en N₁ = ${d0(BP1.N1)} Hz et N₂ = ${d0(BP1.N2)} Hz.`],
    [`${d0(DN_FAUX)} Hz`,false,`Tu as tracé la droite à I₀/2 = ${d0(I0*1e3/2)} mA au lieu de I₀/√2 = ${Idemi} mA. La bande est plus étroite.`,`I₀/√2 = ${Idemi} mA, pas ${d0(I0*1e3/2)} mA.`],
    [`${d0(DN_DEMI)} Hz`,false,'Tu as mesuré la demi-bande, de N₀ à N₂. ΔN va de N₁ à N₂.','ΔN va de N₁ à N₂, pas de N₀ à N₂.']]),
    reveal:[{p:{bp:1,bpd:1},d:1000}]}},
{cle:'facteur-q',beat:6,scene:'courbe',set:RES({sm:1,c2:1,em2:0.25,bp:1,bpd:1,tit:'Le facteur de qualité',sub:`*N*_{0} ≈ ${N0v} Hz · Δ*N* = ${dn1} Hz`}),sujet:'le facteur de qualité Q = N₀/ΔN',
  text:['Le [[facteurqualite|facteur de qualité]] : Q = N₀/ΔN.','Q = ?'],
  verifie:{...VF([
    [q1,true,`Oui : ${N0v}/${dn1} ≈ ${q1}, sans unité.`],
    [fr(Q_FAUX_INV,2),false,'Tu as inversé le rapport. Q = N₀/ΔN : la fréquence propre au numérateur.','Dans Q = N₀/ΔN, quelle grandeur est au numérateur ?'],
    [d0(Q_FAUX_2PI),false,'Tu as mis un 2π de trop, par ressemblance avec |φ| = 2π·τ/T. Q est un rapport de deux fréquences.','N₀ et ΔN sont deux fréquences en Hz : leur rapport n’a pas de 2π.']]),
    reveal:[{p:{q:1},d:700}]}},
{cle:'q-r',beat:6,scene:'courbe',set:RES({sm:0,c2:1,em1:0.25,bq:1,lecN:1,q:0,tit:'Q et la résistance',sub:`*R* + *r* = ${RT2v} Ω · *N*_{0} ≈ ${N0v} Hz`}),sujet:'le facteur de qualité d’une autre courbe',
  text:[`La courbe de ${RT2v} Ω a ses propres N₁ et N₂, lus sur la figure.`,'Q = ?'],
  verifie:{...VF([
    [q2,true,`Oui : ΔN = ${d0(N2_2L)} − ${d0(N1_2L)} = ${dn2} Hz, donc Q = ${N0v}/${dn2} ≈ ${q2}.`],
    [q1,false,`Tu as repris le Q de la courbe de ${RTv} Ω. ΔN grandit avec R, donc Q baisse.`,'N₀ ne change pas, mais ΔN, lui, a-t-il changé ?'],
    [fr(Q_FAUX_INV2,2),false,'Tu as inversé le rapport. Q = N₀/ΔN, pas ΔN/N₀.','Dans Q = N₀/ΔN, quelle grandeur est au numérateur ?']]),
    reveal:[{p:{qr:1},d:700}],
    apres:{html:'<p><b>R grande, Q petit : la résonance est floue. R petite, Q grand : elle est aiguë.</b></p>'}}},
{cle:'curseurs',beat:6,scene:'courbe',ctl:'nr',needLabel:'Fais les réglages d’abord',set:RES({sm:0,c2:1,mk:1,vo:1,lc:1,Nm:120,Rm:RT,tit:'Fais varier *N* et *R*',sub:`*U* = ${Uv} V`}),sujet:'le décalage et l’intensité loin de N₀',
  text:['Fais varier N, puis R.','Regarde le décalage entre u et i, et la hauteur de la courbe.']},

/* ===== 7. aux bornes du condensateur ===== */
{cle:'surtension-pari',beat:7,scene:'circuit',set:CI({jeu:'gbf',Nt:NT_N0,vc:1,lec:0,lecC:`*U*_{C} = ${UCv} V`,tit:'Aux bornes du condensateur',sub:`*N* = *N*_{0} · *U* = ${Uv} V`}),
  text:[`Le GBF fournit ${Uv} V efficaces.`,'On mesure la tension efficace U_C du condensateur.','U_C sera…'],
  pari:{reveal:[{p:{lec:1},d:700}],
    apres:{html:'<p>C’est une [[surtension|surtension]] : à la résonance, U_C dépasse U.</p>'},
    ...BET([
    [`inférieure à ${Uv} V`,'Tu as additionné les tensions efficaces : elles ne s’additionnent pas ainsi. À N₀, u_C et u_L se compensent à chaque instant, et chacune peut dépasser U.'],
    [`égale à ${Uv} V`,'Tu as pensé que le condensateur reçoit au plus la tension du GBF. Mais u_C et u_L se compensent : chacune peut dépasser U.'],
    [`supérieure à ${Uv} V`,`Oui : U_C = ${UCv} V, ${fr(UC_RESO/U_EFF,0)} fois la tension du GBF. Un condensateur choisi pour quelques volts risque le claquage.`,1]])}},

/* ===== 8. la puissance ===== */
{cle:'p-inst',beat:8,scene:'courbe',set:CB({jeu:'puissance',N:N_ECRAN,pp:0,tit:'La puissance',sub:NT(N_ECRAN)}),sujet:'la puissance instantanée p(t) = u(t)·i(t)',
  text:['À chaque instant, le GBF échange de l’énergie avec le circuit.','La puissance reçue à l’instant t vaut…'],
  verifie:{...VF([
    ['p(t) = u(t)·i(t)',true,'Oui : la puissance reçue est le produit de la tension par l’intensité, à chaque instant.'],
    ['p(t) = (R + r)·i(t)²',false,'Tu as compté la seule chaleur de R et r. À chaque instant, C et L reçoivent ou rendent aussi de l’énergie : p = u·i.','La puissance reçue par le circuit est-elle celle de R et r seules ?'],
    ['p(t) = U·I',false,'Tu as pris des valeurs efficaces, constantes. La puissance instantanée varie : p(t) = u(t)·i(t).','U et I sont des valeurs efficaces : une grandeur qui varie à chaque instant s’écrit avec u(t) et i(t).']]),
    reveal:[{p:{pp:1},d:1600}],
    apres:{html:'<p>La [[puissanceinst|puissance instantanée]] p(t) = u(t)·i(t) est parfois négative : C et L rendent au GBF une part de ce qu’ils ont reçu.</p>'}}},
{cle:'p-moy',beat:8,scene:'courbe',set:CB({jeu:'puissance',N:N_ECRAN,pp:1,moy:0,tit:'La puissance moyenne',sub:NT(N_ECRAN)}),sujet:'la puissance moyenne P = U·I·cos φ',
  text:['On cherche la moyenne de p(t) sur une période.','Écris u et i avec leurs valeurs efficaces, puis le produit.'],
  deriv:[{tex:tx`\begin{aligned}u&=U\sqrt{2}\,\cos(2\pi N t+\varphi)\\ i&=I\sqrt{2}\,\cos(2\pi N t)\end{aligned}`,alt:'u = U√2 cos(2πN t + φ), i = I√2 cos(2πN t)',r:'valeurs efficaces, et φ la phase de u par rapport à i'},
    {tex:tx`p=2\,U\,I\,\cos(2\pi N t+\varphi)\cos(2\pi N t)`,alt:'p = 2 U I cos(2πN t + φ) cos(2πN t)',r:'p = u·i'},
    {tex:tx`\cos a\,\cos b=\dfrac12\left[\cos(a-b)+\cos(a+b)\right]`,alt:'cos a cos b = ½ [cos(a − b) + cos(a + b)]',r:'la trigonométrie'}],
  pari:{label:'p(t) = ?',reveal:[{p:{moy:1},d:900}],
    apres:{tex:[[tx`P=U\,I\cos\varphi`,'P = U I cos φ']],html:'<p>cos(4πN·t + φ) a une moyenne nulle sur une période : il reste la [[puissancemoy|puissance moyenne]] P = U·I·cos φ.</p><p>Avec φ = 0, le même calcul donne la moyenne de i² : I_m²/2 = I².</p>'},
    ...VF([
    ['U·I·cos φ + U·I·cos(4πN·t + φ)',true,'Oui : le ½ du produit de deux cosinus donne U·I·cos φ et U·I·cos(4πN·t + φ).'],
    ['2U·I·cos φ + 2U·I·cos(4πN·t + φ)',false,'Tu as oublié le ½ de la formule du produit de deux cosinus : le facteur 2 reste.','Le produit de deux cosinus vaut une demi-somme : que devient le 2 ?'],
    ['U·I + U·I·cos(4πN·t + φ)',false,'Tu as oublié cos φ dans le terme constant : c’est lui qui dépend du déphasage.','Le terme constant vient de cos(a − b) : que vaut a − b ?']])}},
{cle:'facteur-puissance',beat:8,scene:'circuit',set:CI({jeu:'gbf',Nt:NT(N_ECRAN),amp:1,vol:1,lec:1,lecV:`${Uv} V`,lecA:`${I125v} mA`,tit:'Le facteur de puissance',sub:`*U* = ${Uv} V · *I* = ${I125v} mA · |*φ*| = ${phiDeg}°`}),sujet:'la puissance moyenne P = U·I·cos φ',
  text:['cos φ est le [[facteurpuissance|facteur de puissance]].','La puissance moyenne reçue par le circuit vaut P = ?'],
  verifie:{...VF([
    [`${Pmv} mW`,true,`Oui : P = ${Uv} × ${fr(I125*1e-3,3)} × cos ${phiDeg}° ≈ ${Pmv} mW.`],
    [`${d0(P_125_FAUX_COS*1e3)} mW`,false,'Tu as oublié cos φ : P = U·I·cos φ, pas U·I.','Qu’est-ce qui manque dans U·I pour obtenir la puissance moyenne ?'],
    [`${fr(P_125_FAUX_RAD*1e3,1)} mW`,false,`Tu as calculé cos ${phiDeg} avec la calculatrice en radians. Mets-la en degrés, ou écris φ en radians.`,'Une puissance moyenne reçue peut-elle être négative ici ? Vérifie le mode de la calculatrice.']]),
    apres:{html:`<p>P = ${Uv} × ${fr(I125*1e-3,3)} × cos ${phiDeg}° ≈ ${Pmv} mW. Une puissance moyenne reçue négative signale une calculatrice en radians.</p>`}}},
{cle:'z-r',beat:8,scene:'circuit',set:CI({jeu:'gbf',Nt:NT_N0,amp:1,vol:1,lec:0,lecV:`${Uv} V`,lecA:`${I0v} mA`,tit:'D’où vient *Z*_{0} ?',sub:'*N* = *N*_{0}'}),sujet:'pourquoi Z₀ = R + r à la résonance',
  text:['Le GBF fournit en moyenne la puissance P = U·I·cos φ.','Sur une période, où passe cette énergie ?'],
  deriv:[{tex:tx`P=U\,I\cos\varphi`,alt:'P = U I cos φ',r:'la puissance moyenne reçue'}],
  pari:{label:'Sur une période, P = ?',reveal:[{p:{lec:1},d:700}],
    apres:{tex:[[tx`P=(R+r)\,I^{2}`,'P = (R + r) I²'],[tx`U\,I_0=(R+r)\,I_0^{2}`,'U I₀ = (R + r) I₀²'],[tx`Z_0=\dfrac{U}{I_0}=R+r`,'Z₀ = U/I₀ = R + r']],
      html:`<p>La ligne s’écrit avec sa raison : l’effet Joule dans R et r ; C et L rendent ce qu’ils reçoivent ; la moyenne de i² vaut I². À N₀, φ = 0 et cos φ = 1 : u et i sont en phase.</p><p>D’où I₀ = U/(R + r) = ${I0v} mA : à la résonance, le circuit ne s’oppose au courant que par ses résistances.</p>`},
    ...VF([
    ['(R + r)·I²',true,'Oui : sur une période, C et L rendent ce qu’ils reçoivent ; seules R et r dissipent, et la moyenne de i² vaut I².'],
    ['R·I²',false,'Tu as oublié la résistance de la bobine : elle chauffe comme R.','Qui chauffe dans le circuit ? Compte toutes les résistances.'],
    ['0',false,'Tu penses que L et C se compensent et que rien ne reste. Ils se compensent, mais R et r chauffent : P n’est pas nulle.','Dans la leçon précédente, qu’est-ce qui faisait baisser E_t ?']])}},
{cle:'demi-puissance',beat:8,scene:'courbe',set:RES({sm:1,bp:1,tit:'Pourquoi √2',sub:`*R* + *r* = ${RTv} Ω · *I*_{0} = ${I0v} mA`}),sujet:'la puissance à N₁ et N₂ : la moitié de P₀',
  text:['Toute l’énergie reçue est dissipée dans R et r : P = (R + r)·I².',`À la résonance, P₀ = ${P0v} W.`,'À N₁, où I = I₀/√2, P vaut…'],
  verifie:{...VF([
    [`${PN1v} W`,true,'Oui : P = (R + r)·I², et I² = I₀²/2 : P vaut la moitié de P₀.'],
    [`${fr(P_FAUX_RAC2,2)} W`,false,'Tu as divisé P₀ par √2, comme on divise I₀. Comme P suit I², c’est P₀ qui est divisée par 2.','P = (R + r)·I² : que devient P quand I est divisée par √2 ?'],
    [`${fr(P_FAUX_4,3)} W`,false,'Tu as divisé P₀ par 4, comme si I valait I₀/2. À I₀/√2, P vaut P₀/2.','À N₁, I vaut I₀/√2, pas I₀/2.']]),
    reveal:[{p:{pw:1},d:800}],
    apres:{html:'<p><b>La bande passante est la bande où le circuit reçoit au moins la moitié de P₀ : d’où I₀/√2, et non I₀/2.</b></p>'}}},

/* ===== 9. mesurer ===== */
{cle:'montage',beat:9,scene:'circuit',set:CI({jeu:'gbf',Nt:NT_N0,amp:1,vol:1,lec:1,lecV:`${fr(U_GBF_CHUTE,1)} V`,lecA:'',osc:1,tit:'Mesurer',sub:'voie *Y*_{1} aux bornes du GBF · voie *Y*_{2} aux bornes de *R*'}),sujet:'garder U constante pendant le balayage',
  text:['Pour tracer I(N), on change N au GBF et on lit I à l’ampèremètre.',`Près de N₀, le voltmètre passe de ${Uv} à ${fr(U_GBF_CHUTE,1)} V.`,'Avant de lire I :'],
  verifie:{...VF([
    ['je ramène U à sa valeur de départ',true,`Oui : on règle le GBF à chaque fréquence pour que U reste à ${Uv} V.`],
    ['je garde le bouton du GBF au même cran',false,'Tu as supposé que le bouton du GBF fixe U. Près de N₀, U baisse malgré le même réglage : contrôle-la au voltmètre.','Que lit le voltmètre quand N approche de N₀ ?'],
    [`je lis I et je note U = ${Uv} V`,false,`Tu as noté la tension de départ, pas celle que lit le voltmètre. Ce point est mesuré sous ${fr(U_GBF_CHUTE,1)} V : son I est trop bas, et le sommet de la courbe s’aplatit.`,'Sous quelle tension ce point a-t-il réellement été mesuré ?']]),
    apres:{html:'<p>Près de N₀, le circuit appelle plus de courant et la tension du GBF baisse. Si U changeait avec N, I changerait aussi pour cette raison, et la courbe ne dirait plus rien du circuit.</p>'}}},

/* ===== 10. retour à l'énigme ===== */
{cle:'retour',beat:10,scene:'courbe',set:RES({sm:1,c2:1,mk:1,vo:1,lc:0,Nm:N0,Rm:RT,tit:'Retour à l’énigme',sub:`*R* + *r* = ${RTv} Ω et ${RT2v} Ω`}),sujet:'le circuit suit le rythme du GBF et répond le plus fort à sa fréquence propre',
  text:()=>[rappelGBF(),'Le circuit suit toujours le rythme de l’excitateur, mais son amplitude dépend de l’écart entre ce rythme et le sien.','Elle est la plus grande à N₀ : u et i sont en phase, et seules R et r limitent le courant. La seconde bouteille de Lodge débordait au même accord.',{t:'Le GBF impose sa fréquence ; le circuit répond le plus fort quand cette fréquence est la sienne.',fort:true}]},

/* ===== 11. au bac ===== */
{cle:'bac',beat:11,scene:'courbe',tag:'exercice de la leçon · pas le texte du sujet',set:BACD({tit:'Exercice sur les valeurs de SM 2026 N',sub:`*L* = ${fr(BAC.L*1e3,1)} mH · *C* = ${fr(BAC.C*1e9,0)} nF · *U* = ${d1(BAC.U)} V`}),sujet:'les données qui servent à calculer N₀',
  text:['Cet exercice est celui de la leçon, bâti sur les valeurs L et C du sujet SM 2026 N. Ce n’est pas le texte du sujet.','Trois questions : a. calculer N₀ ; b. déterminer la résistance totale ; c. déterminer la bande passante, puis Q.','Pour calculer N₀, quelles données ?'],
  verifie:{...VF([
    ['les valeurs de L et de C',true,'Oui : N₀ = 1/(2π√(LC)). Le document ne sert qu’à contrôler.'],
    ['les valeurs de L, de C et de R + r',false,'Tu as mis R + r dans N₀. La résistance baisse le sommet ; elle ne déplace pas N₀.','Dans la leçon sur les oscillations libres, T₀ dépendait-elle de R ?'],
    ['la position du sommet du document',false,'Tu as lu N₀ sur le document. Calculer demande l’expression de N₀ et les valeurs de L et C ; la lecture ne sert qu’à contrôler.','« Calculer » demande l’expression et les valeurs ; la lecture ne vient qu’en contrôle.']]),
    apres:{html:'<p>N₀ ne dépend que de L et C : on la calcule, le document sert à contrôler. R + r servira en b.</p>'}}},
{cle:'bac-ed',beat:11,scene:'courbe',set:BACD({tit:'Exercice sur les valeurs de SM 2026 N',sub:`*L* = ${fr(BAC.L*1e3,1)} mH · *C* = ${fr(BAC.C*1e9,0)} nF · *U* = ${d1(BAC.U)} V`}),sujet:'la rédaction des questions a, b et c',
  text:['Voici comment on rédige ces trois questions, ligne après ligne.'],
  deriv:[
    {tex:tx`\begin{aligned}N_0&=\dfrac{1}{2\pi\sqrt{LC}}\\&=\dfrac{1}{2\pi\sqrt{${TN(BAC.L*1e3,1)}\times10^{-3}\times${TN(BAC.C*1e9,0)}\times10^{-9}}}\\&\approx${TN(BAC.N0/1e3,2)}\times10^{3}\ \mathrm{Hz}\end{aligned}`,alt:`N₀ = 1/(2π√(LC)) ≈ ${fr(BAC.N0/1e3,2)} × 10³ Hz`,r:'L et C seuls ; R n’y entre pas. Je convertis mH et nF avant tout.'},
    {p:{mk:1},d:800,tex:tx`I_0=${TN(BAC.I0*1e3,0)}\ \mathrm{mA}\ \text{vers}\ ${TN(BAC.N0/1e3,1)}\ \mathrm{kHz}`,alt:`I₀ = ${d0(BAC.I0*1e3)} mA vers ${kHz(BAC.N0)} kHz`,r:'contrôle : le sommet tombe bien à N₀.'},
    {tex:tx`\begin{aligned}R+r&=Z_0=\dfrac{U}{I_0}\\&=\dfrac{${TN(BAC.U,1)}}{${TN(BAC.I0,3)}}=${TN(BAC.Rt,0)}\ \Omega\end{aligned}`,alt:`R + r = Z₀ = U/I₀ = ${d1(BAC.U)}/${fr(BAC.I0,3)} = ${d0(BAC.Rt)} Ω`,r:'à la résonance seulement, comme avec la puissance. L’expression littérale d’abord.'},
    {p:{bp:1,bpd:0},d:900,tex:tx`\dfrac{I_0}{\sqrt{2}}=${TN(BAC.Idemi*1e3,1)}\ \mathrm{mA}`,alt:`I₀/√2 = ${d1(BAC.Idemi*1e3)} mA`,r:'je trace la droite à I₀/√2 et je lis les deux intersections.'},
    {p:{bp:1,bpd:1},d:900,tex:tx`N_1\approx${TN(BAC.N1lu,1)}\ \mathrm{kHz},\ N_2\approx${TN(BAC.N2lu,1)}\ \mathrm{kHz},\ \Delta N\approx${TN(BAC.dNlu,1)}\ \mathrm{kHz}`,alt:`N₁ ≈ ${d1(BAC.N1lu)} kHz, N₂ ≈ ${d1(BAC.N2lu)} kHz, ΔN ≈ ${d1(BAC.dNlu)} kHz`,r:'deux intersections, de part et d’autre de N₀.'},
    {tex:tx`Q=\dfrac{N_0}{\Delta N}\approx\dfrac{${TN(BAC.N0/1e3,2)}}{${TN(BAC.dNlu,1)}}\approx${TN(BAC.Qlu,1)}`,alt:`Q = N₀/ΔN ≈ ${fr(BAC.N0/1e3,2)}/${d1(BAC.dNlu)} ≈ ${d1(BAC.Qlu)}`,r:'contrôle : Q > 1, le pic est visible ; il serait plus aigu avec moins de R.'}]},
{cle:'bac2-n0',beat:11,scene:'courbe',set:BACD({c2:0,tit:'À toi',sub:`même *L*, même *C* · *R* + *r* = ${d0(BAC.Rt2)} Ω`}),sujet:'N₀ ne dépend pas de R',
  text:[`Même circuit, avec R + r = ${d0(BAC.Rt2)} Ω et la même tension U = ${d1(BAC.U)} V.`,'La nouvelle courbe a son sommet à N₀ = ?'],
  verifie:{...VF([
    [`${kHz(BAC.N0)} kHz`,true,'Oui : N₀ ne dépend que de L et C, comme dans le calcul précédent.'],
    [`${kHz(BAC.N0faux1*1e3)} kHz`,false,`Tu as divisé N₀ par ${fr(BAC.Rt/BAC.Rt2,0)}, comme si N₀ était proportionnelle à R. La résistance ne déplace pas N₀.`,'N₀ = 1/(2π√(LC)) : R y figure-t-elle ?'],
    [`${kHz(BAC.N0faux2*1e3,0)} kHz`,false,`Tu as multiplié N₀ par ${fr(BAC.Rt/BAC.Rt2,0)}, comme si N₀ était proportionnelle à 1/R. La résistance ne déplace pas N₀.`,'N₀ = 1/(2π√(LC)) : R y figure-t-elle ?']]),
    reveal:[{p:{c2:1},d:1400}]}},
{cle:'bac2-n2',beat:11,scene:'courbe',set:BACD({c2:1,b2a:1,tit:'À toi',sub:`*Q* = ${d1(BAC.Q2aff)} · *N*_{1} = ${fr(BAC.N1aff,2)} kHz`}),sujet:'N₂ à partir de Q et de N₁',
  text:[`Pour R + r = ${d0(BAC.Rt2)} Ω, le facteur de qualité est Q = ${d1(BAC.Q2aff)}, et N₁ = ${fr(BAC.N1aff,2)} kHz.`,'N₂ = ?'],
  verifie:{...VF([
    [`${kHz(BAC.N2*1e3)} kHz`,true,`Oui : ΔN = N₀/Q ≈ ${kHz(BAC.dNdeQ*1e3)} kHz, donc N₂ = N₁ + ΔN ≈ ${kHz(BAC.N2*1e3)} kHz.`],
    [`${kHz(BAC.N2faux1*1e3)} kHz`,false,'Tu as pris ΔN = N₀/Q pour N₂. N₂ = N₁ + ΔN.','N₂ est une fréquence au-dessus de N₀, pas un écart.'],
    [`${kHz(BAC.N2faux2*1e3)} kHz`,false,'Tu as ajouté ΔN à N₀ au lieu de N₁. La bande commence en N₁ : N₂ = N₁ + ΔN.','ΔN se compte à partir de N₁.']]),
    reveal:[{p:{b2b:1},d:900}]}},
{cle:'bac2-p',beat:11,scene:'courbe',set:BACD({c2:1,b2a:1,b2b:1,mk2:1,tit:'À toi',sub:`*U* = ${d1(BAC.U)} V · *R* + *r* = ${d0(BAC.Rt2)} Ω`}),sujet:'la puissance moyenne à la résonance',
  text:['À la résonance, la puissance moyenne reçue par le circuit vaut P = ?'],
  verifie:{...VF([
    [`${fr(BAC.P2,1)} W`,true,`Oui : I₀ = U/(R + r) = ${fr(BAC.I02,2)} A, donc P = U·I₀·cos 0 = ${fr(BAC.P2,1)} W.`],
    [`${fr(BAC.P2faux1,1)} W`,false,'Tu as multiplié les valeurs maximales U_m et I_m. La formule P = U·I·cos φ prend des valeurs efficaces.','P = U·I·cos φ : U et I sont-elles des valeurs efficaces ?'],
    [`${fr(BAC.P2faux2,2)} W`,false,'Tu as pris cos φ = 1/√2, qui appartient à la bande passante. À la résonance, φ = 0 et cos φ = 1.','Que vaut φ à N₀ ?']]),
    apres:{tex:[[tx`I_0=\dfrac{U}{R+r}=${TN(BAC.I02,2)}\ \mathrm{A}`,`I₀ = U/(R + r) = ${fr(BAC.I02,2)} A`],[tx`P=U\,I_0\cos 0=${TN(BAC.P2,1)}\ \mathrm{W}`,`P = U I₀ cos 0 = ${fr(BAC.P2,1)} W`]],html:`<p>Contrôle : (R + r)·I₀² = ${fr(BAC.Rt2*BAC.I02**2,1)} W.</p>`}}},
{cle:'bac-redige',beat:11,scene:'circuit',set:CI({jeu:'gbf',amp:1,tit:'Sujet SM 2016 N',sub:`*I*_{0} = ${sciF(S16.I0*1e3,2)} mA`}),sujet:'rédiger la puissance moyenne à une limite de la bande passante',
  text:['Bac SM 2016, session normale, une question neuve. Un GBF délivre u(t) = 3√2·cos(2π·N·t), en volts, à un circuit RLC série de résistances R₁ et r₀, notées R et r sur le schéma.',
    `« A la résonance, l’ampèremètre indique la valeur I₀ = ${sciH(S16.I0*1e3,2).replace(/\s×\s/,'.')} mA. »`,
    '« Calculer la puissance électrique moyenne, consommée par effet joule, dans le circuit quand la fréquence prend l’une des valeurs limitant la bande passante. »'],
  redige:{sur:0.5,consigne:'Prends une feuille. Écris ta réponse comme au bac : l’expression littérale d’abord, puis la valeur. Ensuite, on compare.',
    indices:['Que vaut l’intensité efficace I à une limite de la bande passante, par rapport à I₀ ?','La puissance dissipée suit I². Compare-la à celle de la résonance, où P₀ = U·I₀.'],
    lignes:[
      {t:'J’ai écrit la puissance : P~=~(R₁~+~r₀)·I², ou P~=~U·I·cos~φ.',p:0.125},
      {t:'J’ai écrit qu’à une limite de la bande, I~=~I₀/√2, ou que P~=~P₀/2.',p:0.125},
      {t:`J’ai l’expression littérale : P~=~U·I₀/2, avec U~=~${fr(S16.U,0)}~V, la valeur efficace.`,p:0.125},
      {t:`J’ai la valeur avec son unité : P~≈~${fr(S16.P,2)}~W.`,p:0.125}],
    note:'Le sujet compte 0,5 point pour cette question. Le partage ligne par ligne est le nôtre. Calculer d’abord R₁ + r₀ = U/I₀, puis (R₁ + r₀)·I₀²/2, vaut la ligne 3.'}},

/* ===== 12. bilan ===== */
{cle:'q1',beat:12,scene:'quiz',set:{qi:0,rv:0},sujet:'la droite de la bande passante, I₀/√2',
  text:[`Une copie : « I₀ = ${d0(Q1_COPIE.I0*1e3)} mA. Je trace I = I₀/2 = ${d0(Q1_COPIE.faux*1e3)} mA et je lis ΔN entre les deux points. » Quelle est son erreur, s’il y en a une ?`],
  verifie:{...VF([
    [`la droite : I₀/√2 = ${d0(Q1_COPIE.juste*1e3)} mA, pas I₀/2`,true,`Oui : la bande passante à −3 dB est I ≥ I₀/√2 = ${d0(Q1_COPIE.juste*1e3)} mA.`],
    ['la lecture : ΔN va de N₀ à N₂',false,'Tu as pris la demi-bande. ΔN va de N₁ à N₂, et la copie le lit bien entre les deux points.','ΔN est la largeur de la bande : de N₁ à N₂, ou de N₀ à N₂ ?'],
    ['aucune : −3 dB, c’est la moitié de I₀',false,'Tu as pris −3 dB pour la moitié de I. C’est la moitié de la puissance : I est divisée par √2.','Si P est divisée par 2, par combien I est-elle divisée ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q2',beat:12,scene:'quiz',set:{qi:1,rv:0},sujet:'l’impédance à la résonance, Z₀ = R + r',
  text:['Une copie : « À la résonance, L et C se compensent, donc Z₀ = 0 et I₀ est infinie. » Quelle est son erreur, s’il y en a une ?'],
  verifie:{...VF([
    ['R et r restent : Z₀ = R + r',true,'Oui : L et C se compensent, mais R et r limitent le courant : I₀ = U/(R + r).'],
    ['il reste R seule : Z₀ = R',false,'Tu as oublié la résistance de la bobine. Elle est en série avec R : Z₀ = R + r.','Qui d’autre que R limite le courant dans la maille ?'],
    ['aucune : rien ne limite le courant',false,'Tu as pensé qu’une fois L et C compensées, rien ne limite le courant. R et r le limitent : I₀ est finie.','L’ampèremètre mesure-t-il un courant infini à la résonance ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'q3',beat:12,scene:'quiz',set:{qi:2,rv:0},sujet:'Z = U/I avec deux valeurs efficaces',
  text:[`Une copie (le circuit de la leçon) : « À ${d0(Q3_COPIE.N)} Hz : U_m = ${Umv} V, I = ${d0(Q3_COPIE.I*1e3)} mA. Z = U/I = ${d1(U_EFF)}/${fr(Q3_COPIE.I,3)} = ${d0(Q3_COPIE.Z)} Ω. » Quelle est son erreur, s’il y en a une ?`],
  verifie:{...VF([
    ['aucune : les deux valeurs sont efficaces',true,`Oui : U = ${d1(U_EFF)} V et I = ${d0(Q3_COPIE.I*1e3)} mA sont deux valeurs efficaces ; U_m = ${Umv} V est l’amplitude.`],
    ['une erreur : il faut U_m au numérateur',false,`Tu as pris l’amplitude U_m avec une valeur efficace I : ${Umv}/${fr(Q3_COPIE.I,3)} = ${d0(Q3_COPIE.Zmax)} Ω. Z = U/I demande deux valeurs efficaces.`,'U_m est une amplitude, I une valeur efficace : la copie en a-t-elle pris deux efficaces ?'],
    ['une erreur : Z est toujours égale à R + r',false,`Tu as pris Z = R + r = ${RTv} Ω, vrai seulement à N₀. À ${d0(Q3_COPIE.N)} Hz, Z se mesure avec U/I.`,'Z = R + r est-elle vraie à toutes les fréquences ?']]),
    reveal:[{p:{rv:1},d:1200}]}},
{cle:'fin',beat:12,scene:'end',seq:[{p:{n:6},d:3600,w:300}],
  text:['Fin de la séance.'],html:()=>profileHTML()}
];
// les étapes à geste : « Suivant » attend les réglages
STEPS.forEach(st=>{if(st.ctl==='nr')st.need=()=>S.nrN0R.length>=2&&S.nrCrans.length>=3;});

// une espace insécable avant « % » ; un nombre ne se sépare pas de son unité
const pct=s=>typeof s==='string'?s.replace(/(\d) %/g,'$1\u202f%').replace(/(\d) (µJ|µF|mH|nF|ms|mA|mW|kΩ|Ω|µs|mJ|kHz|Hz|V|H|A|J|F|W|s)(?=[\s.,;:)<]|$)/g,'$1\u00a0$2'):s;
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
  frequencepropre:{t:'fréquence propre',d:'La fréquence <i>N</i><sub>0</sub> = 1/<i>T</i><sub>0</sub> = 1/(2π√(<i>LC</i>)) des oscillations libres d’un circuit : le nombre d’oscillations par seconde, en hertz.'},
  gbf:{t:'GBF',d:'Générateur basse fréquence : il délivre une tension sinusoïdale dont on règle la fréquence <i>N</i> et la valeur.'},
  forcees:{t:'oscillations forcées',d:'Des oscillations qu’un générateur impose au circuit : en régime permanent, elles ont la fréquence du générateur, pas la fréquence propre du circuit.'},
  excitateur:{t:'excitateur',d:'Le système qui impose ses oscillations : ici le GBF.'},
  resonateur:{t:'résonateur',d:'Le système qui reçoit l’excitation : ici le circuit RLC série.'},
  efficace:{t:'valeur efficace',d:'La valeur efficace d’une tension sinusoïdale est <i>U</i> = <i>U</i><sub>m</sub>/√2, celle d’une intensité <i>I</i> = <i>I</i><sub>m</sub>/√2. Un voltmètre ou un ampèremètre en mode alternatif l’affiche.'},
  dephasage:{t:'déphasage',d:'Le décalage entre deux grandeurs sinusoïdales de même fréquence : |<i>φ</i>| = 2π·<i>τ</i>/<i>T</i>, où <i>τ</i> est le décalage horaire entre deux maxima voisins et <i>T</i> la période.'},
  impedance:{t:'impédance',d:'<i>Z</i> = <i>U</i>/<i>I</i> : le rapport des valeurs efficaces de la tension et de l’intensité, en ohms (Ω). Elle dépend de la fréquence.'},
  resonance:{t:'résonance d’intensité',d:'Le phénomène où l’intensité efficace est maximale : elle l’est quand la fréquence du GBF est la fréquence propre <i>N</i><sub>0</sub> du circuit.'},
  acuite:{t:'aiguë',d:'L’acuité de la résonance est d’autant plus grande que le pic de la courbe <i>I</i>(<i>N</i>) est étroit.'},
  bandepassante:{t:'bande passante à −3 dB',d:'L’ensemble des fréquences où <i>I</i> ≥ <i>I</i><sub>0</sub>/√2. Sa largeur est Δ<i>N</i> = <i>N</i><sub>2</sub> − <i>N</i><sub>1</sub>.'},
  facteurqualite:{t:'facteur de qualité',d:'<i>Q</i> = <i>N</i><sub>0</sub>/Δ<i>N</i>, sans unité. Plus il est grand, plus la résonance est aiguë.'},
  surtension:{t:'surtension',d:'Une tension efficace aux bornes d’un dipôle, ici le condensateur, plus grande que celle du générateur.'},
  puissanceinst:{t:'puissance instantanée',d:'<i>p</i>(<i>t</i>) = <i>u</i>(<i>t</i>)·<i>i</i>(<i>t</i>) : la puissance reçue par le circuit à l’instant <i>t</i>, en watts. Elle peut être négative.'},
  puissancemoy:{t:'puissance moyenne',d:'La moyenne de <i>p</i>(<i>t</i>) sur une période : <i>P</i> = <i>U</i>·<i>I</i>·cos <i>φ</i>, en watts.'},
  facteurpuissance:{t:'facteur de puissance',d:'cos <i>φ</i> : le facteur par lequel on multiplie <i>U</i>·<i>I</i> pour obtenir la puissance moyenne <i>P</i>.'},
};
Object.values(mots).forEach(m=>{m.d=pct(m.d);});

/* ---------- la fin : une ligne de résultat, les exercices, le détail ---------- */
const bet=k=>{const st=STEPS.find(s=>s.cle===k),j=S.first[k];return (!st||j==null)?null:!!st.pari.opts[j].juste;};
function profileHTML(){
  const {phrase}=ctx.bilan();
  const P=STEPS.filter(s=>s.pari&&!s.verifie&&!s.pari.opts.some(o=>o.ok)),pv=P.filter(s=>bet(s.cle)!=null);
  const Q=[['q1','la droite de la bande passante'],['q2','l’impédance à la résonance'],['q3','Z = U/I avec deux valeurs efficaces']];
  const res=Q.map(([k])=>ctx.juste(k));
  const ligne=`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${ix(Q[i][1])}</li>`).join('');
  const bets=[];
  const T=(k,oui,non)=>{const b=bet(k);if(b!=null)bets.push(b?oui:non);};
  T('gbf-pari','tu avais prévu que le courant prend la fréquence du GBF','« à la fréquence propre » ou « les deux mêlées » t’a tenté');
  T('lodge-pari','tu avais prévu qu’une seule position du curseur fait déborder la bouteille','« toutes les positions » ou « de plus en plus loin » t’a tenté');
  T('decalage-pari','tu avais prévu que les maxima de u et de i ne coïncident pas, sans être en opposition','« au même instant » ou « en opposition » t’a tenté');
  T('i0-pari','tu avais prévu que l’amplitude se stabilise','« sans limite » ou « elle s’éteint » t’a tenté');
  T('phase-pari','tu avais prévu que le décalage s’annule à N₀','« un quart de période » ou « le plus grand » t’a tenté');
  T('balayage-pari','tu avais prévu que I redescend après N₀','« I continue d’augmenter » ou « I reste égale à I₀ » t’a tenté');
  T('r-pari','tu savais que R ne déplace pas N₀','tu avais cru que R déplace la fréquence de résonance');
  T('aigu-pari','tu avais prévu que le pic est plus large avec plus de résistance','tu avais cru qu’une résistance plus grande rend le pic plus aigu');
  T('surtension-pari','tu avais prévu que U_C dépasse U à la résonance','tu avais cru que U_C ne dépasse pas U');
  return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/rlc-force/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length?`<p class="small">Tes paris : ${ix(bets.join(' ; '))}.</p>`:''}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Le rythme imposé, l’excitateur et le résonateur, la surtension : l’exercice 4. La fréquence propre N₀ : l’exercice 1.</li><li>Le déphasage et le décalage horaire : l’exercice 2. L’impédance et les valeurs efficaces : l’exercice 3.</li><li>La bande passante, Q et la résistance : l’exercice 5. La puissance : l’exercice 6.</li><li>Un sujet complet : les exercices 7 et 8.</li></ol></div></details>`;
}

/* ---------- contrôles par étape : N et R, à crans ---------- */
const CRANS_N=[60,80,100,120,140,150,N0,170,180,200,250,300], I_N0=CRANS_N.indexOf(N0), CRANS_R=[R_OHM,R_OHM2];
S.nrN0R=[];S.nrCrans=[];S.nrPos=null;
const CTL={
  nr:{html:()=>`<div class="ctl"><div class="rl-cur">`
      +`<label><span><i>N</i></span><input id="sl-N" type="range" min="0" max="${CRANS_N.length-1}" step="1" value="3" aria-label="N"><output id="so-N" for="sl-N"></output></label>`
      +`<label><span><i>R</i></span><input id="sl-R" type="range" min="0" max="${CRANS_R.length-1}" step="1" value="0" aria-label="R"><output id="so-R" for="sl-R"></output></label>`
      +`</div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="nrauto">Montre-moi un exemple</button></div></div><p class="ctl-note" id="nrfb"></p>`,
    init(st){const sc=scenes.courbe,fb=$('#nrfb'),fige=()=>{ctx.stop();Object.assign(sc.p,st.pre||st.base);},SN=$('#sl-N'),SR=$('#sl-R'),oN=$('#so-N'),oR=$('#so-R');
      const val=()=>({n:+SN.value,r:+SR.value});
      const lab=()=>{const {n,r}=val();oN.textContent=`${fr(CRANS_N[n],0)} Hz`;oR.textContent=`${fr(CRANS_R[r],0)} Ω`;};
      const note=()=>{const {n,r}=val(),Nm=CRANS_N[n],Rt=CRANS_R[r]+R_BOB,fait=S.nrN0R.length>=2&&S.nrCrans.length>=3;
        const tau=tauH(Nm,Rt),phi=phiAbs(Nm,Rt);
        fb.innerHTML=ix(`<i>R</i> + <i>r</i> = ${fr(Rt,0)} Ω ; <i>N</i> = ${fr(Nm,0)} Hz ; <i>I</i> = ${fr(Ieff(Nm,Rt)*1e3,0)} mA.<br>${S.nrN0R.includes(0)?'✓':'·'} <i>N</i><sub>0</sub> avec <i>R</i> = ${fr(R_OHM,0)} Ω · ${S.nrN0R.includes(1)?'✓':'·'} <i>N</i><sub>0</sub> avec <i>R</i> = ${fr(R_OHM2,0)} Ω · ${S.nrCrans.length>=3?'✓':'·'} trois valeurs de <i>N</i> (${Math.min(3,S.nrCrans.length)}/3)${fait?'.<br><b>À N₀, u et i sont en phase pour toute R ; loin de N₀, le décalage grandit et I baisse.</b>':''}`);};
      const poser=(k,v,marquer)=>{if(k==='N')SN.value=v;else SR.value=v;const {n,r}=val();sc.p.Nm=CRANS_N[n];sc.p.Rm=CRANS_R[r]+R_BOB;sc.render();lab();
        S.nrPos={n,r};
        if(marquer){if(k==='N'&&!S.nrCrans.includes(n))S.nrCrans.push(n);if(n===I_N0&&!S.nrN0R.includes(r))S.nrN0R.push(r);if(k==='R'&&n===I_N0&&!S.nrN0R.includes(r))S.nrN0R.push(r);}
        note();ctx.majNav();};
      let seq=0,enCours=false;
      [['N',SN],['R',SR]].forEach(([k,el])=>el.addEventListener('input',()=>{seq++;enCours=false;fige();poser(k,el.value,true);}));
      // l'exemple : N₀ avec chaque résistance, puis deux autres valeurs de N, un geste à la fois
      $('#nrauto').addEventListener('click',()=>{if(enCours)return;fige();enCours=true;const mon=++seq;
        const gestes=[['N',I_N0],['R',1],['R',0],['N',2],['N',9]];
        gestes.forEach(([k,v],j)=>setTimeout(()=>{if(mon!==seq||ctx.etape()!==st)return;poser(k,v,true);if(j===gestes.length-1)enCours=false;},j*800));});
      if(S.nrPos)setTimeout(()=>{if(ctx.etape()===st){poser('N',S.nrPos.n,false);poser('R',S.nrPos.r,false);}},900);
      else {lab();note();}}}
};

// « Passer » : un bouton du panneau mène à une autre étape
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);

return {BEATS,STEPS,autrement:AUTREMENT,CTL,mots,
  reset(){S.nrN0R=[];S.nrCrans=[];S.nrPos=null;},
  plain:s=>s.replace(/[ \u00a0\u202f]?%/g,' pour cent').replace(/Ω/g,' ohms').replace(/µ/g,'micro').replace(/π/g,' pi ').replace(/φ/g,' phi ').replace(/τ/g,' tau ').replace(/Δ/g,' delta '),
  demonter(){root.removeEventListener('click',surSaut);}};
});
}
