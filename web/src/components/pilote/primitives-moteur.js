/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Primitives et calcul intégral », première leçon du chapitre « calcul intégral » (format v3).
 * Plan d'auteur : docs/refonte/specs/primitives.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Douze parties : l'énigme (le segment de parabole
 * d'Archimède), ce qu'il faut savoir (un test sur les dérivées), l'aire qui grandit (la bande fine, la primitive), les primitives de x² (la constante, la
 * famille, une condition), les formules (usuelles, puis dérivées lues à l'envers, le rappel du milieu),
 * l'intégrale (F(b) − F(a)), les propriétés, les aires, le retour à l'énigme, deux extraits du bac (2024
 * et 2020), le programme SM (x^r, arctan), le bilan.
 *
 * Les scènes vivent dans primitives-scenes-{a,c}.js, les outils et les nombres dans primitives-outils.js ;
 * le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur
 * calculée n'est tapée à la main : elle sort d'un calcul de primitives-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./primitives-autrement";
import * as T from "./primitives-outils";
import { scenesA, P_AIRE } from "./primitives-scenes-a";
import { scenesC } from "./primitives-scenes-c";

const { fr, ent, M, outilsScene, fracTxt, fracTex, z2, z3 } = T;
const NNB = " ";
const R = String.raw;

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,hooks,S}=ctx;
const $=ctx.$;
const O=outilsScene(ctx);
const {ty}=O;

const I=x=>`<i>${x}</i>`;
const x_=I('x'), f_=I('f'), F_=I('F'), u_=I('u'), g_=I('g'), h_=I('h');
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const x2=sup(x_,'2');
const fx_=`${f_}(${x_})`;
// l'état complet d'une figure : tout est redit, rien n'est hérité de la figure d'avant
const Z=(f,o={})=>({...P_AIRE,f,...o});
const m=(tex,alt)=>M(tex,alt);
const MD=(tex,alt)=>`<div class="formula"><span class="m" data-display="1" data-tex="${String(tex).replace(/"/g,'&quot;')}">${alt}</span></div>`;
const FR=x=>fracTxt(x);          // 7/3 ; −2/3
const FT=x=>fracTex(x);          // \dfrac{7}{3}
// « unité d’aire » au singulier sous 2, comme le français l’écrit ; l’option ne finit pas par « u.a. » : le lecteur ajoute son point
const UAL=v=>Math.abs(v)>=2?'unités d’aire':'unité d’aire';
const TF=x=>fracTex(x).replace('dfrac','tfrac');

// le bilan : trois copies d’élèves
const Q1=T.Q1,Q2=T.Q2,Q3=T.Q3;
const COPIES=[
  {tag:'Copie 1 sur 3',copie:[`*f*(*x*) = *x* − 2. ∫_{${Q1.a}}^{${Q1.b}} *f*(*x*) d*x* = ${ent(Q1.v)},`,`donc l’aire du domaine limité par la courbe,`,`l’axe des abscisses et les droites *x* = ${Q1.a} et *x* = ${Q1.b}`,`vaut ${ent(Q1.v)} u.a.`],lignes:[`*f* ≤ 0 sur [${Q1.a} ; ${Q1.b}] : l’intégrale est négative`,`l’aire est son opposée : ${ent(Q1.aire)} u.a.`]},
  {tag:'Copie 2 sur 3',copie:[`∫_{0}^{1} 2*x*(*x*² + 1) d*x* = (∫_{0}^{1} 2*x* d*x*) × (∫_{0}^{1} (*x*² + 1) d*x*)`,`= ${ent(Q2.g1)} × ${FR(Q2.g2)} = ${FR(Q2.g1*Q2.g2)}.`],lignes:['l’intégrale d’un produit n’est pas le produit des intégrales',`2*x*(*x*² + 1) = *u*′*u* : une primitive est (*x*² + 1)²/2`,`l’intégrale vaut 2 − 1/2 = ${FR(Q2.vrai)}`]},
  {tag:'Copie 3 sur 3',copie:[`Le repère est orthogonal : ${T.NI} = ${ent(Q3.i)} cm, ${T.NJ} = ${ent(Q3.j)} cm.`,`∫_{0}^{1} (e^{*x*} − *x*) d*x* = e − ${FR(1.5)},`,`donc l’aire du domaine vaut (e − ${FR(1.5)}) cm².`],lignes:[`1 u.a. = ${ent(Q3.i)} cm × ${ent(Q3.j)} cm = ${ent(Q3.u)} cm²`,`l’aire vaut ${ent(Q3.u)}(e − ${FR(1.5)}) = (${ent(Q3.u)}e − ${ent(Q3.u*1.5)}) cm² ≈ ${z2(Q3.aire)} cm²`]},
];
scenesA(ctx,O);
scenesC(ctx,O,COPIES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’aire qui grandit',court:'Aire'},{name:'Les primitives de x²',court:'Famille'},{name:'Les formules',court:'Formules'},{name:'L’intégrale',court:'Intégrale'},{name:'Les propriétés',court:'Règles'},{name:'Les aires',court:'Aires'},{name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Bac'},{name:'Programme SM',court:'SM'},{name:'Bilan',court:'Bilan'}
];
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
const PARI_NOTE='Pari noté. Regarde la suite.';
// l'énoncé d'un sujet, cité mot pour mot, et ce que la leçon admet : deux blocs séparés
const ENONCE=ls=>`<div class="pr-copie pr-sujet">${ls.map(l=>`<p>${l}</p>`).join('')}</div>`;
const ADMIS=(t,r)=>`<details class="pr-admis"><summary>Admis ici${r?` : ${r}`:''}</summary><p>${t}</p></details>`;
const COMMA=`<p class="pr-note">[a ; b] et [a, b] désignent le même intervalle ; le sujet écrit la virgule.</p>`;
const CAS=T.CAS;
const FAM=(k,o={})=>Z('fam',{k,c1:1,tgx:CAS[k].tg[0],...o});
const FAMFIN=k=>FAM(k,{c2:1,p5:1,l2:1,l3:1,x5:1,tgx:CAS[k].tg[1]});
const FAMREV=k=>[{p:{c2:1},d:1000},{p:{p5:1,l2:1,l3:1,x5:1,tgx:CAS[k].tg[1]},d:2000}];
const ETG='pour tout réel *x*';
const sSg=(a,b)=>`[${a}\u00a0;\u00a0${b}]`;

// les textes qui reviennent
const E_ARCH=T.ETAGES;
const UN=`(${sup(u_,I('n'))})′ = ${I('n')} ${u_}′ ${sup(u_,I('n')+'−1')}`;
const CT=m(R`\mathbb{R}`,'ℝ');
// les nombres des options de bac-2-calc : calculés (√4, le facteur x)
const V4=Math.sqrt(4), Cg=4/3*V4, Cg2=4/3*4;
const G4ok=4*(-1+Cg), G4s=4*(-1+Cg2), G4x=-1+Cg;
const STEPS=[

/* ===== 0. l'énigme : le segment d'Archimède ===== */
{cle:'archimede-pari',beat:0,scene:'aire',set:Z('arch',{c1:1,c2:1,p1:1,p2:1,p3:1,g1:1}),d:1,tag:'Archimède',sujet:'le segment de parabole et le triangle inscrit',
  text:['Au IIIᵉ siècle av. J.-C., Archimède compare ce segment de parabole, entre l’arc et la corde, au triangle inscrit de même base et de même hauteur.',{t:'Le segment, comparé au triangle…',fort:true}],
  pari:{tranche: "aire-borne", ...BET([['un tiers de plus que le triangle','Pari noté. Remplis les morceaux qui restent.',1],['la moitié de plus que le triangle','Pari noté. Remplis les morceaux qui restent.'],['le double du triangle','Pari noté. Remplis les morceaux qui restent.']]),
    reveal:[{p:{g2:1},d:800},{p:{r1:1},d:900,w:150}],
    apres:{html:'Le triangle est coloré ; les deux morceaux qui restent sont hachurés. Remplis-les de triangles.'}}},
{cle:'archimede-curseur',beat:0,scene:'aire',set:Z('arch',{c1:1,c2:1,p1:1,p2:1,p3:1,g1:1,g2:1,r1:1,x1:1,n:1}),d:1,ctl:'n',need:()=>!!(S.nOk||S.nMontre),needLabel:`Pousse jusqu’à l’étage ${E_ARCH}`,tag:'Archimède',sujet:'les étages de triangles et l’approche de 4/3',
  text:['Dans chaque morceau qui reste, Archimède inscrit un triangle de la même façon.','Ajoute des étages.',{t:'Archimède ajoute des triangles de plus en plus nombreux, puis conclut par un raisonnement par l’absurde.',fort:true},'Deux questions restent : pourquoi le total s’approche-t-il de ce nombre ? Et peut-on trouver l’aire sans empiler des triangles ?']},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'savoir',set:{q:1,qr:0,sh:0,r1:0,r2:0,r3:0,r4:0,r5:0,r6:0,r7:0},sujet:'la dérivée d’une puissance de fonction',
  text:['Avant de répondre, un test sur les dérivées.',{t:`Quelle est la dérivée de ${m('(x^{2}+1)^{3}','(x² + 1)³')} ?`,fort:true}],
  verifie:{...VF([
    [m('6x(x^{2}+1)^{2}','6x(x² + 1)²'),true,`Oui : ${UN}, avec ${u_} = ${x2} + 1, ${u_}′ = 2${x_} et ${I('n')} = 3.`],
    [m('3(x^{2}+1)^{2}','3(x² + 1)²'),false,`Tu as oublié la dérivée de ${x2} + 1. ${UN} : le facteur ${u_}′ = 2${x_} s’écrit.`,'Où est la dérivée de x² + 1 ?'],
    [m('6x(x^{2}+1)^{3}','6x(x² + 1)³'),false,`Tu as gardé l’exposant 3. Il baisse de 1 : ${UN}, donc (${x2} + 1)².`,'(uⁿ)′ fait baisser l’exposant de combien ?']]),
    reveal:[{p:{qr:1},d:500},{p:{sh:1},d:500,w:150},{p:{r1:1},d:300},{p:{r2:1},d:300},{p:{r3:1},d:300},{p:{r4:1},d:300},{p:{r5:1},d:300},{p:{r6:1},d:300},{p:{r7:1},d:300}]}},

/* ===== 2. l'aire qui grandit ===== */
{cle:'aire-borne',beat:2,scene:'aire',set:Z('para',{c1:1,r1:1,xb:1,l1:1,x4:1}),d:1,sujet:'l’aire sous une parabole quand la borne double',
  text:[`Note ${I('A')}(${x_}) l’aire sous la parabole, de 0 à ${x_}.`,{t:`La borne passe de 1 à 2 : l’aire ${I('A')}…`,fort:true}],
  pari:{...BET([[`est multipliée par ${ent(T.ETIRE.sx)}`,`La largeur double, mais la courbe monte aussi : en 2, elle atteint ${ent(T.fPar(2))}. Regarde.`],[`est multipliée par ${ent(T.ETIRE.sy)}`,`La hauteur au bout est multipliée par ${ent(T.ETIRE.sy)}, mais la largeur double aussi. Regarde.`],[`est multipliée par ${ent(T.AIRE.rapport)}`,`Oui : la région de 0 à 2 est celle de 0 à 1, étirée par ${ent(T.ETIRE.sx)} en largeur et par ${ent(T.ETIRE.sy)} en hauteur. Regarde.`,1]]),
    reveal:[{p:{xb:2,x1:1},d:2400},{p:{mv:1,g2:1,x3:1},d:1500,w:300}],
    apres:{html:`${I('A')}(2) vaut ${ent(T.AIRE.rapport)} fois ${I('A')}(1). L’aire ne suit ni la largeur seule, ni la hauteur seule : elle dépend de toute la courbe. D’où viennent ${z2(T.A(1))} et ${z2(T.A(2))} ? Regarde à quelle vitesse elle grandit.`}}},
{cle:'bande',beat:2,scene:'aire',set:Z('para',{c1:1,r1:1,xb:T.BANDE.x,r2:1,g1:1,b2:1,x7:1,l1:1,x4:1,h:T.BANDE.h0,hv:0}),d:1,sujet:'l’aire gagnée par une bande fine',
  text:['Le pourquoi : en PC et SVT, ce raisonnement n’est pas demandé à l’examen.',`Tu l’as fait pour 1/${x_} dans la leçon sur ln. Avance ${x_} d’un petit pas ${h_} : l’aire gagne une bande, presque un rectangle.`,{t:`L’aire gagnée, ${I('A')}(${x_} + ${h_}) − ${I('A')}(${x_}), vaut à peu près…`,fort:true}],
  pari:{...VF([
    [m(R`h\times x^{2}`,'h × x²'),true,`Oui : un rectangle de largeur ${h_} et de hauteur ${x2}.`],
    [m(R`h\times 2x`,'h × 2x'),false,`Tu as pris la pente de la parabole, 2${x_}, pour la hauteur de la bande. La bande monte jusqu’à la courbe, à la hauteur ${x2}.`,`2x est la pente de la parabole en x. La bande monte-t-elle jusqu’à sa pente ou jusqu’à la courbe ?`],
    [m(R`x^{2}`,'x²'),false,`Tu as oublié la largeur. Un rectangle : largeur fois hauteur, ici ${h_} × ${x2}.`,`Un rectangle : largeur fois hauteur. As-tu les deux ?`]]),
    reveal:[{p:{b1:1,x6:1},d:700},{p:{h:T.BANDE.h1,hv:1},d:2000}],
    apres:{tex:[[R`A(x+h)-A(x)\approx h\times x^{2}`,'A(x + h) − A(x) ≈ h × x²'],[R`\dfrac{A(x+h)-A(x)}{h}\approx x^{2}`,'(A(x + h) − A(x))/h ≈ x²'],[R`A'(x)=x^{2}`,'A′(x) = x²']],
      html:`On divise par ${h_} : à gauche, le taux d’accroissement de ${I('A')}. Quand ${h_} tend vers 0, il tend vers ${I('A')}′(${x_}). La vitesse de l’aire sous la parabole est sa hauteur.`}}},
{cle:'primitive-nom',beat:2,scene:'aire',set:Z('para',{c1:1,r1:1,xb:T.BANDE.x,r2:1,g1:1,b1:1,b2:1,x6:1,x7:1,l1:1,x4:1,h:T.BANDE.h1,hv:1}),d:1,
  seq:[{p:{r2:0,g1:0,b1:0,b2:0,x6:0,x7:0,l1:0,x4:0},d:700},{p:{c2:1,tgx:T.TG.x0},d:1200,w:100},{p:{p5:1,l2:1,l3:1,x5:1,tgx:T.TG.x1},d:2600}],sujet:'la définition d’une primitive',
  text:[`${F_} est une [[primitive|primitive]] de ${f_} sur un intervalle ${I('I')} quand ${F_} est dérivable sur ${I('I')} et ${F_}′ = ${f_}.`,`${m('x^{3}/3','x³/3')} a pour dérivée ${x2} : c’est une primitive de ${x2} sur ${CT}.`,{t:`Une primitive de ${f_} : une fonction dont la dérivée est ${f_}.`,fort:true,a:2}]},
{cle:'verifier',beat:2,scene:'aire',set:Z('ln',{c1:1,tgx:T.TGLN.x0}),d:1,sujet:'vérifier qu’une fonction est une primitive',
  text:[`On veut montrer que ${m(R`H : x\mapsto x\ln x-x`,'H : x ↦ x ln x − x')} est une primitive de ${m(R`h : x\mapsto \ln x`,'h : x ↦ ln x')} sur ]0 ; +∞[.`,{t:'Quel est le geste ?',fort:true}],
  pari:{...VF([
    [`dériver ${I('H')} et retrouver ${h_}`,true,`Oui : une primitive de ${h_} a pour dérivée ${h_}, donc on dérive ${I('H')}.`],
    [`dériver ${h_} et retrouver ${I('H')}`,false,`Tu as inversé le rôle des deux fonctions : c’est la primitive proposée qu’on dérive, pas la fonction.`,`Une primitive de h a pour dérivée h. Laquelle des deux faut-il dériver ?`],
    [`comparer ${I('H')} et ${h_} en un point`,false,`Deux fonctions peuvent valoir la même chose en un point sans que l’une soit la dérivée de l’autre. La définition demande ${F_}′ = ${f_} sur tout l’intervalle.`,`Deux fonctions peuvent valoir la même chose en un point sans que l’une soit la dérivée de l’autre. Que dit la définition ?`]]),
    reveal:[{p:{c2:1},d:1200},{p:{p5:1,l2:1,l3:1,x5:1,tgx:T.TGLN.x1},d:2200}],
    apres:{tex:[[R`H'(x)=\ln x+x\times\dfrac1x-1=\ln x`,'H′(x) = ln x + x × 1/x − 1 = ln x']],html:'Vérifier une primitive, c’est dériver la primitive proposée et retrouver la fonction.'}}},

/* ===== 3. les primitives de x² ===== */
{cle:'constante',beat:3,scene:'aire',set:Z('para',{c1:1,c2:1,l4:1,t:'*y* = *x*² et *y* = *x*³/3',s:'pour tout réel *x*'}),d:1,sujet:'les primitives d’une fonction : une infinité',
  text:[`${m('x^{3}/3','x³/3')} a pour dérivée ${x2}.`,{t:`Combien de fonctions ont pour dérivée ${x2} sur ${CT} ?`,fort:true}],
  pari:{...BET([[`une seule : ${m('x^{3}/3','x³/3')}`,`C’est l’oubli classique de la constante. Regarde : monter la courbe garde ses pentes.`],[`une infinité : ${m('x^{3}/3+C','x³/3 + C')}`,`Oui : pour tout réel C. Regarde.`,1],[`une infinité : ${m('k\\cdot x^{3}/3','k · x³/3')}`,`Il y en a bien une infinité, mais étirer la courbe change ses pentes : (k · x³/3)′ = k x². Regarde.`]]),
    reveal:[{p:{c3:1,c4:1,c5:1,cp:1},d:1700},{p:{l5:1,l6:1,l7:1,x10:1},d:700,w:100}],
    apres:{html:`Monter une courbe ne change aucune de ses pentes : ${m('x^{3}/3+C','x³/3 + C')} a pour dérivée ${x2}, pour tout réel ${I('C')}. Multiplier par ${I('k')} les multiplie toutes : ${m(R`(k\cdot x^{3}/3)'=kx^{2}`,'(k · x³/3)′ = k x²')}.`}}},
{cle:'famille-nom',beat:3,scene:'aire',set:Z('para',{c1:1,c2:1,c3:1,c4:1,c5:1,cp:1,l4:1,l5:1,l6:1,l7:1,x10:1,t:'*y* = *x*² et *y* = *x*³/3',s:'pour tout réel *x*'}),d:1,
  seq:[{p:{c3:0,c4:0,c5:0,l5:0,l6:0,l7:0,x10:0},d:900},{p:{p1:1,pl:1},d:600,w:100}],sujet:'deux primitives diffèrent d’une constante',
  text:[`Si ${F_} et ${I('G')} sont deux primitives de ${f_} sur ${I('I')}, alors (${I('G')}\u00a0−\u00a0${F_})′\u00a0=\u00a00 : ${I('G')}\u00a0−\u00a0${F_} est constante.`,{t:'Deux primitives sur un intervalle diffèrent d’une constante.',fort:true,a:0},'Toute fonction continue sur un intervalle a des primitives (admis).',{t:`Hors programme en PC et SVT : ${I('A')} est une primitive de ${x2}, donc ${I('A')}(${x_}) = ${m('x^{3}/3+C','x³/3 + C')} ; ${I('A')}(0) = 0 donne ${I('C')} = 0.`,a:1}],
  tex:[[R`\text{les primitives de }f\text{ sur }I\ :\ F+C,\ C\in\mathbb{R}`,'les primitives de f sur I : F + C, C ∈ ℝ']]},
{cle:'condition',beat:3,scene:'aire',set:Z('cond',{c1:1,p1:1}),d:1,sujet:'choisir la primitive qui vérifie une condition',
  text:[`Les primitives de ${m('f(x)=2x+1','f(x) = 2x + 1')} sur ${CT} : ${m('x^{2}+x+C','x² + x + C')}.`,{t:`On veut celle qui vaut ${ent(T.COND.y0)} en ${ent(T.COND.x0)}. ${F_}(${x_}) = ?`,fort:true}],
  pari:{...VF([
    [m(`x^{2}+x+${T.COND.c}`,`x² + x + ${T.COND.c}`),true,`Oui : ${F_}(${T.COND.x0}) = ${T.COND.x0} + ${T.COND.x0} + ${I('C')} = ${T.COND.y0}, donc ${I('C')} = ${T.COND.c}.`],
    [m(`x^{2}+x+${T.COND.faux[0]}`,`x² + x + ${T.COND.faux[0]}`),false,`Tu as posé ${I('C')} = ${T.COND.y0}, la valeur voulue. ${I('C')} n’est pas ${F_}(${T.COND.x0}) : ${x2} + ${x_} vaut déjà ${T.FAFF(T.COND.x0)} en ${T.COND.x0}.`,`Que vaut x² + x en 1 ?`],
    [m(`x^{2}+x+${T.COND.faux[1]}`,`x² + x + ${T.COND.faux[1]}`),false,`Tu as retranché ${f_}(${T.COND.x0}) = ${T.fAff(T.COND.x0)} à ${T.COND.y0}. La condition porte sur ${F_}, pas sur ${f_} : ${F_}(${T.COND.x0}) = ${T.FAFF(T.COND.x0)} + ${I('C')}.`,`La condition porte sur F ou sur f ?`]]),
    reveal:[{p:{c4:1},d:1200}],
    apres:{tex:[[R`F(${T.COND.x0})=${T.FAFF(T.COND.x0)}+C=${T.COND.y0},\ \text{donc}\ C=${T.COND.c}`,`F(${T.COND.x0}) = ${T.FAFF(T.COND.x0)} + C = ${T.COND.y0}, donc C = ${T.COND.c}`]]}}},

/* ===== 4. les formules ===== */
{cle:'usuelles',beat:4,scene:'aire',set:FAM('x4'),d:1,sujet:'la primitive de xⁿ',
  text:[`${m(R`(x^{3}/3)'=x^{2}`,'(x³/3)′ = x²')}. Sur le même modèle :`,{t:`Une primitive de ${m('f(x)=x^{4}','f(x) = x⁴')} ?`,fort:true}],
  pari:{...VF([
    [m('x^{5}/5','x⁵/5'),true,`Oui : ${m(R`(x^{5}/5)'=x^{4}`,'(x⁵/5)′ = x⁴')}.`],
    [m('4x^{3}','4x³'),false,`Tu as dérivé x⁴ au lieu de chercher une fonction dont la dérivée est x⁴.`,`4x³ est la dérivée de x⁴. On cherche une fonction dont la dérivée est x⁴.`],
    [m('x^{5}','x⁵'),false,`Tu as monté l’exposant sans diviser : (x⁵)′ = 5x⁴, pas x⁴.`,`Dérive x⁵ : trouves-tu x⁴ ?`]]),
    reveal:FAMREV('x4'),
    apres:{tex:[[R`(x^{n+1}/(n+1))'=x^{n}`,'(xⁿ⁺¹/(n + 1))′ = xⁿ']],html:`${sup(x_,I('n'))} a pour primitive ${sup(x_,I('n')+' + 1')}/(${I('n')} + 1).`}}},
{cle:'inverse-carre',beat:4,scene:'aire',set:FAM('inv2'),d:1,sujet:'la primitive de 1/x²',
  text:[{t:`Une primitive de ${fx_} = 1/${x2} ?`,fort:true}],
  pari:{...VF([
    [m('-\\dfrac1x','−1/x'),true,`Oui : ${m(R`(-1/x)'=1/x^{2}`,'(−1/x)′ = 1/x²')}.`],
    [m(R`\ln\left(x^{2}\right)`,'ln(x²)'),false,`Tu as pris un logarithme : ln(x²) a pour dérivée 2/x, pas 1/x².`,`Dérive ln(x²) : trouves-tu 1/x² ?`],
    [m('-\\dfrac{2}{x^{3}}','−2/x³'),false,`Tu as dérivé 1/x² au lieu de chercher une primitive.`,`Relis les dérivées du début : laquelle donne ±1/x² ?`]]),
    reveal:FAMREV('inv2'),
    apres:{tex:[[R`\left(-\dfrac1x\right)'=\dfrac1{x^{2}}`,'(−1/x)′ = 1/x²']],html:`(ln ${x2})′ = 2/${x_}, pas 1/${x2}.`}}},
{cle:'table-nom',beat:4,scene:'aire',set:FAMFIN('inv2'),d:1,sujet:'la table des primitives usuelles',
  text:['Voici les primitives usuelles, chacune sur un intervalle où la fonction est définie.',`Sur ${CT}, sauf pour 1/${x_} et 1/√${x_} : sur ]0 ; +∞[. Pour ${sup(x_,I('n'))} avec ${I('n')} ≤ −2 : sur ]0 ; +∞[ ou sur ]−∞ ; 0[.`,{t:'Une primitive se vérifie en la dérivant.',fort:true}],
  tex:[[R`\begin{array}{ll} f(x) & \text{une primitive de }f\\[13pt]\hline a & ax\\[13pt] x^{n}\ (n\neq-1) & \dfrac{x^{n+1}}{n+1}\\[13pt] \dfrac1x & \ln x\\[13pt] \dfrac1{\sqrt{x}} & 2\sqrt{x}\\[13pt] e^{x} & e^{x}\\[13pt] \cos x & \sin x\\[13pt] \sin x & -\cos x \end{array}`,'a → ax ; xⁿ → xⁿ⁺¹/(n + 1) ; 1/x → ln x ; 1/√x → 2√x ; eˣ → eˣ ; cos x → sin x ; sin x → −cos x']]},
{cle:'uprime-un',beat:4,scene:'aire',set:FAM('up3'),d:1,sujet:'la primitive de u′uⁿ',
  text:[{t:`Une primitive de ${m('f(x)=2x(x^{2}+1)^{3}','f(x) = 2x(x² + 1)³')} ? On pose :`,fort:true}],
  tex:[[R`u(x)=x^{2}+1`,'u(x) = x² + 1']],
  pari:{...VF([
    [m(R`\dfrac{(x^{2}+1)^{4}}{4}`,'(x² + 1)⁴/4'),true,`Oui : ${m(R`\left(\dfrac{(x^{2}+1)^{4}}{4}\right)'=\dfrac{4\times2x\,(x^{2}+1)^{3}}{4}`,'((x² + 1)⁴/4)′ = 4 × 2x (x² + 1)³/4')}, c’est ${f_}.`],
    [m(R`\dfrac{x^{2}(x^{2}+1)^{4}}{4}`,'x²(x² + 1)⁴/4'),false,`Tu as primitivé facteur par facteur, puis multiplié. La dérivée d’un produit n’est pas le produit des dérivées : cette fonction n’a pas ${f_} pour dérivée.`,`Primitiver facteur par facteur, puis multiplier : la dérivée d’un produit marche-t-elle ainsi ?`],
    [m('6x(x^{2}+1)^{2}','6x(x² + 1)²'),false,`Tu as dérivé (x² + 1)³ au lieu de chercher une primitive de ${f_}.`,`6x(x² + 1)² est la dérivée de (x² + 1)³. On cherche l’inverse.`]]),
    reveal:FAMREV('up3'),
    apres:{html:`2${x_} est ${u_}′, avec ${u_} = ${x2} + 1 : ${f_} = ${u_}′${u_}³.`}}},
{cle:'formules-nom',beat:4,scene:'aire',set:FAMFIN('up3'),d:1,sujet:'les formules de primitives lues à l’envers',
  text:['Chaque ligne est une dérivée de la table du début, lue à l’envers.',`Sur un intervalle où ${u_} ne s’annule pas (${u_} > 0 pour √${u_}).`,{t:`Repère ${u_}, vérifie que ${u_}′ est là, ajuste la constante.`,fort:true}],
  tex:[[R`\begin{array}{ll} u'u^{n}\ (n\neq-1) & \dfrac{u^{n+1}}{n+1}\\[13pt] \dfrac{u'}{u^{2}} & -\dfrac1u\\[13pt] \dfrac{u'}{u} & \ln|u|\\[13pt] \dfrac{u'}{\sqrt{u}} & 2\sqrt{u}\\[13pt] u'e^{u} & e^{u}\\[13pt] u'\cos u & \sin u\\[13pt] u'\sin u & -\cos u \end{array}`,'u′uⁿ → uⁿ⁺¹/(n + 1) ; u′/u² → −1/u ; u′/u → ln|u| ; u′/√u → 2√u ; u′eᵘ → eᵘ ; u′ cos u → sin u ; u′ sin u → −cos u']]},
{cle:'uprime-u',beat:4,scene:'aire',set:FAM('inv3'),d:1,sujet:'la primitive de u′/u et le domaine',
  text:[{t:`Une primitive de ${fx_} = 1/(${x_} − 3) sur ]−∞ ; 3[ ?`,fort:true}],
  pari:{...VF([
    [m(R`\ln(3-x)`,'ln(3 − x)'),true,`Oui : sur ]−∞ ; 3[, ${x_} − 3 est négatif, donc ln|${x_} − 3| = ln(3 − ${x_}).`],
    [m(R`\ln(x-3)`,'ln(x − 3)'),false,`Tu as écrit ln(${x_} − 3), qui n’existe pas pour ${x_} < 3. Sur cet intervalle, ${x_} − 3 est négatif : on prend ln|${x_} − 3| = ln(3 − ${x_}).`,`ln(x − 3) existe-t-il pour x < 3 ?`],
    [m(R`-\dfrac{1}{x-3}`,'−1/(x − 3)'),false,`Tu as pris −1/${u_}, la primitive de ${u_}′/${u_}². Ici le dénominateur n’est pas au carré : ${f_} est de la forme ${u_}′/${u_}.`,`−1/u est une primitive de u′/u². Le dénominateur ici est-il au carré ?`]]),
    reveal:FAMREV('inv3'),
    apres:{tex:[[R`\left(\ln(3-x)\right)'=\dfrac{-1}{3-x}=\dfrac1{x-3}`,'(ln(3 − x))′ = −1/(3 − x) = 1/(x − 3)']],html:`Sur ]−∞ ; 3[, ${x_} − 3 &lt; 0 : ln|${x_} − 3| = ln(3 − ${x_}).`}}},
{cle:'uprime-eu',beat:4,scene:'aire',set:FAM('xex'),d:1,sujet:'la primitive de u′eᵘ avec une constante à ajuster',
  text:[{t:`Une primitive de ${m('f(x)=xe^{x^{2}}','f(x) = x e^{x²}')} ?`,fort:true}],
  verifie:{...VF([
    [m(R`\dfrac{e^{x^{2}}}{2}`,'e^{x²}/2'),true,`Oui : ${m(R`(e^{x^{2}})'=2xe^{x^{2}}`,'(e^{x²})′ = 2x e^{x²}')}, donc on divise par 2.`],
    [m(R`e^{x^{2}}`,'e^{x²}'),false,`Tu as oublié d’ajuster la constante : (e^{x²})′ = 2x e^{x²}, le double de ${f_}.`,`Dérive e^{x²} : quel facteur apparaît ?`],
    [m(R`\dfrac{x^{2}}{2}e^{x^{2}}`,'(x²/2) e^{x²}'),false,`Tu as primitivé ${x_}, puis gardé e^{x²} : une primitive ne se calcule pas facteur par facteur.`,`Primitiver x, puis garder e^{x²} : dérive le résultat pour voir.`]]),
    reveal:FAMREV('xex'),
    apres:{tex:[[R`\left(\dfrac{e^{x^{2}}}{2}\right)'=\dfrac{2xe^{x^{2}}}{2}=xe^{x^{2}}`,'(e^{x²}/2)′ = 2x e^{x²}/2 = x e^{x²}']]}}},
{cle:'rappel',beat:4,scene:'aire',set:FAM('rap',{c1:0,c2:1,tgx:0}),d:1,sujet:'deux primitives d’une même fonction diffèrent d’une constante',
  text:['Mi-parcours : c’est le bon moment pour une pause, puis un rappel.',`${m(R`F(x)=x^{3}-x`,'F(x) = x³ − x')} est une primitive de ${f_} sur ${CT}.`,{t:`Laquelle de ces fonctions est aussi une primitive de ${f_} ?`,fort:true}],
  verifie:{...VF([
    [m(R`x^{3}-x+${T.RAP.k}`,`x³ − x + ${T.RAP.k}`),true,`Oui : (x³ − x + ${T.RAP.k})′ = 3x² − 1 = ${f_}(${x_}).`],
    [m(R`3x^{2}-1`,'3x² − 1'),false,`Tu as donné la dérivée de ${F_}, qui est ${f_}. On cherche une autre primitive de ${f_}.`,`3x² − 1, c’est F′. Est-ce une primitive de f ?`],
    [m(R`${T.RAP.k}x^{3}-${T.RAP.k}x`,`${T.RAP.k}x³ − ${T.RAP.k}x`),false,`Tu as multiplié ${F_} par ${T.RAP.k} : (${T.RAP.k}${F_})′ = ${T.RAP.k}${f_}, pas ${f_}. Deux primitives diffèrent d’une constante qu’on ajoute, pas d’un facteur.`,`Dérive 7x³ − 7x : trouves-tu f ou 7f ?`]]),
    apres:{html:'Deux primitives diffèrent d’une constante qu’on ajoute, pas d’un facteur.'}}},

/* ===== 5. l'intégrale ===== */
{cle:'integrale-nom',beat:5,scene:'aire',set:Z('para',{c1:1,c2:1,r3:1,t:'Sous la parabole',s:'de 1 à 2'}),d:1,sujet:'l’aire entre deux bornes par une primitive',
  text:[`${I('A')}(${x_}) est l’aire sous la parabole de 0 à ${x_}. Et de 1 à 2 ?`,{t:'L’aire sous la parabole, de 1 à 2, vaut…',fort:true}],
  pari:{...VF([
    [m(`A(2)-A(1)=${FT(T.INT.v)}`,`A(2) − A(1) = ${FR(T.INT.v)}`),true,`Oui : l’aire de 0 à 2, moins celle de 0 à 1.`],
    [m(`A(2)=${FT(T.INT.faux[0])}`,`A(2) = ${FR(T.INT.faux[0])}`),false,`Tu as pris l’aire depuis 0. ${I('A')}(2) compte aussi la part de 0 à 1, en trop.`,`A(2) compte l’aire depuis 0. Quelle part est en trop ?`],
    [m(`A(2-1)=A(1)=${FT(T.INT.faux[1])}`,`A(2 − 1) = A(1) = ${FR(T.INT.faux[1])}`),false,`Tu as cru que l’aire ne dépend que de la largeur 2 − 1 = 1. La parabole est plus haute entre 1 et 2 qu’entre 0 et 1.`,`La parabole est-elle aussi haute entre 1 et 2 qu’entre 0 et 1 ?`]]),
    reveal:[{p:{p1:1,p2:1,pl:1},d:900},{p:{b3:1,x8:1},d:800,w:150}],
    apres:{html:`Voici le nom. ${f_} est continue sur un intervalle ${I('I')}, ${I('a')} et ${I('b')} sont dans ${I('I')}, ${F_} est une primitive de ${f_} sur ${I('I')} : l’[[integrale|intégrale]] de ${f_} de ${I('a')} à ${I('b')} est ${F_}(${I('b')}) − ${F_}(${I('a')}). Pour ${f_} positive sur [${I('a')} ; ${I('b')}] (${I('a')} ≤ ${I('b')}), c’est l’aire entre la courbe, l’axe des abscisses et les droites ${x_} = ${I('a')}, ${x_} = ${I('b')}, mesurée en [[unite-aire|unités d’aire]] (u.a.). Cette aire est admise ; la partie « L’aire qui grandit » en donne la raison. <b>Une aire sous une courbe : la différence de deux hauteurs de sa primitive.</b>`,
      tex:[[R`\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b`,'∫ₐᵇ f(x) dx = F(b) − F(a) = [F(x)]ₐᵇ'],[R`\displaystyle\int_1^2 x^{2}\,dx=${FT(T.A(2))}-${FT(T.A(1))}=${FT(T.INT.v)}\ \text{u.a.}`,`∫₁² x² dx = ${FR(T.A(2))} − ${FR(T.A(1))} = ${FR(T.INT.v)} u.a.`]]}}},
{cle:'constante-bornes',beat:5,scene:'aire',set:Z('para',{c1:1,c2:1,r3:1,p1:1,p2:1,pl:1,t:'Sous la parabole',s:'de 1 à 2'}),d:1,sujet:'la constante s’annule dans la différence',
  text:[`Prends la primitive ${m(`x^{3}/3+${T.CB.k}`,`x³/3 + ${T.CB.k}`)} au lieu de ${m('x^{3}/3','x³/3')}.`,{t:`${m(R`\int_1^2 x^{2}\,dx`,'∫₁² x² dx')} devient…`,fort:true}],
  pari:{...VF([
    [m(FT(T.CB.v),FR(T.CB.v)),true,`Oui : ${m(R`\left(${FT(T.A(2))}+${T.CB.k}\right)-\left(${FT(T.A(1))}+${T.CB.k}\right)=${FT(T.CB.v)}`,`(${FR(T.A(2))} + 2) − (${FR(T.A(1))} + 2) = ${FR(T.CB.v)}`)} : le 2 s’annule dans la différence.`],
    [m(FT(T.CB.ajoute),FR(T.CB.ajoute)),false,`Tu as ajouté la constante au résultat. Elle s’ajoute dans ${F_}(2) et dans ${F_}(1) : elle disparaît dans la différence.`,`Écris F(2) + 2, puis F(1) + 2, puis leur différence, entre parenthèses.`],
    [m(FT(T.CB.paren),FR(T.CB.paren)),false,`Tu as écrit − 1/3 + 2 : le signe − porte sur toute la parenthèse ${F_}(1) + 2.`,`Écris F(2) + 2, puis F(1) + 2, puis leur différence, entre parenthèses.`]]),
    reveal:[{p:{c6:1},d:1000},{p:{p3:1,p4:1},d:600},{p:{b3:1,x8:1,b4:1,x9:1},d:800}],
    apres:{html:'N’importe quelle primitive convient : prends la plus simple.'}}},
{cle:'calcul',beat:5,scene:'aire',set:FAM('aff'),d:1,sujet:'calculer une intégrale par une primitive',
  text:[`Une primitive de ${fx_} = 2${x_} + 1 : ${m('x^{2}+x','x² + x')}.`,{t:`${m(R`\int_1^2 (2x+1)\,dx`,'∫₁² (2x + 1) dx')} = ?`,fort:true}],
  pari:{...VF([
    [ent(T.CALC.v),true,`Oui : ${F_}(2) − ${F_}(1) = ${ent(T.CALC.Fb)} − ${ent(T.CALC.Fa)} = ${ent(T.CALC.v)}.`],
    [fr(T.CALC.faux[0],0),false,`Tu as écrit ${F_}(1) − ${F_}(2) : la borne du haut vient en premier, ${F_}(${I('b')}) − ${F_}(${I('a')}).`,`Quelle borne vient en premier dans F(b) − F(a) ?`],
    [ent(T.CALC.faux[1]),false,`Tu as évalué ${f_} aux bornes : ${f_}(2) − ${f_}(1) = ${ent(T.fAff(2))} − ${ent(T.fAff(1))} = ${ent(T.CALC.faux[1])}. Il faut évaluer la primitive ${F_}.`,`On évalue la primitive aux bornes, pas f.`]]),
    reveal:[{p:{r1:1},d:1000}],
    apres:{tex:[[`F(2)-F(1)=${T.CALC.Fb}-${T.CALC.Fa}=${T.CALC.v}`,`F(2) − F(1) = ${ent(T.CALC.Fb)} − ${ent(T.CALC.Fa)} = ${ent(T.CALC.v)}`]]}}},
{cle:'signe-integrale',beat:5,scene:'aire',set:Z('para1',{c1:1,dy:0}),seq:[{p:{dy:-1},d:1300,w:200}],sujet:'le signe d’une intégrale sous l’axe',
  text:[`La parabole descend de 1 : ${m('f(x)=x^{2}-1','f(x) = x² − 1')}. `,{t:`${m(R`\int_0^1 (x^{2}-1)\,dx`,'∫₀¹ (x² − 1) dx')} est…`,fort:true}],
  pari:{...BET([['positive','C’est le réflexe « une intégrale est une aire ». Le calcul dit autre chose : regarde.'],['négative',`Oui : une primitive ${F_} descend quand ${F_}′ = ${f_} ≤ 0, donc ${F_}(1) − ${F_}(0) < 0. Regarde.`,1],['nulle','La région sous l’axe a bien une aire ; l’intégrale ne l’ignore pas, elle la compte en négatif. Regarde.']]),
    reveal:[{p:{rn:1,sn:1},d:900},{p:{c2:1,pf:1,x1:1},d:1600,w:150}],
    apres:{tex:[[R`f\le0\ \text{sur}\ [a\,;b],\ a\le b\ \Longrightarrow\ \int_a^b f(x)\,dx\le0`,'f ≤ 0 sur [a ; b], a ≤ b ⇒ ∫ₐᵇ f(x) dx ≤ 0']],html:`L’aire de cette région est l’opposé : ${FR(-T.SIG.v)} u.a. Une intégrale peut être négative ; une aire, jamais. <b>Sous l’axe, l’intégrale est négative ; l’aire est son opposée.</b>`}}},

/* ===== 6. les propriétés ===== */
{cle:'linearite',beat:6,scene:'aire',set:Z('rien',{k:'lin',t:'Sans formule',s:'*f* et *g* continues sur [0 ; 1]',x1:1,x2:1}),d:1,sujet:'la linéarité de l’intégrale',
  text:[`Parce que ${F_} + ${I('G')} et ${I('k')}${F_} sont des primitives de ${f_} + ${g_} et ${I('k')}${f_} :`,`Ici les deux intégrales valent ${ent(T.LIN.f)} et ${ent(T.LIN.g)}.`,{t:`${m(R`\int_0^1 (2f-g)(x)\,dx`,'∫₀¹ (2f − g)(x) dx')} = ?`,fort:true}],
  tex:[[R`\displaystyle\int_a^b (f+g)=\int_a^b f+\int_a^b g,\qquad \int_a^b kf=k\int_a^b f`,'∫(f + g) = ∫f + ∫g et ∫kf = k∫f']],
  pari:{...VF([
    [ent(T.LIN.v),true,`Oui : le 2 multiplie ∫ ${f_}, le − sépare ∫ ${g_}.`],
    [ent(T.LIN.faux[0]),false,`Tu as ignoré le coefficient 2 : ∫ 2${f_} = 2 ∫ ${f_}.`,`Le 2 multiplie quelle intégrale ?`],
    [ent(T.LIN.faux[1]),false,`Tu as multiplié toute la différence par 2 : le 2 ne multiplie que ${f_}.`,`Le 2 multiplie quelle intégrale ?`]]),
    apres:{tex:[[R`${T.LIN.a}\times${T.LIN.f}-${T.LIN.g}=${T.LIN.v}`,`${ent(T.LIN.a)} × ${ent(T.LIN.f)} − ${ent(T.LIN.g)} = ${ent(T.LIN.v)}`]]}}},
{cle:'produit',beat:6,scene:'aire',set:Z('prod',{c1:1,r1:1,x1:1}),d:1,sujet:'l’intégrale d’un produit n’est pas le produit des intégrales',
  text:[`${m(R`\int_0^1 x\,dx=${FT(T.PROD.a)}`,`∫₀¹ x dx = ${FR(T.PROD.a)}`)}.`,{t:`${m(R`\int_0^1 x\cdot x\,dx`,'∫₀¹ x · x dx')} = ?`,fort:true}],
  pari:{...VF([
    [m(FT(T.PROD.v),FR(T.PROD.v)),true,`Oui : ${x_} · ${x_} = ${x2}, dont une primitive est ${m('x^{3}/3','x³/3')}.`],
    [m(FT(T.PROD.faux[0]),FR(T.PROD.faux[0])),false,`Tu as multiplié les intégrales : ${FR(T.PROD.a)} × ${FR(T.PROD.a)}. L’intégrale d’un produit n’est pas le produit des intégrales.`,`x · x = x². Que vaut A(1) ?`],
    [ent(T.PROD.faux[1]),false,`Tu as lu ${x_} · ${x_} comme 2${x_}, puis calculé ∫ 2${x_} = ${ent(T.PROD.faux[1])}. Or ${x_} · ${x_} = ${x2}.`,`x · x : est-ce 2x ou x² ?`]]),
    reveal:[{p:{c2:1,r2:1},d:1200}],
    apres:{html:`${x_} · ${x_} = ${x2}, et ${m(R`\int_0^1 x^{2}\,dx=${FT(T.PROD.v)}`,`∫₀¹ x² dx = ${FR(T.PROD.v)}`)} (partie « L’aire qui grandit ») : l’intégrale d’un produit n’est pas le produit des intégrales.`}}},
{cle:'chasles',beat:6,scene:'aire',set:Z('rien',{k:'cha',t:'Chasles',s:'*f* continue sur [0 ; 5]',x1:1,x2:1}),d:1,sujet:'la relation de Chasles',
  text:[`Parce que ${F_}(${I('b')}) − ${F_}(${I('a')}) = (${F_}(${I('c')}) − ${F_}(${I('a')})) + (${F_}(${I('b')}) − ${F_}(${I('c')})).`,`Ici les deux intégrales valent ${ent(T.CHA.tot)} et ${ent(T.CHA.gauche)}.`,{t:`${m(R`\int_2^5 f(x)\,dx`,'∫₂⁵ f(x) dx')} = ?`,fort:true}],
  tex:[[R`\displaystyle\int_a^b f=\int_a^c f+\int_c^b f`,'∫ₐᵇ f = ∫ₐᶜ f + ∫꜀ᵇ f']],
  pari:{...VF([
    [ent(T.CHA.v),true,`Oui : ${ent(T.CHA.tot)} = ${ent(T.CHA.gauche)} + ∫₂⁵ ${f_}, donc ∫₂⁵ ${f_} = ${ent(T.CHA.v)}.`],
    [ent(T.CHA.faux[0]),false,`Tu as additionné ${ent(T.CHA.tot)} et ${ent(T.CHA.gauche)}. ∫₀⁵ est la somme des deux morceaux : on retranche celui qu’on connaît.`,`Écris ∫₀⁵ en deux morceaux, coupés en 2.`],
    [ent(T.CHA.faux[1]),false,`Tu as inversé l’ordre : ∫₂⁵ ${f_} = ∫₀⁵ ${f_} − ∫₀² ${f_}, pas l’opposé.`,`Écris ∫₀⁵ en deux morceaux, coupés en 2.`]]),
    apres:{tex:[[R`${T.CHA.tot}=${T.CHA.gauche}+\int_2^5 f(x)\,dx`,`${ent(T.CHA.tot)} = ${ent(T.CHA.gauche)} + ∫₂⁵ f(x) dx`],[R`\int_a^a f=F(a)-F(a)=0`,'∫ₐᵃ f = F(a) − F(a) = 0']]}}},
{cle:'positivite',beat:6,scene:'aire',set:Z('rien',{k:'pos',t:'Le signe',s:'*f* continue et positive sur [1 ; 3]',x1:1}),d:1,sujet:'la positivité de l’intégrale et les bornes dans le bon sens',
  text:[`Si ${I('a')} ≤ ${I('b')} et ${f_} ≥ 0 sur [${I('a')} ; ${I('b')}], alors ∫ₐᵇ ${f_} ≥ 0 : ${F_} croît, puisque ${F_}′ = ${f_} ≥ 0.`,{t:`Le signe de ${m(R`\int_3^1 f(x)\,dx`,'∫₃¹ f(x) dx')} ?`,fort:true}],
  pari:{...VF([
    ['négatif ou nul',true,`Oui : ∫₃¹ ${f_} = ${F_}(1) − ${F_}(3) = −⁠(${F_}(3) − ${F_}(1)), l’opposé de ∫₁³ ${f_}.`],
    ['positif ou nul',false,`Tu as appliqué la positivité sans regarder l’ordre des bornes : elle demande ${I('a')} ≤ ${I('b')}, et ici 3 > 1.`,`La propriété demande a ≤ b. Est-ce le cas ici ?`],
    ['nul',false,`Les bornes inversées ne rendent pas l’intégrale nulle : elles en changent le signe.`,`∫₃¹ et ∫₁³ : quel lien ?`]]),
    apres:{tex:[[R`\int_3^1 f=F(1)-F(3)=-\int_1^3 f\le0`,'∫₃¹ f = F(1) − F(3) = −∫₁³ f ≤ 0']],html:`Par définition, les bornes inversées changent le signe : ${m(R`\int_b^a f=-\int_a^b f`,'l’intégrale de b à a est l’opposée de celle de a à b')}.`}}},
{cle:'ordre',beat:6,scene:'aire',set:Z('ordre',{c1:1}),d:1,sujet:'comparer deux intégrales par l’ordre des fonctions',
  text:[`Si ${I('a')} ≤ ${I('b')} et ${f_} ≤ ${g_} sur [${I('a')} ; ${I('b')}], alors ∫ₐᵇ ${f_} ≤ ∫ₐᵇ ${g_} (la positivité appliquée à ${g_} − ${f_}).`,`Et ${m(R`\int_0^1 x^{2}\,dx=${FT(T.ORD.v2)}`,`∫₀¹ x² dx = ${FR(T.ORD.v2)}`)}.`,{t:`Que dire de ${m(R`\int_0^1 x^{3}\,dx`,'∫₀¹ x³ dx')} ?`,fort:true}],
  pari:{...VF([
    [`${m(R`\int_0^1 x^{3}\,dx\le${FT(T.ORD.v2)}`,`∫₀¹ x³ dx ≤ ${FR(T.ORD.v2)}`)}, car ${m(R`x^{3}\le x^{2}\text{ sur }[0\,;1]`,'x³ ≤ x² sur [0 ; 1]')}`,true,`Oui : x³ = x² × x ≤ x² sur [0 ; 1], donc l’intégrale de x³ est la plus petite.`],
    [`${m(R`\int_0^1 x^{3}\,dx\ge${FT(T.ORD.v2)}`,`∫₀¹ x³ dx ≥ ${FR(T.ORD.v2)}`)}, car ${m(R`x^{3}\ge x^{2}\text{ sur }[0\,;1]`,'x³ ≥ x² sur [0 ; 1]')}`,false,`Tu as lu l’ordre des puissances à l’envers. Pour ${x_} = 1/2, x³ = 1/8 est plus petit que x² = 1/4.`,`Pour x = 1/2, compare x³ et x².`],
    [`${m(R`\int_0^1 x^{3}\,dx=${FT(T.ORD.faux)}`,`∫₀¹ x³ dx = ${FR(T.ORD.faux)}`)}, car ${m(R`x^{3}=x^{2}\times x`,'x³ = x² × x')}`,false,`Tu as multiplié les intégrales : ${FR(T.ORD.v2)} × ${FR(0.5)}. L’intégrale d’un produit n’est pas le produit des intégrales.`,`L’intégrale d’un produit est-elle le produit des intégrales ?`]]),
    reveal:[{p:{c2:1},d:900},{p:{r1:1,r2:1},d:1300}],
    apres:{html:`Sur [0 ; 1], ${sup(x_,3)} = ${x2} × ${x_} ≤ ${x2}. ${m(R`\int_0^1 x^{3}\,dx=${FT(T.ORD.v3)}`,`∫₀¹ x³ dx = ${FR(T.ORD.v3)}`)} : sous ${FR(T.ORD.v2)}, comme promis.`}}},

/* ===== 7. les aires ===== */
{cle:'aire-ua',beat:7,scene:'aire',set:Z('ua',{g1:1,b1:1,b2:1}),d:1,sujet:'convertir des unités d’aire en cm²',
  text:[`Le repère est orthogonal : ${m(R`\|\vec{\imath}\|=${T.UA.i}\text{ cm},\ \|\vec{\jmath}\|=${T.UA.j}\text{ cm}`,`‖ı⃗‖ = ${ent(T.UA.i)} cm, ‖ȷ⃗‖ = ${ent(T.UA.j)} cm`)}.`,{t:`Une aire de ${ent(T.UA.n)} u.a. vaut…`,fort:true}],
  pari:{...VF([
    [`${ent(T.UA.v)} cm²`,true,`Oui : 1 u.a. = ${ent(T.UA.i)} × ${ent(T.UA.j)} = ${ent(T.UA.u)} cm², donc ${ent(T.UA.n)} u.a. = ${ent(T.UA.v)} cm².`],
    [`${ent(T.UA.faux[0])} cm²`,false,`Tu as multiplié par une seule unité, ${ent(T.UA.i)} cm. Une unité d’aire est un rectangle de ${ent(T.UA.i)} cm sur ${ent(T.UA.j)} cm.`,`Combien de cm² dans le rectangle unité ?`],
    [`${ent(T.UA.faux[1])} cm²`,false,`Tu as additionné les deux unités : ${ent(T.UA.i)} + ${ent(T.UA.j)}. L’aire d’un rectangle est le produit de ses côtés.`,`Combien de cm² dans le rectangle unité ?`]]),
    reveal:[{p:{g2:1,x1:1},d:900}],
    apres:{html:`On convertit à la toute fin. Avec « unité : 1 cm » sur les deux axes, 1 u.a. = 1 cm².`}}},
{cle:'aire-signe',beat:7,scene:'aire',set:Z('para1',{c1:1,dy:-1,l1:1,x4:1,t:'Un domaine sur [0 ; 2]',s:'*f*(*x*) = *x*² − 1'}),d:1,sujet:'l’aire d’un domaine où f change de signe',
  text:[`${m('f(x)=x^{2}-1','f(x) = x² − 1')} ; une primitive : ${m(R`F(x)=\dfrac{x^{3}}{3}-x`,'F(x) = x³/3 − x')}.`,{t:`L’aire entre la courbe, l’axe des abscisses et les droites ${x_} = 0, ${x_} = 2 ?`,fort:true}],
  pari:{...VF([
    [`${ent(T.AS.aire)} ${UAL(T.AS.aire)}`,true,`Oui : on découpe où ${f_} change de signe et on additionne les deux aires.`],
    [`${FR(T.AS.globale)} ${UAL(T.AS.globale)}`,false,`${FR(T.AS.globale)}, c’est ∫₀² ${f_} = ${F_}(2) − ${F_}(0) : le morceau sous l’axe a retranché son aire au lieu de l’ajouter. (C’est aussi l’aire du seul morceau sous l’axe : si c’est ton calcul, tu as oublié le morceau au-dessus.)`,`∫₀² f compte-t-il le morceau sous l’axe en positif ? Où f change-t-elle de signe ?`],
    [`${FR(T.AS.oublie)} ${UAL(T.AS.oublie)}`,false,`Tu as compté la partie au-dessus de l’axe seulement. Il y a deux morceaux, et chacun compte en positif.`,`Il y a deux morceaux. Les as-tu comptés tous les deux, en positif ?`]]),
    reveal:[{p:{rn:1,sn:1},d:900},{p:{rp:1,sp:1},d:1200}],
    apres:{tex:[[R`${FT(-T.AS.neg)}+\left(${FT(T.FSIG(2))}-\left(${FT(T.FSIG(1))}\right)\right)=${FT(-T.AS.neg)}+${FT(T.AS.pos)}=${T.AS.aire}`,`${FR(-T.AS.neg)} + (${FR(T.FSIG(2))} − (${FR(T.FSIG(1))})) = ${FR(-T.AS.neg)} + ${FR(T.AS.pos)} = ${ent(T.AS.aire)}`]],html:'Une aire se compte en positif : on découpe où <i>f</i> change de signe et on prend l’opposé des morceaux sous l’axe.'}}},
{cle:'entre-courbes',beat:7,scene:'aire',set:Z('x3',{c1:1,c2:1}),d:1,sujet:'l’aire entre deux courbes : le dessus moins le dessous',
  text:[`L’aire entre deux courbes et les droites ${x_}\u00a0=\u00a0${I('a')}, ${x_}\u00a0=\u00a0${I('b')} (${I('a')}\u00a0≤\u00a0${I('b')}) vaut ∫ₐᵇ (courbe du dessus − courbe du dessous) d${x_}, sur un intervalle où elles ne se croisent pas.`,{t:`Quelle est l’aire entre les deux courbes sur [0 ; 1] ?`,fort:true}],
  pari:{...VF([
    [`${FR(T.ENT.v)} ${UAL(T.ENT.v)}`,true,`Oui : ${m(R`x-x^{3}=x(1-x^{2})\ge0`,'x − x³ = x(1 − x²) ≥ 0')} sur [0 ; 1], la droite est au-dessus.`],
    [`${FR(T.ENT.faux[0])} ${UAL(T.ENT.faux[0])}`,false,`Tu as pris l’aire sous la droite seule, ∫₀¹ ${x_} d${x_} = ${FR(0.5)}. Il faut en retrancher l’aire sous la courbe de ${sup(x_,3)}, ${FR(0.25)}.`,`Que représente ${FR(0.5)} ? Qu’as-tu oublié de retrancher ?`],
    [`${FR(T.ENT.faux[1])} ${UAL(T.ENT.faux[1])}`,false,`Tu as additionné les deux aires sous les courbes, ${FR(0.5)} et ${FR(0.25)} : l’aire entre deux courbes est une différence.`,`La région est-elle sous les deux courbes à la fois ?`]]),
    reveal:[{p:{r1:1},d:1200}],
    apres:{tex:[[R`\left[\dfrac{x^{2}}{2}-\dfrac{x^{4}}{4}\right]_0^1=${FT(0.5)}-${FT(0.25)}=${FT(T.ENT.v)}`,`[x²/2 − x⁴/4]₀¹ = ${FR(0.5)} − ${FR(0.25)} = ${FR(T.ENT.v)}`]]}}},
{cle:'moyenne',beat:7,scene:'aire',set:Z('moy',{c1:1,r1:1}),d:1,sujet:'la valeur moyenne d’une fonction (pour aller plus loin)',
  text:['Pour aller plus loin : les cadres officiels ne nomment pas la valeur moyenne.',`La [[valeur-moyenne|valeur moyenne]] de ${f_} sur [${I('a')} ; ${I('b')}] (${I('a')} &lt; ${I('b')}) est ${m(R`\mu=\dfrac1{b-a}\int_a^b f(x)\,dx`,'μ = 1/(b − a) ∫ₐᵇ f(x) dx')} : la hauteur du rectangle de base [${I('a')} ; ${I('b')}] qui a la même aire.`,{t:`μ de ${m('f(x)=x^{2}','f(x) = x²')} sur [0 ; 3] ?`,fort:true}],
  pari:{...VF([
    [ent(T.MOY.v),true,`Oui : ∫₀³ ${x2} d${x_} = ${ent(T.MOY.int)}, divisé par la longueur ${ent(T.MOY.b-T.MOY.a)} de [0 ; 3].`],
    [ent(T.MOY.faux[0]),false,`Tu as donné l’intégrale. Il faut diviser par la longueur de [0 ; 3].`,`As-tu divisé l’intégrale par la longueur de [0 ; 3] ?`],
    [FR(T.MOY.faux[1]),false,`Tu as pris la moyenne de ${f_}(0) et ${f_}(3). La courbe n’est pas une droite : la moyenne n’est pas au milieu des valeurs aux bornes.`,`9/2 est la moyenne de f(0) et f(3). La courbe est-elle une droite ?`]]),
    reveal:[{p:{g1:1},d:1200}],
    apres:{tex:[[R`\int_0^3 x^{2}\,dx=${T.MOY.int},\quad \mu=\dfrac{${T.MOY.int}}{${T.MOY.b-T.MOY.a}}=${T.MOY.v}`,`∫₀³ x² dx = ${ent(T.MOY.int)}, μ = ${ent(T.MOY.int)}/${ent(T.MOY.b-T.MOY.a)} = ${ent(T.MOY.v)}`]],html:`${ent(T.MOY.v)} est entre ${f_}(0) = ${ent(T.fPar(0))} et ${f_}(3) = ${ent(T.fPar(3))} : la moyenne n’est pas le milieu des valeurs aux bornes.`}}},

/* ===== 8. retour à l'énigme ===== */
{cle:'retour-segment',beat:8,scene:'aire',set:Z('arch',{k:'seg',c1:1,c2:1,p1:1,p2:1,p3:1,g1:1}),d:1,tag:'Archimède',sujet:'l’aire d’un segment de parabole par une intégrale',
  text:()=>{const r=ctx.rep('archimede-pari');return [`Deux questions restaient : pourquoi ${FR(T.RAPPORT)} ? Et sans une infinité de triangles ?`,
    r===0?'Tu avais parié sur un tiers de plus : voici pourquoi, en deux lignes.':r===1?`Tu avais parié sur la moitié de plus : les étages s’arrêtaient sous ${fr(T.SOUS_ARCH,2)}. Voici pourquoi.`:r===2?`Tu avais parié sur le double, l’aire du parallélogramme de même base et de même hauteur : l’arc se courbe vers la corde, et les étages s’arrêtaient sous ${fr(T.SOUS_ARCH,2)}. Voici pourquoi.`:'Voici pourquoi.',
    {t:'La première ligne ?',fort:true}];},
  pari:{...VF([
    [`aire du segment = ${m(R`\int_0^1 (x-x^{2})\,dx`,'∫₀¹ (x − x²) dx')}`,true,`Oui : la corde moins la parabole.`],
    [`aire du segment = ${m(R`\int_0^1 (x^{2}-x)\,dx`,'∫₀¹ (x² − x) dx')}`,false,`Sur [0 ; 1], x² ≤ x : la corde est au-dessus. Cette intégrale vaut ${FR(T.SEG_INV)} : un nombre négatif, pas une aire.`,`Pour x = 1/2, la corde est à 1/2, la parabole à 1/4. Laquelle est au-dessus ?`],
    [`aire du segment = ${m(R`\int_0^1 (x+x^{2})\,dx`,'∫₀¹ (x + x²) dx')}`,false,`Cette intégrale vaut ${FR(T.SEG_SOMME)}, plus que l’aire sous la corde (${FR(T.SOUS_CORDE)}) : le segment est l’aire sous la corde moins l’aire sous la parabole.`,`Le segment est-il sous les deux courbes à la fois, ou entre elles ?`]]),
    reveal:[{p:{r3:1,x2:1},d:900},{p:{g2:1,x3:1},d:900,w:200}],
    apres:{tex:[[R`\text{aire du segment}=\displaystyle\int_0^1 (x-x^{2})\,dx`,'aire du segment = ∫₀¹ (x − x²) dx'],[R`=\left[\dfrac{x^{2}}{2}-\dfrac{x^{3}}{3}\right]_0^1`,'= [x²/2 − x³/3]₀¹'],[R`=${FT(0.5)}-${FT(1/3)}=${FT(T.SEG)}`,`= ${FR(0.5)} − ${FR(1/3)} = ${FR(T.SEG)}`]],
      html:`Sur [0 ; 1], la corde est au-dessus : ${x_} − ${x2} = ${x_}(1 − ${x_}) ≥ 0. ${F_}(1) − ${F_}(0), et ${F_}(0) = 0. Le triangle : le segment vertical en ${x_} = 1/2 mesure 1/2 − 1/4 = ${FR(T.M_ARCH.vert)} ; il coupe le triangle en deux triangles de base ${FR(0.25)} et de hauteur ${FR(0.5)} : 2 × (1/2 × 1/4 × 1/2) = ${FR(T.T_ARCH)}. Et ${FR(T.SEG)} ÷ ${FR(T.T_ARCH)} = ${FR(T.RAPPORT)}. <b>${FR(T.RAPPORT)} : le nombre d’Archimède, en deux lignes.</b>`}}},
{cle:'retour-large',beat:8,scene:'aire',set:Z('arch2',{c1:1,c2:1,p1:1,p2:1,p3:1,g1:1}),d:1,tag:'Archimède',sujet:'le rapport d’Archimède sur une corde plus large',
  text:['Plus large : la corde va de 0 à 2.',{t:'Ici, le segment vaut…',fort:true}],
  pari:{apresScene:true,...BET([[`${FR(T.LARGE.rapport)} du triangle`,'Pari noté. Calcule.',1],[`${FR(T.LARGE.faux[0])} du triangle`,'Pari noté. Calcule.'],[`${FR(T.LARGE.faux[1])} du triangle`,'Pari noté. Calcule.']]),
    reveal:[{p:{g2:1,x2:1},d:900},{p:{r3:1,x3:1},d:1100,w:200}],
    apres:{tex:[[R`\int_0^2 (2x-x^{2})\,dx=4-${FT(T.A(2))}=${FT(T.LARGE.seg)}`,`∫₀² (2x − x²) dx = 4 − ${FR(T.A(2))} = ${FR(T.LARGE.seg)}`],[R`${FT(T.LARGE.seg)}\div${T.LARGE.tri}=${FT(T.LARGE.rapport)}`,`${FR(T.LARGE.seg)} ÷ ${ent(T.LARGE.tri)} = ${FR(T.LARGE.rapport)}`]],
      html:`Le segment et le triangle grandissent tous deux par ${ent(T.LARGE.lecon8)} par rapport à la corde de 0 à 1 : le rapport ne bouge pas. Archimède l’affirme pour tout segment de parabole. <b>${FR(T.RAPPORT)} pour tout segment : deux primitives remplacent une infinité de triangles.</b>`}}},

/* ===== 9. au bac ===== */
{cle:'bac',beat:9,scene:'aire',set:Z('bac24',{c1:1,c2:1}),d:1,sujet:'le premier geste devant une aire entre deux courbes',
  text:['Sciences expérimentales, 2024.',{t:'Quel est le premier geste ?',fort:true}],
  html:()=>ENONCE([`<b>Partie I :</b> On considère les deux fonctions ${u_} et ${I('v')} définies sur ${CT} par : ${m('u(x)=e^{x}','u(x) = eˣ')} et ${m('v(x)=x','v(x) = x')}`,`2. (0,25) Justifier graphiquement que ${m(R`e^{x}-x\gt 0`,'eˣ − x > 0')} pour tout ${x_} de ${CT}`,`3. (0,5) Calculer l’aire de la partie du plan délimitée par la courbe ${m(R`(\mathcal{C}_u)`,'(𝒞u)')}, la courbe ${m(R`(\mathcal{C}_v)`,'(𝒞v)')} et les droites d’équations ${m('x=0','x = 0')} et ${m('x=1','x = 1')}`])+ADMIS(`La question 2 est supposée traitée : eˣ − x &gt; 0 sur ${CT}. Le repère est orthonormé, sans unité donnée en cm : le résultat est en unités d’aire.`,'la question 2')+COMMA+`<p class="pr-note">Ici, ${u_} et ${I('v')} sont les lettres du sujet.</p>`,
  pari:{...VF([
    [`écrire l’aire ${m(R`\int_0^1 (e^{x}-x)\,dx`,'∫₀¹ (eˣ − x) dx')}, car ${m(R`(\mathcal{C}_u)`,'(𝒞u)')} est au-dessus de ${m(R`(\mathcal{C}_v)`,'(𝒞v)')}`,true,`Oui : l’aire entre deux courbes, c’est celle du dessus moins celle du dessous. La question 2 donne le signe de eˣ − x sur [0, 1].`],
    [`écrire l’aire ${m(R`\int_0^1 (x-e^{x})\,dx`,'∫₀¹ (x − eˣ) dx')}, car on retranche la première courbe nommée`,false,`Tu as retranché la courbe du dessus : l’intégrale serait négative, alors qu’une aire ne l’est jamais. C’est la courbe du dessous qu’on retranche.`,`Laquelle des deux courbes est au-dessus ? La question 2 le dit.`],
    [`écrire l’aire ${m(R`\int_0^1 e^{x}\,dx`,'∫₀¹ eˣ dx')}, car la région est sous la courbe ${m(R`(\mathcal{C}_u)`,'(𝒞u)')}`,false,`Tu as pris l’aire sous la courbe, jusqu’à l’axe des abscisses. La région est limitée par ${m(R`(\mathcal{C}_v)`,'(𝒞v)')}, pas par l’axe.`,`La région est-elle limitée par l’axe des abscisses, ou par la droite (𝒞v) ?`]]),
    apres:{html:'On écrit l’aire entre deux courbes : celle du dessus moins celle du dessous, sur [0, 1].'}}},
{cle:'bac-calc',beat:9,scene:'aire',set:Z('bac24',{c1:1,c2:1}),d:1,sujet:'calculer l’aire entre deux courbes avec une primitive',
  text:['Voici le début de la copie. Question 3 : 0,5 point (barème imprimé du sujet).'],
  deriv:[{tex:R`\text{sur }[0,1],\ e^{x}-x\gt 0`,alt:'sur [0, 1], eˣ − x > 0',r:'Question 2 : la courbe de u est au-dessus de celle de v.'},
    {tex:R`A=\displaystyle\int_0^1 (e^{x}-x)\,dx\ \text{unités d’aire}`,alt:'A = ∫₀¹ (eˣ − x) dx unités d’aire',r:'L’aire entre deux courbes : celle du dessus moins celle du dessous.'},
    {tex:R`x\mapsto e^{x}-\dfrac{x^{2}}{2}\ \text{est une primitive de}\ x\mapsto e^{x}-x`,alt:'x ↦ eˣ − x²/2 est une primitive de x ↦ eˣ − x',r:'Linéarité ; table des primitives.'}],
  pari:{label:`La ligne suivante${NNB}?`,reveal:[{p:{r1:1,x2:1},d:1300}],...VF([
    [m(R`A=\left(e^{1}-${TF(T.B24.demi)}\right)-\left(e^{0}-0\right)=e-${TF(T.B24.cste)}`,'A = (e¹ − 1/2) − (e⁰ − 0) = e − 3/2'),true,`Oui : ${F_}(1) − ${F_}(0), avec e⁰ = 1.`],
    [m(R`A=\left(e^{1}-${TF(T.B24.demi)}\right)-\left(0-0\right)=e-${TF(T.B24.demi)}`,'A = (e¹ − 1/2) − (0 − 0) = e − 1/2'),false,`Tu as lu e⁰ comme 0. e⁰ = 1.`,`Que vaut e⁰ ?`],
    [m(R`A=\left(e^{0}-0\right)-\left(e^{1}-${TF(T.B24.demi)}\right)=${TF(T.B24.cste)}-e`,'A = (e⁰ − 0) − (e¹ − 1/2) = 3/2 − e'),false,`Tu as écrit ${F_}(0) − ${F_}(1) : une aire n’est jamais négative, et la borne du haut vient en premier.`,`Une aire peut-elle être négative ? Quelle borne vient en premier ?`]]),
    apres:{tex:[[R`A=e-${FT(T.B24.cste)}\ \text{unités d’aire}\approx${T.TN(T.B24.aire,2)}`,`A = e − 3/2 unités d’aire ≈ ${z2(T.B24.aire)}`]],
      html:`Même geste en sciences mathématiques, Bac 2019, exercice 4, I 5-c (0,5) : « Calculer en fonction de ${m(R`\alpha`,'α')}, en ${m(R`cm^2`,'cm²')}, l’aire du domaine plan limité par la courbe ${m('(C)','(C)')} et les droites d’équations respectives : ${m('y=0','y = 0')}, ${m('x=0','x = 0')} et ${m(R`x=\alpha`,'x = α')} ». Comme ${f_} ≤ 0 sur [0, α] (question 5-a), l’aire est ${m(R`-\int_0^{\alpha} f`,'−∫₀^α f')}, puis la conversion en cm².`}}},
{cle:'bac-2',beat:9,scene:'aire',set:Z('bac20',{c1:1}),d:1,sujet:'la dérivée d’un produit dans « montrer que G est une primitive »',
  text:['Sciences expérimentales, 2020.',{t:`Question 2-a : la ligne de ${I('G')}′(${x_}) ?`,fort:true}],
  html:()=>ENONCE([`On considère la fonction numérique ${g_} définie sur ${m(R`]0,+\infty[`,']0, +∞[')} par ${m(R`g(x)=2\sqrt{x}-2-\ln x`,'g(x) = 2√x − 2 − ln x')}`,`2. a) (0,75) Montrer que la fonction ${m(R`G : x\mapsto x\left(-1+\dfrac43\sqrt{x}-\ln x\right)`,'G : x ↦ x(−1 + (4/3)√x − ln x)')} est une primitive de ${g_} sur ${m(R`]0,+\infty[`,']0, +∞[')}`,`b) (0,75) Calculer l’intégrale ${m(R`\displaystyle\int_1^4 g(x)\,dx`,'∫₁⁴ g(x) dx')}`])+ADMIS(`(√${x_})′ = 1/(2√${x_}) ; (ln ${x_})′ = 1/${x_}.`,'deux dérivées'),
  deriv:[{tex:R`G=uv\ \text{avec}\ u(x)=x\ \text{et}\ v(x)=-1+\dfrac43\sqrt{x}-\ln x`,alt:'G = uv avec u(x) = x et v(x) = −1 + (4/3)√x − ln x',r:'Donnée.'}],
  pari:{label:'Réponds',...VF([
    [`${m(R`G'(x)=1\times\left(-1+\dfrac43\sqrt{x}-\ln x\right)`,'G′(x) = 1 × (−1 + (4/3)√x − ln x)')} ${m(R`{}+x\times\left(\dfrac{2}{3\sqrt{x}}-\dfrac1x\right)`,'+ x × (2/(3√x) − 1/x)')}`,true,`Oui : ${u_}′ = 1 et ${I('v')}′ = 2/(3√${x_}) − 1/${x_} ; (${u_}${I('v')})′ = ${u_}′${I('v')} + ${u_}${I('v')}′.`],
    [`${m(R`G'(x)=1\times\left(\dfrac{2}{3\sqrt{x}}-\dfrac1x\right)`,'G′(x) = 1 × (2/(3√x) − 1/x)')} ${m(R`{}+x\times\left(-1+\dfrac43\sqrt{x}-\ln x\right)`,'+ x × (−1 + (4/3)√x − ln x)')}`,false,`Tu as échangé les dérivées : (${u_}${I('v')})′ = ${u_}′${I('v')} + ${u_}${I('v')}′, pas ${u_}′${I('v')}′ + ${u_}${I('v')}. Un seul facteur est dérivé dans chaque terme.`,`Dans chaque terme, un seul facteur est dérivé. Lequel ?`],
    [`${m(R`G'(x)=1\times\left(-1+\dfrac43\sqrt{x}-\ln x\right)`,'G′(x) = 1 × (−1 + (4/3)√x − ln x)')} ${m(R`{}-x\times\left(\dfrac{2}{3\sqrt{x}}-\dfrac1x\right)`,'− x × (2/(3√x) − 1/x)')}`,false,`Tu as mis le signe − du quotient. La dérivée d’un produit s’écrit avec un signe + entre les deux termes.`,`Le signe entre les deux termes : celui de la dérivée d’un produit, ou d’un quotient ?`]]),
    apres:{html:`(${u_}${I('v')})′ = ${u_}′${I('v')} + ${u_}${I('v')}′.`,tex:[[R`G'(x)=-1+${TF(T.B20.k)}\sqrt{x}-\ln x+${TF(T.B20.k2)}\sqrt{x}-1`,'G′(x) = −1 + (4/3)√x − ln x + (2/3)√x − 1'],[R`=2\sqrt{x}-2-\ln x=g(x)`,'= 2√x − 2 − ln x = g(x)']]}}},
{cle:'bac-2-calc',beat:9,scene:'aire',set:Z('bac20',{c1:1}),d:1,sujet:'calculer G en une borne sans erreur de valeur',
  text:['La question 2-a est démontrée. Place à la question 2-b.',{t:`La ligne de ${I('G')}(4) ?`,fort:true}],
  html:()=>ENONCE([`b) (0,75) Calculer l’intégrale ${m(R`\displaystyle\int_1^4 g(x)\,dx`,'∫₁⁴ g(x) dx')}`]),
  deriv:[{tex:R`G=uv\ \text{avec}\ u(x)=x\ \text{et}\ v(x)=-1+\dfrac43\sqrt{x}-\ln x`,alt:'G = uv avec u(x) = x et v(x) = −1 + (4/3)√x − ln x',r:'Donnée.'},
    {tex:R`G'(x)=u'(x)v(x)+u(x)v'(x)`,alt:'G′(x) = u′(x)v(x) + u(x)v′(x)',r:'La dérivée d’un produit.'},
    {tex:R`G'(x)=2\sqrt{x}-2-\ln x=g(x)`,alt:'G′(x) = 2√x − 2 − ln x = g(x)',r:'Donc G est une primitive de g.'}],
  pari:{label:`La ligne de G(4)${NNB}?`,...VF([
    [`G(4) = 4(−1 + ${FR(Cg)} − ln 4) = ${FR(G4ok)} − 4 ln 4`,true,`Oui : √4 = 2, donc (4/3)√4 = ${FR(Cg)}.`],
    [`G(4) = 4(−1 + ${FR(Cg2)} − ln 4) = ${FR(G4s)} − 4 ln 4`,false,`Tu as lu √4 comme 4. √4 = 2, donc (4/3)√4 = ${FR(Cg)}.`,`Que vaut √4 ?`],
    [`G(4) = −1 + ${FR(Cg)} − ln 4 = ${FR(G4x)} − ln 4`,false,`Tu as oublié le facteur ${x_} : G(${x_}) = ${x_} × (…), et ${x_} vaut 4.`,`G(x) = x × (…). Que vaut le premier facteur en 4 ?`]]),
    apres:{tex:[[R`G(1)=1\times\left(-1+${FT(4/3)}-0\right)=${FT(T.B20.cG1)}`,`G(1) = 1 × (−1 + ${FR(4/3)} − 0) = ${FR(T.B20.cG1)}`]]}}},
{cle:'bac-2-fin',beat:9,scene:'aire',set:Z('bac20',{c1:1}),d:1,sujet:'conclure : G(b) − G(a), sans oublier G(a)',
  text:['Les lignes de G(4) et de G(1) sont écrites. Il reste à conclure.'],
  html:()=>ENONCE([`b) (0,75) Calculer l’intégrale ${m(R`\displaystyle\int_1^4 g(x)\,dx`,'∫₁⁴ g(x) dx')}`]),
  deriv:[{tex:R`G\ \text{est une primitive de}\ g\ \text{sur}\ ]0,+\infty[`,alt:'G est une primitive de g sur ]0, +∞[',r:'Question 2-a.'},
    {tex:R`G(4)=${FT(T.B20.cG4)}-4\ln4`,alt:`G(4) = ${FR(T.B20.cG4)} − 4 ln 4`,r:'La ligne de G(4).'},
    {tex:R`G(1)=${FT(T.B20.cG1)}`,alt:`G(1) = ${FR(T.B20.cG1)}`,r:'La ligne de G(1).'}],
  pari:{label:`La conclusion${NNB}?`,reveal:[{p:{r1:1,x2:1},d:1200}],...VF([
    [m(R`\int_1^4 g(x)\,dx=G(4)-G(1)`,'∫₁⁴ g(x) dx = G(4) − G(1)'),true,`Oui : ${F_}(${I('b')}) − ${F_}(${I('a')}), avec ${I('b')} = 4 et ${I('a')} = 1.`],
    [m(R`\int_1^4 g(x)\,dx=G(1)-G(4)`,'∫₁⁴ g(x) dx = G(1) − G(4)'),false,`Tu as écrit ${F_}(${I('a')}) − ${F_}(${I('b')}) : la borne du haut vient en premier. Le résultat serait négatif, alors que ${g_} est positive.`,`F(b) − F(a) : quelle borne en premier ?`],
    [m(R`\int_1^4 g(x)\,dx=G(4)`,'∫₁⁴ g(x) dx = G(4)'),false,`Tu as oublié G(1), qui vaut ${FR(T.B20.cG1)} (la ligne de G(1)), pas 0. ${F_}(${I('a')}) se retranche, même quand il n’est pas nul.`,`G(1) vaut-il 0 ? Relis la ligne de G(1).`]]),
    apres:{tex:[[R`\int_1^4 g(x)\,dx=${FT(T.B20.cG4)}-4\ln4-${FT(T.B20.cG1)}=${FT(T.B20.rationnel)}-4\ln4`,`∫₁⁴ g(x) dx = ${FR(T.B20.cG4)} − 4 ln 4 − ${FR(T.B20.cG1)} = ${FR(T.B20.rationnel)} − 4 ln 4`]],html:`Valeur approchée : ${z2(T.B20.v)}. Barème : 2-a, 0,75 point ; 2-b, 0,75 point (barème imprimé du sujet).`}}},
{cle:'bac-redige',beat:9,scene:'aire',set:Z('bac22',{c1:1,r1:1}),d:1,sujet:'rédiger « vérifier une primitive, puis calculer l’intégrale »',
  text:['Un autre sujet, sans aide : Sciences expérimentales 2022, session normale, exercice 4.','À toi d’écrire la question 1-a en entier, comme sur ta copie.'],
  html:()=>ENONCE([`On considère la fonction ${I('h')} définie sur ${m(R`\mathbb{R}`,'ℝ')} par ${m('h(x)=(x+1)e^x','h(x) = (x + 1)eˣ')}`,`1. a) (0,75) Vérifier que ${m(R`x\mapsto xe^x`,'x ↦ x eˣ')} est une primitive de la fonction ${I('h')} sur ${m(R`\mathbb{R}`,'ℝ')} ; puis calculer ${m(R`I=\displaystyle\int_{-1}^0 h(x)\,dx`,'I = ∫_{−1}^0 h(x) dx')}`]),
  redige:{sur:0.75,p:{x2:1},consigne:'Prends une feuille. Écris la vérification, puis le calcul. Ensuite, on compare.',
    indices:[`Vérifier une primitive, c’est dériver. Ici, on dérive un produit : ${m("(uv)'=u'v+uv'",'(uv)′ = u′v + uv′')}.`,`Écris ensuite le crochet, borne du haut d’abord : ${F_}(0) − ${F_}(−1). Attention aux deux signes − en −1.`],
    lignes:[
      {t:`J’ai dérivé le produit : ${m(R`(xe^x)'=1\times e^x+x\times e^x`,'(x eˣ)′ = 1 × eˣ + x × eˣ')}.`,p:0.25},
      {t:`J’ai factorisé et conclu : ${m('(x+1)e^x=h(x)','(x + 1)eˣ = h(x)')}, donc c’est une primitive de ${I('h')} sur ${m(R`\mathbb{R}`,'ℝ')}.`,p:0.125},
      {t:`J’ai écrit le crochet, haut moins bas : ${m(R`I=\left[xe^x\right]_{-1}^{0}`,'I = [x eˣ] de −1 à 0')} ${m(R`{=0-\left(-e^{-1}\right).}`,'= 0 − (−e^{−1}).')}`,p:0.25},
      {t:`J’ai la valeur : ${m(R`I=\dfrac1e`,'I = 1/e')}.`,p:0.125}],
    note:`e<sup>−1</sup>, ou « environ ${z2(T.B22.v)} » après la valeur exacte : c’est la même réponse. Le sujet compte 0,75 point ; le partage ligne par ligne est le nôtre.`}},

/* ===== 10. programme SM ===== */
{cle:'sm-puissance',beat:10,scene:'aire',set:FAM('cbrt'),d:1,sujet:'la primitive de x^r',
  text:['Programme SM. En PC et SVT, les puissances réelles ne sont pas à ton programme.',`Pour ${I('r')} réel, ${I('r')} ≠ −1 : ${m(R`(x^{r+1})'=(r+1)x^{r}`,'(x^{r+1})′ = (r + 1) x^r')} sur ]0 ; +∞[.`,{t:`Une primitive de ${m(R`f(x)=x^{1/3}`,'f(x) = x^{1/3}')} ?`,fort:true}],
  html:()=>`<button type="button" class="ctl-btn alt saut" data-aller="q1">Passer à la suite →</button>`,
  pari:{...VF([
    [m(R`${TF(T.SMP.coef)}\,x^{${FR(T.SMP.R)}}`,`(${FR(T.SMP.coef)}) x^{${FR(T.SMP.R)}}`),true,`Oui : ${m(R`\left(${TF(T.SMP.coef)}x^{4/3}\right)'=${TF(T.SMP.coef)}\cdot${TF(T.SMP.R)}x^{1/3}=x^{1/3}`,'((3/4)x^{4/3})′ = (3/4)(4/3)x^{1/3} = x^{1/3}')}.`],
    [m(R`${TF(T.SMP.r)}\,x^{-2/3}`,`(${FR(T.SMP.r)}) x^{−2/3}`),false,`Tu as dérivé x^{1/3} : sa dérivée est (1/3)x^{−2/3}. On cherche une fonction dont la dérivée est x^{1/3}.`,`(1/3)x^{−2/3} est la dérivée de x^{1/3}.`],
    [m(R`3\,x^{4/3}`,`${ent(T.SMP.faux[1])} x^{${FR(T.SMP.R)}}`),false,`Tu as divisé par ${I('r')} = ${FR(T.SMP.r)} au lieu de ${I('r')} + 1 = ${FR(T.SMP.R)} : 3x^{4/3} a pour dérivée 4x^{1/3}.`,`On divise par r + 1 = 4/3, pas par r.`]]),
    reveal:FAMREV('cbrt'),
    apres:{html:`Une primitive de ${sup(x_,I('r'))} : ${sup(x_,I('r')+'+1')}/(${I('r')} + 1) ; de ${u_}′${sup(u_,I('r'))} : ${sup(u_,I('r')+'+1')}/(${I('r')} + 1), ${u_} &gt; 0.`}}},
{cle:'sm-arctan',beat:10,scene:'aire',set:FAM('atan'),d:1,sujet:'la primitive de 1/(1 + x²) : arctan',
  text:[`${m(R`\arctan'(x)=\dfrac1{1+x^{2}}`,'arctan′(x) = 1/(1 + x²)')}, dérivée d’une fonction réciproque.`,{t:`${m(R`\int_0^1 \dfrac{dx}{1+x^{2}}`,'∫₀¹ dx/(1 + x²)')} = ?`,fort:true}],
  pari:{...VF([
    [m(R`\dfrac{\pi}{4}`,'π/4'),true,`Oui : arctan 1 − arctan 0 = π/4 − 0.`],
    [m(R`\ln 2`,'ln 2'),false,`Tu as forcé la forme ${u_}′/${u_}. Pour obtenir ln(1 + ${x2}), il faudrait 2${x_} au numérateur : ici la primitive est arctan.`,`Pour u′/u, il faudrait 2x au numérateur. Y est-il ?`],
    [ent(T.ATAN.faux[1]),false,`Tu as lu arctan 1 comme 1. arctan 1 est un angle : celui dont la tangente vaut 1, soit π/4.`,`arctan 1 est un angle : lequel a pour tangente 1 ?`]]),
    reveal:[{p:{r1:1},d:1100}],
    apres:{tex:[[R`\arctan1-\arctan0=\dfrac{\pi}{4}`,'arctan 1 − arctan 0 = π/4']]}}},

/* ===== 11. bilan ===== */
{cle:'q1',beat:11,scene:'quiz',set:{qi:0,rv:0},sujet:'passer de l’intégrale à l’aire quand f est négative',
  text:[`Trois copies d’élèves, pour finir : chacune est juste ou fausse. La première : « ${f_}(${x_}) = ${x_} − 2. ∫₀² ${f_}(${x_}) d${x_} = ${ent(Q1.v)}, donc l’aire du domaine limité par la courbe, l’axe des abscisses et les droites ${x_} = 0 et ${x_} = 2 vaut ${ent(Q1.v)} u.a. »`,{t:'Que dis-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`fausse : ${f_} ≤ 0 sur [0 ; 2], et l’aire vaut ${ent(Q1.aire)} ${UAL(Q1.aire)}`,true,`Oui : ${f_} ≤ 0 sur [0 ; 2], l’intégrale est négative, l’aire est son opposée.`],
    [`juste : l’aire du domaine est égale à l’intégrale`,false,`Tu as pris l’intégrale pour l’aire. Sous l’axe, l’intégrale est négative ; l’aire est son opposée.`,`Une aire peut-elle être négative ?`],
    [`fausse : l’intégrale vaut ${ent(-Q1.v)}, c’est ${F_}(0) − ${F_}(2)`,false,`Tu as inversé les bornes : ${F_}(2) − ${F_}(0) = ${ent(Q1.v)} est juste. C’est le passage de l’intégrale à l’aire qui manque.`,`F(b) − F(a) donne bien −2. Que faut-il faire de ce signe pour une aire ?`]])}},
{cle:'q2',beat:11,scene:'quiz',set:{qi:1,rv:0},sujet:'l’intégrale d’un produit n’est pas le produit des intégrales',
  text:[`Une copie : « ∫₀¹ 2${x_}(${x2} + 1) d${x_} = (∫₀¹ 2${x_} d${x_}) × (∫₀¹ (${x2} + 1) d${x_}) = ${ent(Q2.g1)} × ${FR(Q2.g2)} = ${FR(Q2.g1*Q2.g2)}. »`,{t:'Que dis-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:3},d:1800}],...VF([
    ['fausse : la linéarité ne s’applique pas à un produit',true,`Oui : la linéarité vaut pour les sommes et les coefficients, jamais pour un produit : l’intégrale d’un produit n’est pas le produit des intégrales.`],
    ['juste : la copie applique la linéarité de l’intégrale',false,`Tu as appliqué la linéarité à un produit. Elle vaut pour une somme et un coefficient constant, pas pour ${f_} × ${g_}.`,`La linéarité parle de sommes et de coefficients. Y a-t-il un produit de fonctions ?`],
    [`fausse : ∫₀¹ (${x2} + 1) d${x_} est mal calculé, il vaut ${ent(Q2.faux)}`,false,`Tu as recalculé une intégrale juste : ∫₀¹ (${x2} + 1) d${x_} = ${FR(Q2.g2)}. C’est la manière de les combiner qui est fausse.`,`Calcule ∫₀¹ (x² + 1) dx : 1/3 + 1.`]]),
    apres:{html:`2${x_}(${x2} + 1) = ${u_}′${u_} : une primitive est (${x2} + 1)²/2, et l’intégrale vaut 2 − 1/2 = ${FR(Q2.vrai)}.`}}},
{cle:'q3',beat:11,scene:'quiz',set:{qi:2,rv:0},sujet:'convertir une aire en cm² dans un repère orthogonal',
  text:[`Une copie : « Le repère est orthogonal : ${m(R`\|\vec{\imath}\|`,'‖ı⃗‖')} = ${ent(Q3.i)} cm, ${m(R`\|\vec{\jmath}\|`,'‖ȷ⃗‖')} = ${ent(Q3.j)} cm. ∫₀¹ (e<sup>${x_}</sup> − ${x_}) d${x_} = e − ${FR(1.5)}, donc l’aire du domaine vaut (e − ${FR(1.5)}) cm². »`,{t:'Que dis-tu de cette copie ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`fausse : 1 u.a. vaut ${ent(Q3.i)} × ${ent(Q3.j)} = ${ent(Q3.u)} cm², et l’aire vaut (${ent(Q3.u)}e − ${ent(Q3.u*1.5)}) cm²`,true,`Oui : 1 u.a. = ${ent(Q3.i)} cm × ${ent(Q3.j)} cm = ${ent(Q3.u)} cm², donc l’aire vaut ${ent(Q3.u)}(e − ${FR(1.5)}) ≈ ${z2(Q3.aire)} cm².`],
    [`juste : une intégrale donne directement une aire en cm²`,false,`Tu as pris l’unité d’aire pour le cm². Ici 1 u.a. = ${ent(Q3.u)} cm², pas 1 cm².`,`Une unité d’aire est le rectangle construit sur les deux unités des axes. Combien de cm² ?`],
    [`fausse : 1 u.a. vaut ${ent(Q3.i)} + ${ent(Q3.j)} = ${ent(Q3.i+Q3.j)} cm², et l’aire vaut (${ent(Q3.i+Q3.j)}e − ${FR((Q3.i+Q3.j)*1.5)}) cm²`,false,`Tu as additionné les deux unités. L’aire d’un rectangle est le produit de ses côtés : ${ent(Q3.i)} × ${ent(Q3.j)}.`,`Quelle est l’aire d’un rectangle de côtés 2 cm et 1 cm ?`]])}},
{cle:'fin',beat:11,scene:'end',set:{n:0},seq:[{p:{n:7},d:3600,w:300}],
  text:['Fin de la leçon « Primitives et calcul intégral ».'],html:()=>profileHTML()}
];

// une inégalité ne commence jamais une ligne : espace insécable devant < et >
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>) /g,' $1 '):s;
const insecT=v=>typeof v==='function'?()=>insecT(v()):Array.isArray(v)?v.map(insecT):v&&typeof v==='object'&&'t' in v?{...v,t:insec(v.t)}:insec(v);
STEPS.forEach(st=>{st.text=insecT(st.text);const P=st.pari||st.verifie;
  if(P)P.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});
  (st.deriv||[]).forEach(x=>{x.r=insec(x.r);});
  if(P&&P.apres&&P.apres.html)P.apres.html=insec(P.apres.html);
  if(typeof st.html==='function'){const h=st.html;st.html=()=>insec(h());}});

/* ---------- les mots ---------- */
const mots={
  primitive:{t:'primitive',d:'Une primitive de <i>f</i> sur un intervalle <i>I</i> est une fonction <i>F</i>, dérivable sur <i>I</i>, dont la dérivée est <i>f</i> : <i>F</i>′ = <i>f</i>. Une fonction continue sur un intervalle en a une infinité, qui diffèrent d’une constante.'},
  integrale:{t:'intégrale',d:'Pour une fonction <i>f</i> continue sur un intervalle <i>I</i>, <i>a</i> et <i>b</i> dans <i>I</i>, et <i>F</i> une primitive de <i>f</i> sur <i>I</i>, l’intégrale de <i>f</i> de <i>a</i> à <i>b</i> est <i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>). Elle ne dépend pas de la primitive choisie.'},
  'unite-aire':{t:'unité d’aire',d:'L’unité d’aire (u.a.) est l’aire du rectangle construit sur les unités des deux axes. Si l’unité des abscisses vaut <i>p</i> cm et celle des ordonnées <i>q</i> cm, 1 u.a. = <i>p</i> × <i>q</i> cm².'},
  'valeur-moyenne':{t:'valeur moyenne (pour aller plus loin)',d:'La valeur moyenne de <i>f</i> sur [<i>a</i> ; <i>b</i>] (<i>a</i> &lt; <i>b</i>) est le nombre μ = (1/(<i>b</i> − <i>a</i>)) ∫ₐᵇ <i>f</i>(<i>x</i>) d<i>x</i> : la hauteur du rectangle de base [<i>a</i> ; <i>b</i>] qui a la même aire que la région sous la courbe.'}
};
Object.values(mots).forEach(mm=>{mm.d=insec(mm.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q=[['q1','l’aire quand f est négative','exercice 7'],['q2','l’intégrale d’un produit','exercice 6'],['q3','l’aire en cm²','exercice 7']];
  const res=Q.map(([k])=>ctx.juste(k));
  const {phrase}=ctx.bilan();
  const r=k=>ctx.rep(k),paris=[];
  if(r('archimede-pari')!=null)paris.push(r('archimede-pari')===0?'tu avais vu que le segment vaut un tiers de plus que le triangle':'le rapport d’Archimède t’a surpris');
  if(r('aire-borne')!=null)paris.push(r('aire-borne')===2?'tu avais vu que l’aire est multipliée par 8':'l’aire sous la parabole t’a surpris');
  if(r('constante')!=null)paris.push(r('constante')===1?'tu avais vu qu’il y a une infinité de primitives':'le nombre de primitives t’a surpris');
  if(r('signe-integrale')!=null)paris.push(r('signe-integrale')===1?'tu avais vu qu’une intégrale peut être négative':'le signe de l’intégrale t’a surpris');
  const ligne=`${phrase}${paris.length?` Tes paris : ${paris.join(' ; ')}.`:''}`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${Q[i][1]} : ${Q[i][2]}</li>`).join('')
    +'<li>· les primitives usuelles : exercice 1</li><li>· les formules de primitives : exercice 2</li><li>· vérifier une primitive : exercice 3</li><li>· la primitive qui vérifie une condition : exercice 4</li><li>· calculer une intégrale : exercice 5</li><li>· en SM, x^r et arctan : exercice 9</li>';
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/primitives/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- contrôles par étape ---------- */
const resetS=()=>{S.nOk=false;S.nMontre=false;S.nEssais=0;S.nDispo=false;};
resetS();
let minuteurN=null;
let boucle=0;
const CTL={
  // n : le nombre d'étages de triangles, de 1 à 5 ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend n = 5
  n:{html:()=>`<div class="ctl"><label class="sl"><span>Étages <i>n</i> = <output id="on"></output></span><input id="rn" type="range" min="1" max="${E_ARCH}" step="1" value="1"></label></div><p class="ctl-note" id="nfb"></p><button type="button" class="ctl-btn alt${S.nDispo&&!S.nOk&&!S.nMontre?'':' pr-cache'}" id="nmontre"${S.nMontre||S.nOk?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.aire,rn=$('#rn'),bt=$('#nmontre');
      const dispo=()=>{if(S.nOk||S.nMontre)return;S.nDispo=true;const b=$('#nmontre');if(b)b.classList.remove('pr-cache');};
      const pose=n=>{sc.p.n=n;sc.p.x1=1;sc.render();};
      const sync=()=>{if(!$('#on'))return;const n=+rn.value;$('#on').textContent=n;
        if(n>=E_ARCH&&!S.nOk&&!S.nMontre){S.nOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();}
        $('#nfb').innerHTML=ty(n>=E_ARCH?`<b>Chaque étage ajoute le quart du précédent.</b> Après ${n} étages : ${z3(T.CUMUL[n])} fois le triangle, sous ${FR(T.RAPPORT)} ≈ ${z3(T.RAPPORT)}.`:`Étage ${n} : ${z3(T.CUMUL[n])} fois le triangle. Fais glisser vers la droite.`);};
      rn.addEventListener('input',()=>{ctx.stop();pose(+rn.value);sync();});
      rn.addEventListener('change',()=>{if(S.nOk||S.nMontre)return;S.nEssais++;if(S.nEssais>=2)dispo();});
      bt.addEventListener('click',()=>{if(S.nOk||S.nMontre)return;S.nMontre=true;bt.disabled=true;bt.hidden=true;ctx.majNav();ctx.stop();
        const mon=++boucle;(async()=>{for(let n=+rn.value;n<=E_ARCH;n++){if(mon!==boucle||!$('#rn'))return;rn.value=n;pose(n);sync();await ctx.wait(800);}sync();})();});
      pose(+rn.value);sync();
      clearTimeout(minuteurN);minuteurN=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='archimede-curseur')dispo();},20000);}},
};
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);
return {BEATS,STEPS,CTL,mots,profileHTML,autrement:AUTREMENT,
  reset(){resetS();},
  plain:s=>s.replace(/\+∞/g,' plus l’infini').replace(/−∞/g,' moins l’infini').replace(/≤/g,' inférieur ou égal à ').replace(/≥/g,' supérieur ou égal à ').replace(/≠/g,' différent de ').replace(/∫/g,' intégrale ').replace(/π/g,' pi '),
  demonter(){boucle++;clearTimeout(minuteurN);root.removeEventListener('click',surSaut);}};
});
}
