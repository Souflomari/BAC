/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Anneaux, corps, espaces vectoriels » (format v3) : l'anneau, le diviseur de zéro, le corps, l'espace vectoriel et ses
 * bases, un plan de matrices aI + bK, et le transport de deux lois. Suite de « Lois et groupes », dont elle reprend les scènes.
 * Plan d'auteur : docs/refonte/specs/structures-corps.md ; règles : docs/refonte/07-regles-du-format.md. Réservée aux filières SM.
 *
 * Dix parties, 53 étapes : l'énigme (x² = x a quatre solutions modulo 6 : quelle ligne de la preuve casse ?), ce qu'il faut savoir,
 * l'anneau, le corps (et la réponse à l'énigme), l'espace vectoriel, un plan de matrices, deux lois à la fois, au bac (2022 normale,
 * commenté), à toi (2025 normale, puis 2017 normale sur papier), et le bilan.
 *
 * Les scènes vivent dans structures-corps-scenes-{a,b}.js ; les nombres et les lignes des copies dans structures-corps-outils.js,
 * qui refait chaque calcul et refuse de se charger si l'un d'eux est faux.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./structures-corps-autrement";
import * as T from "./structures-corps-outils";
import { scenesA } from "./structures-corps-scenes-a";
import { scenesB } from "./structures-corps-scenes-b";
import { lireNombre, proche } from "./exercices/nombre";

const { M, avant, tout, qs, qv } = T;

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {scenes,S:ST}=ctx;
const $=ctx.$;
const O0=T.outilsScene(ctx);
const {ty}=O0;
// un texte de scène : sa taille en clair, et « ~ » pour l'étoile de E* (voir COPIES)
// une lettre italique penche sur ce qui la suit : une espace fine avant un prime ou une espace
const aere=s=>String(s).replace(/\*([^\s*][^*]*)\*(?=[ ′])/g,'*$1*\u200a');
const setFx=(t,s)=>{const a=t.__s;O0.setFx(t,aere(s));if(t.__s!==a)t.querySelectorAll('tspan').forEach(x=>{if(x.textContent.includes('~'))x.textContent=x.textContent.replace(/~/g,'*');});};
const tx=(g,x,y,s,taille,cls,ancre)=>{const t=O0.fx(g,x,y,'',cls,ancre);t.__fs=taille;t.setAttribute('font-size',taille);setFx(t,s);return t;};
const titre=(g,a,b)=>{const A=O0.titre(g,'','');const set=(u,v)=>{setFx(A.T,u||'');setFx(A.S,v||'');};set(a,b);return {...A,set};};
const O={...O0,setFx,tx,titre};

/* ---------- petits morceaux de texte ---------- */
const NW=s=>`<span class="nw">${s}</span>`;
const Mn=(t,a)=>NW(M(t,a));
const L=l=>`<i>${l}</i>`;
const X=L('x'), Y=L('y'), Z=L('z'), A=L('a'), B=L('b'), C=L('c'), D=L('d'), U=L('u'), V=L('v'), W=L('w'), K=L('K'), E=L('E'), F=L('F'), GA=L('A'), GB=L('B'), GX=L('X'), GY=L('Y'), GN=L('N'), n=L('n');
const sup=(b,e)=>`${b}<sup>${e}</sup>`, sub=(b,e)=>`${b}<sub>${e}</sub>`;
const M2=`${sub('M',2)}(ℝ)`, M3=`${sub('M',3)}(ℝ)`, K2=sup(K,2), R2=sup('ℝ',2);
const pm=(a,b,c,d)=>String.raw`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`;
const mat=(nom,a,b,c,d)=>Mn(`${nom}=${pm(a,b,c,d)}`,`${L(nom)} = (${a} ${b} ; ${c} ${d})`);
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
// un pari de prédiction : [texte, retour, vrai ?]
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une copie : ses lignes jusqu'à la ligne attendue, puis tout
const CO=(c,n=avant(c))=>({c,n,rv:0});
const CADRE=c=>[0,40,1000,T.dispo(c).bas-10];
const FINI=c=>[{p:{rv:1},d:700},{p:{n:tout(c)},d:900}];
// un état du plan : les réglages par défaut, puis ceux de l'étape
const PL=o=>({vue:'pres',noms:'xy',vec:'',pts:'',pv:0,pz:0,gr:0,vx:3,vy:5,ent:0,dr:0,t:1,cb:0,lg:'',lo:0,ti:'',su:'',...o});
const TA=o=>({n:6,dg:0,full:0,pz:0,hi:'',ro:0,lg:'',lo:0,ti:'',su:'',...o});

const QUIZ=[
  {tag:'Une copie',big:['« Avec α = β = 0, on a α*u* + β*v* = 0.','Donc (*u*, *v*) est libre. »'],r:['toutes les familles passent ce test','on part de α*u* + β*v* = 0, et on montre α = β = 0']},
  {tag:'Une copie',big:['« ℤ est un anneau intègre.','Donc ℤ est un corps. »'],r:['2 est non nul, et 1/2 n’est pas dans ℤ','un corps commutatif est intègre,','mais la réciproque est fausse']}];
const FIN=[
  ['Un anneau : deux lois et la distributivité.','On ajoute, on multiplie, on développe.'],
  ['Un diviseur de zéro n’a pas d’inverse.','Il en existe un ? Ce n’est pas un corps.'],
  ['Un corps commutatif : deux groupes commutatifs.','(*K*, +) et (*K* − {0}, ×), et la distributivité.'],
  ['Une base : libre et génératrice.','Chaque vecteur a une recette, et une seule.'],
  ['Des matrices *a*I + *bK* : calcule *K*^{2}.','Toute la multiplication en dépend.']];
scenesA(ctx,O);
scenesB(ctx,O,QUIZ,FIN);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’anneau',court:'Anneau'},{name:'Le corps',court:'Corps'},{name:'L’espace vectoriel',court:'Vecteurs'},{name:'Un plan de matrices',court:'Matrices'},{name:'Deux lois à la fois',court:'Deux lois'},{name:'Au bac',court:'Au bac'},{name:'À toi',court:'À toi'},{name:'Bilan',court:'Bilan'}
];

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'carre',beat:0,scene:'table',set:TA({ti:'Multiplier modulo 6',su:'la diagonale : chaque nombre par lui-même'}),sujet:'une équation modulo 6',
  text:[`Dans ℝ, ${NW(`${sup(X,2)} = ${X}`)} a deux solutions : 0 et 1.`,`Modulo 6, on calcule avec 0, 1, 2, 3, 4, 5, et on ne garde que le reste de la division par 6. Ainsi ${NW('4 × 5 = 20 ≡ 2')}.`,{t:'Combien de ces six nombres sont égaux à leur carré ?',fort:true}],
  pari:{...BET([
    ['deux','Tu paries que rien ne change : 0 et 1. Regarde la diagonale se remplir.'],
    ['trois','Tu paries qu’un nombre s’ajoute. Regarde la diagonale se remplir.'],
    ['quatre','Tu paries que deux nombres s’ajoutent. Regarde la diagonale se remplir.',1]]),apresScene:true,
    reveal:[{p:{dg:6},d:2400},{p:{ro:1,lg:'0, 1, 3 et 4 : quatre solutions',lo:1},d:600}],
    apres:{html:`${NW('3 × 3 = 9 ≡ 3')} et ${NW('4 × 4 = 16 ≡ 4')} : <b>quatre solutions</b>. Pourtant, la preuve que tu connais dit deux.`}}},
{cle:'faux-pas',beat:0,scene:'copie',d:1,set:CO('preuve',4),sujet:'la ligne qui casse',
  text:[`Voici cette preuve, écrite pour ℝ. Relis-la modulo 6, avec ${NW(`${X} = 3`)}.`,{t:'Quel passage n’est plus permis ?',fort:true}],
  pari:{...VF([
    ['de la ligne (1) à la ligne (2)',false,'9 − 3 = 6 ≡ 0 : la ligne (2) est encore vraie.',`Remplace ${X} par 3 dans chaque ligne. Quelle est la première qui devient fausse ?`],
    ['de la ligne (2) à la ligne (3)',false,'3 × 2 = 6 ≡ 0 : la ligne (3) est encore vraie.',`Remplace ${X} par 3 dans chaque ligne. Quelle est la première qui devient fausse ?`],
    ['de la ligne (3) à la ligne (4)',true,'Oui : 3 × 2 ≡ 0, et pourtant ni 3 ni 2 ne vaut 0. La ligne (3) est vraie, la ligne (4) est fausse.']]),
    reveal:[{p:{n:5},d:900}],
    apres:{html:'« Un produit nul a un facteur nul » : tu l’as toujours utilisé. <b>Modulo 6, c’est faux.</b>'}}},
{cle:'modules',beat:0,scene:'copie',set:CO('preuve',4),sujet:'un module où la preuve marche',
  text:['Il y a pourtant des modules où cette preuve reste bonne : chaque ligne, et chaque raison écrite dessous.',{t:'Lequel, à ton avis ?',fort:true}],
  pari:{...BET([
    ['9','Tu paries sur 9. Garde ton pari : la leçon répondra quand on saura ce qu’est un corps.'],
    ['15','Tu paries sur 15. Garde ton pari : la leçon répondra quand on saura ce qu’est un corps.'],
    ['17','Tu paries sur 17. Garde ton pari : la leçon répondra quand on saura ce qu’est un corps.',1]]),tranche:'retour-carre',
    apres:{html:'Essayer tous les nombres prendrait du temps. On va chercher <b>ce qui rend la ligne (4) permise</b>.'}}},

/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-inverse',beat:1,scene:'copie',d:1,set:CO('savoir',0),ctl:'calc',etats:[{p:{n:0}}],sujet:'un inverse modulo 11',
  text:['D’abord un petit test. Réussi du premier coup, il te permet de passer le rappel qui suit.',`Modulo 11, l’inverse de 3 est le nombre ${Y}, entre 0 et 10, tel que ${NW(`3 × ${Y} ≡ 1`)}.`,{t:`Calcule ${Y}.`,fort:true}]},
{cle:'sav-rappel',beat:1,scene:'copie',set:CO('savoir',0),seq:[{p:{n:1},d:700,w:200},{p:{n:2},d:700,w:500},{p:{n:3},d:700,w:500}],
  text:['Trois rappels serviront dans la leçon.',{t:'Un [[groupe|groupe]] a une seule loi, et le droit de simplifier.',a:0},{t:'Un [[homomorphisme|homomorphisme]] respecte les lois.',a:1},{t:`ℤ/${n}ℤ : les nombres de 0 à ${NW(`${n} − 1`)}, avec les calculs modulo ${n}.`,a:2}]},

/* ===== 2. l'anneau ===== */
{cle:'anneau',beat:2,scene:'copie',d:1,set:CO('anneau',3),sujet:'reconnaître un anneau',
  text:[`${NW('7 × 12 = 7 × 10 + 7 × 2')} : × est [[distributive|distributive]] sur +, c’est le lien entre les deux lois.`,'Un ensemble avec ces trois lignes s’appelle un [[anneau|anneau]]. ℤ en est un.',{t:'Avec + et × habituelles, lequel en est un aussi ?',fort:true}],
  pari:{...VF([
    [`les ${NW(`${A} + ${B}√2`)}, avec ${A} et ${B} dans ℤ`,true,'Oui : la somme, l’opposé et le produit de deux de ces nombres ont encore cette forme. Le reste est vrai dans ℝ.'],
    [`les ${NW(`${B}√2`)}, avec ${B} dans ℤ`,false,`${NW('√2 × √2 = 2')}, et 2 n’est pas de la forme ${NW(`${B}√2`)} : × fait sortir.`,'Multiplie √2 par √2. Restes-tu dans l’ensemble ?'],
    [`les ${NW(`${A} + ${B}√2`)}, avec ${A} et ${B} dans ℕ`,false,'1 est dans l’ensemble, mais −1 n’y est pas : pas d’opposé, donc pas de groupe pour +.','Dans cet ensemble, 1 a-t-il un opposé ?']]),
    reveal:[{p:{n:4},d:1200}],
    apres:{html:'Si × a un neutre, l’anneau est <b>unitaire</b>. Si × est commutative, il est <b>commutatif</b>. ℤ est les deux.'}}},
{cle:'deux-ordres',beat:2,scene:'copie',d:1,cadreToile:CADRE('ordres'),set:CO('ordres',2),ctl:'calc',etats:[{p:{rv:1}}],sujet:'deux matrices dans les deux ordres',
  text:[`Les matrices carrées d’ordre 2, avec + et ×, forment un anneau unitaire : ${NW(`(${M2}, +, ×)`)}. Son zéro est O, son unité est I.`,{t:`${NW(`${GA} × ${GB}`)} est calculé. Calcule ${NW(`${GB} × ${GA}`)}.`,fort:true}]},
{cle:'diviseur-zero',beat:2,scene:'copie',d:1,set:CO('diviseur',3),sujet:'reconnaître un diviseur de zéro',
  text:['Tu viens de voir un produit nul, sans facteur nul. Dans ce cas, chacun des deux facteurs est un [[diviseur-de-zero|diviseur de zéro]].',{t:'Modulo 15, lequel en est un ?',fort:true}],
  pari:{...VF([
    ['4',false,`${NW('4 × 4 = 16 ≡ 1')}. Si ${NW(`4${B} ≡ 0`)}, on multiplie par 4 et on trouve ${NW(`${B} ≡ 0`)}.`,'Cherche un nombre non nul qui, multiplié par ta réponse, donne un multiple de 15.'],
    ['6',true,`Oui : ${NW('6 × 5 = 30 ≡ 0')}, et ni 6 ni 5 n’est nul modulo 15.`],
    ['8',false,`${NW('8 × 2 = 16 ≡ 1')}. Si ${NW(`8${B} ≡ 0`)}, on multiplie par 2 et on trouve ${NW(`${B} ≡ 0`)}.`,'Cherche un nombre non nul qui, multiplié par ta réponse, donne un multiple de 15.']]),
    reveal:[{p:{n:4},d:900}],
    apres:{html:'Un anneau commutatif et unitaire (où 1 ≠ 0), sans diviseur de zéro, est dit [[integre|intègre]] : ℤ et ℝ le sont. On y a le droit d’écrire « un produit nul a un facteur nul ».'}}},
{cle:'sans-inverse',beat:2,scene:'copie',d:1,set:CO('sansinv'),sujet:'un diviseur de zéro et son inverse',
  text:[`Reprends les deux matrices : ${NW(`${GA} × ${GB} = O`)}, avec ${NW(`${GA} ≠ O`)} et ${NW(`${GB} ≠ O`)}.`,{t:'Laquelle a un inverse ?',fort:true}],
  pari:{...VF([
    [`${GA}, mais pas ${GB}`,false,`Si ${GA} avait un inverse, on multiplierait à gauche par lui : il resterait ${NW(`${GB} = O`)}. C’est faux.`,`Suppose que ${GA} a un inverse. Multiplie ${NW(`${GA} × ${GB} = O`)} par lui, à gauche.`],
    [`${GB}, mais pas ${GA}`,false,`Si ${GB} avait un inverse, on multiplierait à droite par lui : il resterait ${NW(`${GA} = O`)}. C’est faux.`,`Suppose que ${GB} a un inverse. Multiplie ${NW(`${GA} × ${GB} = O`)} par lui, à droite.`],
    [`ni ${GA}, ni ${GB}`,true,`Oui : un inverse de l’une forcerait l’autre à être nulle.`]]),
    reveal:[{p:{n:4},d:2100}],
    apres:{html:'<b>Un diviseur de zéro n’a jamais d’inverse.</b> C’est le fil de toute la suite.'}}},

/* ===== 3. le corps ===== */
{cle:'corps',beat:3,scene:'copie',d:1,set:CO('corps',3),sujet:'ce qui empêche ℤ d’être un corps',
  text:['Dans ℝ, tu peux diviser par tout nombre sauf 0. Un anneau unitaire où c’est possible s’appelle un [[corps|corps]].',{t:'ℤ est un anneau, mais pas un corps. Pourquoi ?',fort:true}],
  pari:{...VF([
    ['2 n’a pas d’inverse dans ℤ',true,`Oui : ${NW(`2 × ${Y} = 1`)} donne ${NW(`${Y} = 1/2`)}, qui n’est pas un entier.`],
    ['0 n’a pas d’inverse dans ℤ',false,'0 n’en a jamais, même dans ℝ. La définition le met à part.','La deuxième ligne parle-t-elle de tous les éléments ?'],
    ['2 est un diviseur de zéro dans ℤ',false,`${NW(`2 × ${B} = 0`)} donne ${NW(`${B} = 0`)} : ℤ n’a aucun diviseur de zéro.`,'Quel entier faudrait-il pour diviser par 2 dans ℤ ?']]),
    reveal:[{p:{n:4},d:1100}],
    apres:{html:'Si × est commutative, on dit « corps commutatif ». <b>Un seul élément non nul sans inverse, et ce n’est plus un corps.</b>'}}},
{cle:'corps-modulo',beat:3,scene:'table',d:1,set:TA({n:6,full:1,ti:'Où peut-on toujours diviser ?',su:'la table de × modulo 6'}),sujet:'reconnaître un corps ℤ/nℤ',
  text:[`${NW('ℤ/7ℤ')}, ${NW('ℤ/9ℤ')} et ${NW('ℤ/15ℤ')} sont trois anneaux commutatifs et unitaires.`,{t:'Lequel est un corps ?',fort:true}],
  pari:{...VF([
    ['ℤ/7ℤ',true,'Oui : 7 est premier. Bézout donne un inverse à chaque nombre de 1 à 6.'],
    ['ℤ/9ℤ',false,`${NW('3 × 3 = 9 ≡ 0')} : 3 est un diviseur de zéro, donc il n’a pas d’inverse.`,'Cherche un produit nul sans facteur nul dans ta réponse.'],
    ['ℤ/15ℤ',false,`${NW('3 × 5 = 15 ≡ 0')} : 3 est un diviseur de zéro, donc il n’a pas d’inverse.`,'Cherche un produit nul sans facteur nul dans ta réponse.']]),
    reveal:[{p:{n:7,full:0,su:'la table de × modulo 7'},d:1},{p:{full:1},d:1500},{p:{hi:'1',lg:'un 1 dans chaque ligne, sauf celle du 0',lo:1},d:1},{p:{pz:1},d:2200},{p:{n:9,full:0,hi:'0',lg:'',su:'la table de × modulo 9'},d:1},{p:{full:1},d:1500},{p:{lg:'des 0 : 3 et 6 n’ont pas d’inverse'},d:1}],
    apres:{html:`Pour ${NW(`${n} ≥ 2`)} : <b>ℤ/${n}ℤ est un corps si et seulement si ${n} est premier.</b> Si ${n} n’est pas premier, ${NW(`${n} = ${A} × ${B}`)}, avec ${A} et ${B} plus petits que ${n} : ce sont des diviseurs de zéro.`}}},
{cle:'integre',beat:3,scene:'copie',d:1,set:CO('integre'),sujet:'un corps n’a pas de diviseur de zéro',
  text:[`Dans un corps, prends ${NW(`${A} × ${B} = 0`)}, avec ${NW(`${A} ≠ 0`)}. On veut prouver que ${NW(`${B} = 0`)}.`,{t:'Quelle ligne écris-tu ?',fort:true}],
  pari:{...VF([
    [NW(`${sup(A,'−1')} × (${A} × ${B}) = ${sup(A,'−1')} × 0`),true,`Oui : ${A} n’est pas nul, donc il a un inverse. Il reste ${NW(`${B} = 0`)}.`],
    [NW(`(${A} × ${B}) × ${sup(B,'−1')} = 0 × ${sup(B,'−1')}`),false,`Tu utilises un inverse de ${B}. Mais ${B} est peut-être nul : c’est justement la question.`,`De quel élément sais-tu qu’il n’est pas nul ?`],
    [NW(`(${A} × ${B}) × ${sup(A,'−1')} = ${B}`),false,`Cette égalité suppose que × est commutative, et elle ne se sert pas de ${NW(`${A} × ${B} = 0`)}.`,`Multiplie les deux membres de ${NW(`${A} × ${B} = 0`)} par la même chose, du même côté.`]]),
    reveal:FINI('integre'),
    apres:{html:'Dans un corps, un produit nul a donc toujours un facteur nul.'}}},
{cle:'retour-carre',beat:3,scene:'copie',d:1,set:CO('retour',2),sujet:'la preuve du début, modulo 17',
  text:['Retour à l’énigme, modulo 17 cette fois. Le passage de la ligne (3) à la ligne (4) est permis.',{t:'Quelle propriété de 17 le garantit ?',fort:true}],
  pari:{...VF([
    ['17 est un nombre impair',false,`15 est impair aussi, et ${NW('3 × 5 ≡ 0')} modulo 15.`,'Il faut qu’aucun produit nul ne soit sans facteur nul. Teste ta raison avec 15.'],
    ['17 est un nombre premier',true,'Oui : ℤ/17ℤ est un corps, donc un produit nul y a un facteur nul.'],
    ['17 n’est pas un carré',false,`6 n’est pas un carré non plus, et ${NW('2 × 3 ≡ 0')} modulo 6.`,'Il faut qu’aucun produit nul ne soit sans facteur nul. Teste ta raison avec 6.']]),
    reveal:[{p:{n:3},d:1100}],
    apres:{html:`Modulo 9, seuls 0 et 1 sont égaux à leur carré, comme dans ℝ. Mais la raison de la ligne (4), « un produit nul a un facteur nul », n’y est plus vraie : ${NW('3 × 3 ≡ 0')}. <b>Un bon résultat ne rend pas la preuve juste.</b>`}}},
{cle:'prouver-corps',beat:3,scene:'copie',d:1,set:CO('prouver'),sujet:'prouver un corps commutatif',
  text:['Au bac, on te demande souvent l’autre sens : prouver qu’un ensemble <b>est</b> un corps commutatif. Deux lignes sont écrites.',{t:'Laquelle faut-il encore ?',fort:true}],
  pari:{...VF([
    [NW(`(${K}, ×) : groupe commutatif`),false,`0 n’a pas d’inverse : ${NW(`(${K}, ×)`)} n’est jamais un groupe.`,'Quel élément n’a jamais d’inverse pour × ?'],
    [NW(`(${K} − {0}, ×) : groupe commutatif`),true,'Oui : ce groupe donne l’associativité, l’unité et les inverses, d’un seul coup.'],
    [NW(`(${K} − {0}, +) : groupe commutatif`),false,`Sans 0, il n’y a plus de neutre pour + : ce n’est pas un groupe.`,'Deux lois, donc deux groupes. Lequel manque : celui de + ou celui de × ?']]),
    reveal:FINI('prouver'),
    apres:{html:`<b>Deux groupes et la distributivité.</b> Dans ${NW(`${K} − {0}`)}, « 0 » désigne le neutre de la première loi.`}}},

/* ===== 4. l'espace vectoriel ===== */
{cle:'combiner',beat:4,scene:'plan',d:1,set:PL({vue:'loin',vec:'comb',ti:'Deux vecteurs du plan',su:'*u* = (1, 2) et *v* = (3, 5)'}),ctl:'calc',etats:[{p:{pv:2,lg:'2·*u* + *v* = (5, 9)',lo:1}}],sujet:'une combinaison de vecteurs',
  text:['Tu sais ajouter deux couples, et multiplier un couple par un réel : chaque coordonnée est multipliée.',{t:`Avec ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (3, 5)`)}, calcule ${NW(`2·${U} + ${V}`)}.`,fort:true}]},
{cle:'externe',beat:4,scene:'copie',d:1,set:CO('regles'),sujet:'les règles d’un espace vectoriel',
  text:['Dans un anneau, on multiplie deux éléments de l’ensemble. Ici, un réel multiplie un vecteur : la loi · est <b>externe</b>.',{t:`Quelle règle permet d’écrire ${NW(`2·${U} + 3·${U} = 5·${U}`)} ?`,fort:true}],
  pari:{...VF([
    [NW(`(α + β)·${U} = α·${U} + β·${U}`),true,'Oui : les deux réels s’ajoutent, et le vecteur reste le même.'],
    [NW(`α·(${U} + ${V}) = α·${U} + α·${V}`),false,'Cette règle a deux vecteurs et un seul réel. Ici, il y a deux réels, 2 et 3.','Compte les réels et les vecteurs différents dans l’égalité.'],
    [NW(`α·(β·${U}) = (αβ)·${U}`),false,`Cette règle multiplie les réels : ${NW(`2·(3·${U}) = 6·${U}`)}. Ici, on les ajoute.`,'5 vient-il de 2 + 3 ou de 2 × 3 ?']]),
    reveal:FINI('regles'),
    apres:{html:`Un groupe commutatif et ces quatre règles : c’est un [[espace-vectoriel|espace vectoriel]] réel. ${R2}, ${sup('ℝ',3)} et ${M2} en sont.`}}},
{cle:'sous-espace',beat:4,scene:'plan',d:1,set:PL({ti:'Trois parties du plan',su:'laquelle garde ses combinaisons ?'}),sujet:'reconnaître un sous-espace',
  text:[`Un [[sous-espace|sous-espace vectoriel]] contient le vecteur nul, et toutes les combinaisons ${NW(`α${U} + β${V}`)} de ses vecteurs.`,{t:`Dans ${R2}, laquelle de ces équations en donne un ?`,fort:true}],
  pari:{...VF([
    [NW(`${X} + 2${Y} = 0`),true,'Oui : une droite qui passe par l’origine. Combiner deux de ses vecteurs n’en fait pas sortir.'],
    [NW(`${X} + 2${Y} = 1`),false,'(0, 0) n’y est pas : 0 + 0 ne vaut pas 1.','Commence par le vecteur nul : y est-il ? Puis teste le double d’un vecteur.'],
    [NW(`${X} + 2${sup(Y,2)} = 0`),false,'(−2, −1) y est, mais son double (−4, −2) n’y est pas : −4 + 8 = 4. Contenir (0, 0) ne suffit pas.','Essaie avec (−2, −1), puis avec son double.']]),
    reveal:[{p:{cb:1,lg:'*x* + 2*y* = 0 : un sous-espace',lo:1},d:900},{p:{pz:1},d:1200},{p:{cb:2,lg:'*x* + 2*y* = 1 : pas d’origine'},d:900},{p:{pz:2},d:1200},{p:{cb:3,pts:'double',pv:3,lg:'*x* + 2*y*^{2} = 0 : le double de (−2, −1) en sort'},d:900}],
    apres:{html:'Un sous-espace vectoriel est lui-même un espace vectoriel, avec les mêmes lois.'}}},
{cle:'groupe-pas-espace',beat:4,scene:'plan',d:1,set:PL({ent:1,pts:'demi',ti:`Les points de ℤ^{2}`,su:'deux coordonnées entières'}),sujet:'sous-groupe n’est pas sous-espace',
  text:[`${sup('ℤ',2)}, l’ensemble des couples d’entiers, est un sous-groupe de ${NW(`(${R2}, +)`)}. Pourtant, ce n’est pas un sous-espace vectoriel.`,{t:'Quelle opération en fait sortir ?',fort:true}],
  pari:{...VF([
    ['ajouter (1, 2) et (3, 5)',false,'La somme de deux entiers est un entier : on reste dans l’ensemble.','Quelle loi un sous-groupe ne connaît-il pas ?'],
    ['multiplier (2, 3) par −1',false,'L’opposé d’un entier est un entier : on reste dans l’ensemble.','Quelle loi un sous-groupe ne connaît-il pas ?'],
    ['multiplier (1, 1) par 1/2',true,`Oui : ${NW('1/2 · (1, 1) = (1/2, 1/2)')}. Un sous-espace accepte tous les réels.`]]),
    reveal:[{p:{pv:1,lg:'la moitié de (1, 1) tombe entre les points',lo:1},d:1100}],
    apres:{html:'Tout sous-espace est un sous-groupe pour +. <b>La réciproque est fausse.</b>'}}},
{cle:'critere-espace',beat:4,scene:'copie',d:1,set:CO('critere'),sujet:'rédiger avec le critère du sous-espace',
  text:[`Montrons que ${F} est un sous-espace de ${sup('ℝ',3)}. Il faut ${NW(`α${U} + β${V} ∈ ${F}`)}, pour tous α et β réels.`,{t:'Quelle est la ligne décisive ?',fort:true}],
  pari:{...VF([
    [NW(`α(${X} + 2${Y} − ${Z}) + β(${X}′ + 2${Y}′ − ${Z}′) = 0`),true,`Oui : en regroupant autrement, c’est la condition de ${F} pour les coordonnées de ${NW(`α${U} + β${V}`)}.`],
    [NW(`(${X} + ${X}′) + 2(${Y} + ${Y}′) − (${Z} + ${Z}′) = 0`),false,`C’est la condition pour ${NW(`${U} + ${V}`)} seulement. Il manque la multiplication par un réel.`,`Écris les coordonnées de ${NW(`α${U} + β${V}`)}. Où sont α et β ?`],
    [NW(`α(${X} + 2${Y} − ${Z}) = β(${X}′ + 2${Y}′ − ${Z}′)`),false,`C’est vrai, car les deux sont nuls. Mais cela ne parle pas de la somme ${NW(`α${U} + β${V}`)}.`,`On veut la condition pour une somme. Vois-tu un signe + entre ${U} et ${V} ?`]]),
    reveal:FINI('critere'),
    apres:{html:`Quatre lignes, comme pour un sous-groupe : non vide, deux vecteurs quelconques, <b>${NW(`α${U} + β${V}`)} avec sa condition</b>, la conclusion.`}}},
{cle:'atteindre',beat:4,scene:'plan',d:1,set:PL({vue:'ligne',vec:'align',pts:'cibles',vx:2,vy:4,ti:'Que peut-on fabriquer ?',su:'*u* = (1, 2) et *v* = (2, 4)'}),sujet:'les vecteurs qu’une famille fabrique',
  text:[`On change ${V} : maintenant ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (2, 4)`)}. On fabrique d’autres vecteurs avec ${NW(`α${U} + β${V}`)}.`,{t:'Lequel de ces trois vecteurs peut-on obtenir ?',fort:true}],
  pari:{...VF([
    ['(2, 1)',false,`La seconde coordonnée de ${NW(`α${U} + β${V}`)} est toujours le double de la première. Ici, 1 n’est pas le double de 2.`,`Dans ${U} et dans ${V}, quel lien vois-tu entre les deux coordonnées ?`],
    ['(3, 5)',false,`La seconde coordonnée de ${NW(`α${U} + β${V}`)} est toujours le double de la première. Ici, 5 n’est pas le double de 3.`,`Dans ${U} et dans ${V}, quel lien vois-tu entre les deux coordonnées ?`],
    ['(3, 6)',true,`Oui : c’est ${NW(`${U} + ${V}`)}. Tout ce qu’on fabrique reste sur la même droite.`]]),
    reveal:[{p:{pv:1,gr:1,lg:'tout reste sur une droite',lo:1},d:900},{p:{pz:1},d:1500},{p:{vx:-2,vy:1,su:'*v* va de (2, 4) à (−2, 1)',lg:'on écarte *v* de la droite'},d:1800},{p:{su:'*u* = (1, 2) et *v* = (−2, 1)',lg:'le plan entier se couvre'},d:300}],
    apres:{html:`Avec ${NW(`${V} = (−2, 1)`)}, on atteint tout le plan. Une famille qui fabrique tous les vecteurs de ${E} est [[generatrice|génératrice]] de ${E}.`}}},
{cle:'generatrice',beat:4,scene:'copie',d:1,set:CO('generatrice'),sujet:'prouver qu’une famille est génératrice',
  text:[`Un dessin ne prouve rien. Reprenons ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (3, 5)`)}. Prouvons qu’ils fabriquent tous les vecteurs de ${R2}.`,{t:'Par quoi commences-tu ?',fort:true}],
  pari:{...VF([
    [`un vecteur (${X}, ${Y}) quelconque : on cherche α et β`,true,`Oui : on doit atteindre n’importe quel vecteur, donc on part de lui.`],
    [`deux réels α et β quelconques : on cherche (${X}, ${Y})`,false,`On obtient bien un vecteur, mais lequel ? Rien ne dit qu’on les atteint tous.`,'Qui est donné, et qui faut-il trouver : le vecteur, ou les deux réels ?'],
    ['le vecteur nul (0, 0) : on cherche α et β',false,'Avec α = β = 0, on l’atteint toujours. Cela ne dit rien des autres vecteurs.','« Tous les vecteurs » : combien faut-il en atteindre ?']]),
    reveal:FINI('generatrice'),
    apres:{html:`On a trouvé α et β pour n’importe quel vecteur ${NW(`(${X}, ${Y})`)}. La famille est génératrice.`}}},
{cle:'en-trop',beat:4,scene:'plan',d:1,set:PL({vue:'croix',vec:'trois',ti:'Trois vecteurs dans le plan',su:'*e*_{1} = (1, 0), *e*_{2} = (0, 1) et *w* = (2, 3)'}),sujet:'un vecteur en trop',
  text:[`Ces trois vecteurs fabriquent tout le plan. Mais l’un d’eux est de trop : les deux autres suffisent.`,{t:'Quelle égalité le prouve ?',fort:true}],
  pari:{...VF([
    [NW(`2${sub(L('e'),1)} + 3${sub(L('e'),2)} − ${W} = (0, 0)`),true,`Oui : elle donne ${NW(`${W} = 2${sub(L('e'),1)} + 3${sub(L('e'),2)}`)}. On sait fabriquer ${W} avec les deux autres.`],
    [NW(`0${sub(L('e'),1)} + 0${sub(L('e'),2)} + 0${W} = (0, 0)`),false,'Cette égalité est vraie avec n’importe quels vecteurs. Elle ne dit rien de ceux-ci.',`Cherche une égalité qui permet d’écrire ${W} avec les deux autres.`],
    [NW(`${sub(L('e'),1)} + ${sub(L('e'),2)} + ${W} = (3, 4)`),false,'C’est juste, mais c’est un calcul de somme. Il ne remplace aucun des trois vecteurs.',`Cherche une égalité qui permet d’écrire ${W} avec les deux autres.`]]),
    reveal:[{p:{pv:2,lg:'*w* = 2*e*_{1} + 3*e*_{2}',lo:1},d:1800}],
    apres:{html:'Une famille est [[libre|libre]] quand rien n’est de trop : <b>la seule façon de fabriquer le vecteur nul est de prendre tous les coefficients nuls</b>.'}}},
{cle:'libre',beat:4,scene:'copie',d:1,set:CO('libre'),sujet:'prouver qu’une famille est libre',
  text:[`Prouvons que ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (3, 5)`)} forment une famille libre.`,{t:'Quelle est la première ligne ?',fort:true}],
  pari:{...VF([
    [`on suppose ${NW(`α${U} + β${V} = (0, 0)`)}`,true,'Oui : on part de la combinaison nulle, et on montre que α et β sont forcément nuls.'],
    [`on suppose ${NW('α = 0')} et ${NW('β = 0')}`,false,`On trouve (0, 0), comme avec toutes les familles. La preuve est à l’envers.`,'Dans la définition, qu’est-ce qu’on sait au départ, et qu’est-ce qu’on veut ?'],
    [`on suppose ${NW(`${U} ≠ ${V}`)}, tous deux non nuls`,false,`(1, 2) et (2, 4) sont différents et non nuls. Pourtant ${NW('2·(1, 2) − (2, 4) = (0, 0)')}.`,'Dans la définition, de quoi parle-t-on : des vecteurs un par un, ou d’une combinaison ?']]),
    reveal:FINI('libre'),
    apres:{html:'Libre et génératrice : c’est une [[base|base]]. <b>Chaque vecteur s’écrit d’une seule façon.</b>'}}},
{cle:'base',beat:4,scene:'plan',d:1,set:PL({vue:'base',vec:'base',pts:'w',ti:'Les composantes de *w*',su:'*u* = (1, 2), *v* = (3, 5) et *w* = (5, 8)'}),ctl:'calc',etats:[{p:{pv:3,lg:'*w* = −*u* + 2*v*',lo:1}}],sujet:'les composantes dans une base',
  text:[`Génératrice : une écriture existe. Libre : il n’y en a qu’une. Dans la base ${NW(`(${U}, ${V})`)}, ses deux nombres sont les composantes du vecteur.`,{t:`Trouve α et β tels que ${NW(`(5, 8) = α${U} + β${V}`)}.`,fort:true}]},
{cle:'rappel',beat:4,scene:'copie',d:1,set:CO('rappel'),sujet:'un inverse modulo 14',
  text:['Pause. Sans revenir en arrière.',{t:'Modulo 14, lequel de ces nombres a un inverse pour × ?',fort:true}],
  verifie:{...VF([
    ['7',false,`${NW('7 × 2 = 14 ≡ 0')} : c’est un diviseur de zéro, il n’a pas d’inverse.`,'Cherche si ta réponse, multipliée par un nombre de 1 à 13, donne un multiple de 14.'],
    ['8',false,`${NW('8 × 7 = 56 = 4 × 14')} : c’est un diviseur de zéro, il n’a pas d’inverse.`,'Cherche si ta réponse, multipliée par un nombre de 1 à 13, donne un multiple de 14.'],
    ['9',true,`Oui : ${NW('9 × 11 = 99 = 98 + 1')}. 9 et 14 n’ont aucun diviseur commun, sauf 1.`]]),
    reveal:[{p:{n:3},d:1400}],
    apres:{html:'Un inverse, ou un diviseur de zéro : dans ℤ/14ℤ, chaque nombre non nul est l’un ou l’autre.'}}},

/* ===== 5. un plan de matrices ===== */
{cle:'base-ik',beat:5,scene:'plan',d:1,set:PL({vue:'croix',noms:'IK',vec:'ik23',pts:'ik23',ti:'Un plan fait de matrices',su:'*a* sur l’axe de I, *b* sur l’axe de *K*'}),sujet:'une base de matrices',
  text:[`${E} est l’ensemble des matrices ${NW(`${A}I + ${B}${K}`)}, avec ${A} et ${B} réels, et ${mat('K',0,1,1,0)}. C’est un sous-espace de ${M2}, et ${NW(`(I, ${K})`)} l’engendre.`,{t:`Que reste-t-il à montrer pour que ${NW(`(I, ${K})`)} soit une base ?`,fort:true}],
  pari:{...VF([
    [`si ${NW(`${A}I + ${B}${K} = O`)}, alors ${NW(`${A} = ${B} = 0`)}`,true,`Oui : la famille est libre, car ${Mn(`${pm('a','b','b','a')}=O`,'(a b ; b a) = O')} donne ${NW(`${A} = 0`)} et ${NW(`${B} = 0`)}.`],
    [`si ${NW(`${A} = ${B} = 0`)}, alors ${NW(`${A}I + ${B}${K} = O`)}`,false,'C’est vrai pour toutes les familles : la preuve est à l’envers.','Il manque « libre ». De quoi part-on pour le prouver ?'],
    [`pour tous ${A} et ${B}, ${NW(`${A}I + ${B}${K} ∈ ${E}`)}`,false,`C’est la définition de ${E}. On le sait déjà.`,'Une base est génératrice et… ?']]),
    reveal:[{p:{pv:2,lg:'chaque matrice de *E* est un point (*a*, *b*)',lo:1},d:1800}],
    apres:{html:`On peut maintenant dessiner des matrices. En 2022, l’ensemble du sujet du bac a cette forme.`}}},
{cle:'carre-k',beat:5,scene:'copie',d:1,cadreToile:CADRE('carrek'),set:CO('carrek'),ctl:'calc',etats:[{p:{rv:1}}],sujet:'le carré d’une matrice',
  text:[`Pour multiplier deux matrices de ${E}, on développe ${NW(`(${A}I + ${B}${K})(${C}I + ${D}${K})`)}. Un seul terme est nouveau : ${K2}.`,{t:`Calcule ${NW(`${K} × ${K}`)}.`,fort:true}]},
{cle:'produit',beat:5,scene:'copie',d:1,set:CO('produit'),sujet:'le produit de deux matrices du plan',
  text:[`Tu as trouvé ${NW(`${K2} = I`)}. Le produit est développé grâce à la distributivité.`,{t:'Quelle est la dernière ligne ?',fort:true}],
  pari:{...VF([
    [NW(`(${A}${C} + ${B}${D})I + (${A}${D} + ${B}${C})${K}`),true,`Oui : ${NW(`${B}${D}${K2} = ${B}${D}I`)} rejoint le terme en I.`],
    [NW(`${A}${C}I + (${A}${D} + ${B}${C} + ${B}${D})${K}`),false,`Tu as remplacé ${K2} par ${K}. Ici, ${K2} vaut I.`,`Dans quel terme va ${NW(`${B}${D}${K2}`)} : celui de I, ou celui de ${K} ?`],
    [NW(`${A}${C}I + ${B}${D}${K}`),false,`Les deux termes croisés ont disparu : ${NW(`${A}${D}${K}`)} et ${NW(`${B}${C}${K}`)}.`,'Compte les termes de la deuxième ligne : quatre. Les as-tu tous ?']]),
    reveal:FINI('produit'),
    apres:{html:`Le produit est encore dans ${E}. <b>Toute la multiplication tient dans une question : que vaut ${K2} ?</b>`}}},
{cle:'heritage',beat:5,scene:'copie',d:1,set:CO('heritage'),sujet:'un anneau dans un anneau',
  text:[`Montrons que ${NW(`(${E}, +, ×)`)} est un anneau unitaire. ${E} est une partie de l’anneau ${M2} : beaucoup de choses s’héritent.`,{t:'Trois lignes sont écrites. Que manque-t-il ?',fort:true}],
  pari:{...VF([
    ['la distributivité de × sur +',true,`Oui : elle est vraie pour toutes les matrices de ${M2}, donc pour celles de ${E}.`],
    [`l’inverse des matrices non nulles`,false,'Un corps le demande. Un anneau, non.','Relis les trois lignes de la définition d’un anneau. Laquelle relie + et × ?'],
    [`l’opposé de chaque matrice de ${E}`,false,`Il est déjà là : ${NW(`(${E}, +)`)} est un groupe.`,'Relis les trois lignes de la définition d’un anneau. Laquelle relie + et × ?']]),
    reveal:FINI('heritage'),
    apres:{html:`L’associativité et la distributivité s’héritent. <b>Une loi interne et l’unité se vérifient.</b>`}}},
{cle:'corps-ou-non',beat:5,scene:'plan',d:1,set:PL({vue:'pres',noms:'IK',vec:'ik',pts:'zeros',ti:'Le plan des matrices *a*I + *bK*',su:'avec *K*^{2} = I'}),sujet:'une matrice sans inverse',
  text:[`${E} est un anneau commutatif unitaire, avec ${NW(`${K2} = I`)}. Ce n’est pas un corps.`,{t:'Quelle matrice le prouve ?',fort:true}],
  pari:{...VF([
    [K,false,`${NW(`${K} × ${K} = I`)} : ${K} est son propre inverse.`,`On cherche un diviseur de zéro. Sers-toi de ${NW(`${K2} − I = O`)}, et factorise.`],
    ['2I',false,`${NW('2I × (1/2)I = I')}, et ${NW('(1/2)I')} est dans ${E} : 2I a un inverse.`,`On cherche un diviseur de zéro. Sers-toi de ${NW(`${K2} − I = O`)}, et factorise.`],
    [NW(`I + ${K}`),true,`Oui : ${NW(`(I + ${K})(I − ${K}) = I − ${K2} = O`)}, et aucune des deux n’est nulle. C’est un diviseur de zéro.`]]),
    reveal:[{p:{pv:1},d:700},{p:{dr:1,lg:'deux droites de diviseurs de zéro',lo:1},d:1100}],
    apres:{html:`Les diviseurs de zéro sont sur les droites ${NW(`${A} = ${B}`)} et ${NW(`${A} = −${B}`)}. <b>Un seul suffit pour dire : ce n’est pas un corps.</b>`}}},
{cle:'bon-signe',beat:5,scene:'plan',d:1,set:PL({vue:'pres',noms:'IK',vec:'ik',ti:'Une autre matrice *K*',su:'où sont les diviseurs de zéro ?'}),sujet:'le carré qui donne un corps',
  text:[`Change de matrice ${K}. On a toujours ${NW(`(${A}I + ${B}${K})(${A}I − ${B}${K}) = ${sup(A,2)}I − ${sup(B,2)}${K2}`)}.`,{t:`Pour quelle valeur de ${K2} ce produit n’est-il nul que si ${NW(`${A} = ${B} = 0`)}, avec ${A} et ${B} réels ?`,fort:true}],
  pari:{...VF([
    [NW(`${K2} = 2I`),false,`Avec ${NW(`${A} = √2`)} et ${NW(`${B} = 1`)}, on trouve ${NW('2I − 2I = O')}.`,`Remplace ${K2}, puis cherche deux réels non nuls qui annulent le produit.`],
    [NW(`${K2} = O`),false,`Avec ${NW(`${A} = 0`)} et ${NW(`${B} = 1`)}, on trouve O.`,`Remplace ${K2}. Que devient le produit quand ${NW(`${A} = 0`)} ?`],
    [NW(`${K2} = −I`),true,`Oui : on trouve ${NW(`(${sup(A,2)} + ${sup(B,2)})I`)}, nul seulement si ${NW(`${A} = ${B} = 0`)}.`]]),
    reveal:[{p:{dr:1,lg:'*K*^{2} = I',lo:1},d:700},{p:{pz:1},d:900},{p:{t:2,lg:''},d:1200},{p:{lg:'*K*^{2} = 2I : encore deux droites'},d:1},{p:{pz:2},d:1600},{p:{dr:0,lg:''},d:900},{p:{lg:'*K*^{2} = −I : il n’y en a plus'},d:1}],
    apres:{html:`L’inverse de ${NW(`${A}I + ${B}${K}`)} est ${Mn(String.raw`\dfrac{1}{a^2+b^2}(aI-bK)`,'(aI − bK)/(a² + b²)')} : ${E} est un <b>corps</b>. ${K2} = −I : tu reconnais ${sup(L('i'),2)} = −1. ${mat('K',0,-1,1,0)} convient.`}}},

/* ===== 6. deux lois à la fois ===== */
{cle:'deux-lois',beat:6,scene:'copie',d:1,set:CO('lois',2),ctl:'calc',etats:[{p:{n:4}}],sujet:'calculer avec deux lois nouvelles',
  text:[`Voici deux lois sur ℝ : ${NW(`${X} ⊕ ${Y} = ${X} + ${Y} − 1`)} et ${NW(`${X} ⊗ ${Y} = ${X} + ${Y} − ${X}${Y}`)}.`,{t:`Calcule ${NW('3 ⊕ 2')}, puis ${NW('3 ⊗ 2')}.`,fort:true}]},
{cle:'phi-deux',beat:6,scene:'copie',d:1,set:CO('phi'),sujet:'une application et deux lois',
  text:[`Prends ${NW(`φ(${X}) = 1 − ${X}`)}. La première ligne montre que φ change + en ⊕. Passe à × et ⊗.`,{t:`Comment commence le calcul de ${NW(`φ(${X}) ⊗ φ(${Y})`)} ?`,fort:true}],
  pari:{...VF([
    [NW(`(1 − ${X}) + (1 − ${Y}) − (1 − ${X})(1 − ${Y})`),true,`Oui : la formule de ⊗, avec ${NW(`1 − ${X}`)} et ${NW(`1 − ${Y}`)}. Il reste ${NW(`1 − ${X}${Y}`)}.`],
    [NW(`(1 − ${X}) × (1 − ${Y})`),false,'Tu as gardé × : c’est la loi de départ. À l’arrivée, la loi est ⊗, avec sa propre formule.',`Dans la formule de ⊗, remplace chaque lettre par son image.`],
    [NW(`(1 − ${X}) + (1 − ${Y}) − ${X}${Y}`),false,`Le dernier terme est le produit des deux nombres composés : ${NW(`1 − ${X}`)} et ${NW(`1 − ${Y}`)}.`,`Dans la formule de ⊗, remplace chaque lettre par son image, partout.`]]),
    reveal:FINI('phi'),
    apres:{html:'φ respecte les deux lois. C’est le même travail que dans la leçon « Lois et groupes », fait deux fois.'}}},
{cle:'transport-corps',beat:6,scene:'copie',d:1,set:CO('transport'),sujet:'transporter un corps',
  text:['On veut conclure sur (ℝ, ⊕, ⊗), sans refaire une seule vérification. Deux faits sont écrits.',{t:'Lequel manque avant le « donc » ?',fort:true}],
  pari:{...VF([
    [`φ(ℝ) = ℝ, car ${NW(`φ(φ(${X})) = ${X}`)}`,true,'Oui : chaque réel est une image, donc la structure arrive sur ℝ tout entier.'],
    ['φ(0) = 0, car 0 est le zéro',false,`${NW('φ(0) = 1')}. Le zéro de départ ne reste pas le zéro à l’arrivée.`,'φ emporte une structure du départ vers l’arrivée. Sur quels éléments, au juste ?'],
    ['⊕ est commutative, par sa formule',false,'C’est vrai, mais cela arrive tout seul : φ emporte la commutativité de +.','φ emporte une structure du départ vers l’arrivée. Sur quels éléments, au juste ?']]),
    reveal:FINI('transport'),
    apres:{html:'La distributivité voyage avec le reste. <b>Un corps au départ, deux lois respectées, tout l’ensemble atteint : un corps à l’arrivée</b> (si l’ensemble a au moins deux éléments).'}}},
{cle:'zero-un',beat:6,scene:'axes',d:1,set:{k:'un',pt:'0,1',ht:0,lg:'',lo:0,ti:'Le zéro du nouveau corps',su:'(ℝ, ⊕, ⊗) est un corps commutatif'},ctl:'calc',etats:[{p:{ht:1,lg:'le zéro est 1, l’unité est 0',lo:1}}],sujet:'le zéro d’un corps transporté',
  text:['Dans un corps, un seul élément n’a pas d’inverse : son zéro, le neutre de la première loi.',{t:'Dans (ℝ, ⊕, ⊗), quel est cet élément ?',fort:true}]},

/* ===== 7. au bac : 2022, normale ===== */
{cle:'bac-sous-groupe',beat:7,scene:'copie',d:1,set:CO('b1'),sujet:'un sous-groupe de matrices',
  text:[`Sciences mathématiques, 2022, session normale, exercice 4 (3,5 points). Attention : ici, ${A} et ${B} sont des entiers.`],html:()=>e22('1a'),
  pari:{label:'Quelle ligne prouve le sous-groupe ?',...VF([
    [NW(`M(${A}, ${B}) − M(${C}, ${D}) = M(${A} − ${C}, ${B} − ${D})`),true,`Oui : le critère, avec l’opposé, qui est le symétrique pour +. Et les deux différences sont des entiers.`],
    [NW(`M(${A}, ${B}) + M(${C}, ${D}) = M(${A} + ${C}, ${B} + ${D})`),false,'C’est la stabilité seule. Il manque les opposés.','Le critère compose le premier élément avec le symétrique du second. Pour +, quel est ce symétrique ?'],
    [NW(`M(${A}, ${B}) × M(${C}, ${D}) = M(${A}${C}, ${B}${D})`),false,`La loi du groupe est +, pas ×. Et ce produit est faux.`,'Relis la question : quelle est la loi du groupe ?']]),
    reveal:FINI('b1'),
    apres:{html:`Avec des entiers, ${E} est un sous-groupe, mais pas un sous-espace : ${NW('(1/2)·I')} n’est pas dans ${E}.`}}},
{cle:'bac-produit',beat:7,scene:'copie',d:1,cadreToile:CADRE('b2'),set:CO('b2',1),ctl:'calc',etats:[{p:{n:2,rv:1}}],sujet:'le carré qui commande le produit',
  text:[`${NW(`M(${A}, ${B}) = ${A}I + ${B}${K}`)}, avec ${NW(`${K} = M(0, 1)`)}. La question que tu connais :`,{t:`que vaut ${NW(`${K} × ${K}`)} ?`,fort:true}],html:()=>e22('1b')},
{cle:'bac-anneau',beat:7,scene:'copie',d:1,set:CO('b3'),sujet:'la commutativité au bac',
  text:['Presque tout s’hérite ou vient des questions d’avant. Il reste le mot « commutatif ».'],html:()=>e22('1c'),
  pari:{label:`Pourquoi × est-elle commutative ?`,...VF([
    ['échanger les matrices ne change pas la formule',true,`Oui : ${NW(`${A}${C} + 3${B}${D}`)} et ${NW(`${A}${D} + ${B}${C}`)} restent les mêmes quand on échange les deux matrices.`],
    [`× est commutative dans tout l’anneau ${M2}`,false,'L’énoncé dit le contraire : « non commutatif ». Et tu l’as vérifié avec deux matrices.','Que rappelle l’énoncé sur l’anneau des matrices ?'],
    [`+ est commutative dans ${E}, donc × l’est aussi`,false,'Ce sont deux lois différentes : l’une ne dit rien de l’autre.','De quelle loi parle la question b) ?']]),
    reveal:FINI('b3'),
    apres:{html:'Cette question vaut 0,5 point : <b>chaque mot de l’énoncé demande sa ligne</b> (anneau, commutatif, unitaire).'}}},
{cle:'bac-phi',beat:7,scene:'copie',d:1,set:CO('b4'),sujet:'un homomorphisme vers les entiers',
  text:['On part de l’image du produit, et on veut trouver le produit des images.'],html:()=>e22('2'),
  pari:{label:`Que vaut ${NW(`${sup(`(${A}${C} + 3${B}${D})`,2)} − 3${sup(`(${A}${D} + ${B}${C})`,2)}`)} ?`,...VF([
    [NW(`(${sup(A,2)} − 3${sup(B,2)})(${sup(C,2)} − 3${sup(D,2)})`),true,`Oui : en développant, ${NW(`6${A}${B}${C}${D}`)} apparaît deux fois, avec des signes opposés. Le reste se factorise.`],
    [NW(`(${sup(A,2)} − 3${sup(B,2)}) + (${sup(C,2)} − 3${sup(D,2)})`),false,`On cherche un produit : φ va vers ${NW('(ℤ, ×)')}.`,`Essaie avec ${NW(`${A} = ${C} = 2`)} et ${NW(`${B} = ${D} = 0`)}.`],
    [NW(`(${sup(A,2)} + 3${sup(B,2)})(${sup(C,2)} + 3${sup(D,2)})`),false,`Avec ${NW(`${A} = ${D} = 1`)} et ${NW(`${B} = ${C} = 0`)}, on trouve −3 à gauche et 3 à droite.`,`Essaie avec ${NW(`${A} = ${D} = 1`)} et ${NW(`${B} = ${C} = 0`)}.`]]),
    reveal:FINI('b4'),
    apres:{html:`La valeur absolue d’un produit est le produit des valeurs absolues : φ est un homomorphisme de ${NW(`(${E}, ×)`)} vers ${NW('(ℤ, ×)')}.`}}},
{cle:'bac-un',beat:7,scene:'copie',d:1,set:CO('b5'),sujet:'ce que dit un inverse',
  text:[`Soit ${GX} une matrice inversible dans ${NW(`(${E}, ×)`)}, d’inverse ${GY}. On applique φ : ${NW(`φ(${GX}) × φ(${GY}) = 1`)}.`],html:()=>e22('3b'),
  pari:{label:'Pourquoi chacun des deux vaut-il 1 ?',...VF([
    ['ce sont deux réels non nuls',false,`${NW('2 × 1/2 = 1')} : deux réels non nuls ne suffisent pas.`,'Trouve deux réels différents de 1 dont le produit est 1. Pourquoi est-ce impossible ici ?'],
    ['ce sont deux réels positifs',false,`${NW('2 × 1/2 = 1')} : deux réels positifs ne suffisent pas.`,'Trouve deux réels différents de 1 dont le produit est 1. Pourquoi est-ce impossible ici ?'],
    ['ce sont deux entiers naturels',true,`Oui : ${A} et ${B} sont des entiers, donc ${NW(`|${sup(A,2)} − 3${sup(B,2)}|`)} est dans ℕ. Et dans ℕ, seul ${NW('1 × 1')} donne 1.`]]),
    reveal:FINI('b5'),
    apres:{html:'Une question sur des matrices devient une question sur des entiers : c’est à cela que sert φ.'}}},
{cle:'bac-inverse',beat:7,scene:'copie',d:1,cadreToile:CADRE('b6'),set:CO('b6',1),ctl:'calc',etats:[{p:{n:2,rv:1}}],sujet:'l’inverse d’une matrice de E',
  text:[`L’autre sens : on part de ${NW(`φ(M(${A}, ${B})) = 1`)}, et la question a) donne l’inverse. Essaie sur un exemple.`,{t:'Calcule les quatre cases de l’inverse de M(2, 1).',fort:true}],html:()=>e22('3c')},
{cle:'bac-nul',beat:7,scene:'plan',d:1,set:PL({vue:'entiers',noms:'IK',ent:1,pts:'pres',t:3,ti:'Des points à coordonnées entières',su:'*E*, avec *K*^{2} = 3I'}),sujet:'un carré triple d’un carré',
  text:[`${NW(`φ(M(${A}, ${B})) = 0`)} donne ${NW(`${sup(A,2)} = 3${sup(B,2)}`)}. Suppose ${NW(`${B} ≠ 0`)}.`],html:()=>e22('4a'),
  pari:{label:'Quelle égalité impossible obtiens-tu ?',...VF([
    [`√3 serait égal à |${A}|/|${B}|`,true,`Oui : un quotient de deux entiers est rationnel, et on admet que √3 est irrationnel. Donc ${NW(`${B} = 0`)}, puis ${NW(`${A} = 0`)}.`],
    [`3 serait égal à ${A}/${B}`,false,`Il faut garder les carrés : ${NW(`3 = ${sup(`(${A}/${B})`,2)}`)}.`,`Divise ${NW(`${sup(A,2)} = 3${sup(B,2)}`)} par ${sup(B,2)}, puis prends la racine carrée.`],
    [`√3 serait égal à |${B}|/|${A}|`,false,`Le quotient est à l’envers : ${NW(`${sup(A,2)} = 3${sup(B,2)}`)} donne ${NW(`${sup(`(${A}/${B})`,2)} = 3`)}.`,`Divise ${NW(`${sup(A,2)} = 3${sup(B,2)}`)} par ${sup(B,2)}, puis prends la racine carrée.`]]),
    reveal:[{p:{dr:1},d:900},{p:{pv:2,lg:'M(2, 1), tout près : 2^{2} = 4, et 3 × 1^{2} = 3',lo:1},d:900},{p:{pz:1},d:2000},{p:{pv:3,lg:'M(7, 4) aussi : 7^{2} = 49, et 3 × 4^{2} = 48'},d:900}],
    apres:{html:`Les deux droites ${NW(`${A} = ±√3${B}`)} portaient les diviseurs de zéro. Aucun point entier n’est dessus, sauf O. L’autre sens est immédiat : ${NW('φ(O) = 0')}.`}}},
{cle:'bac-integre',beat:7,scene:'copie',d:1,set:CO('b8'),sujet:'montrer qu’un anneau est intègre',
  text:[`« En déduire » : ce que tu viens de prouver doit servir. Prends ${NW(`${GX} × ${GY} = O`)}, avec ${GX} et ${GY} dans ${E}.`],html:()=>e22('4b'),
  pari:{label:'Quelle est la ligne suivante ?',...VF([
    [NW(`φ(${GX}) × φ(${GY}) = φ(O) = 0`),true,'Oui : dans ℤ, un produit nul a un facteur nul. On revient ensuite aux matrices avec a).'],
    [NW(`${sup(GX,'−1')} × ${GX} × ${GY} = O`),false,`Rien ne dit que ${GX} a un inverse. Une matrice non nulle de ${E} peut ne pas en avoir.`,`Cette ligne utilise un inverse : as-tu prouvé qu’il existe ?`],
    [NW(`φ(${GX}) + φ(${GY}) = φ(O) = 0`),false,`φ respecte ×, pas + : ${NW('φ(I) + φ(I) = 2')}, mais ${NW('φ(2I) = 4')}.`,'Relis la question 2 : quelle loi φ respecte-t-elle ?']]),
    reveal:FINI('b8'),
    apres:{html:'La même phrase que dans l’énigme, « un produit nul a un facteur nul ». Ici, <b>elle est prouvée</b>.'}}},
{cle:'bac-corps',beat:7,scene:'copie',d:1,set:CO('b9'),sujet:'intègre, et pourtant pas un corps',
  text:[`${E} n’a aucun diviseur de zéro. Pourtant, ce n’est pas un corps : une matrice non nulle n’y a pas d’inverse.`],html:()=>e22('4c'),
  pari:{label:'Laquelle ?',...VF([
    ['M(2, 1)',false,`${NW('φ(M(2, 1)) = |4 − 3| = 1')} : elle a un inverse, tu l’as calculé.`,'Calcule φ de ta réponse. Que doit valoir φ pour une matrice inversible ?'],
    ['M(2, 0)',true,`Oui : ${NW('φ(M(2, 0)) = 4')}, et une matrice inversible a pour image 1.`],
    ['M(7, 4)',false,`${NW('φ(M(7, 4)) = |49 − 48| = 1')} : elle a un inverse, M(7, −4).`,'Calcule φ de ta réponse. Que doit valoir φ pour une matrice inversible ?']]),
    reveal:FINI('b9'),
    apres:{html:`<b>Un corps commutatif est intègre, mais un anneau intègre n’est pas toujours un corps.</b> ℤ le disait déjà, avec le même nombre : 2.`}}},

/* ===== 8. à toi : 2025, normale ===== */
{cle:'seul-inverse',beat:8,scene:'copie',d:1,set:CO('c1'),sujet:'prouver qu’une matrice n’est pas inversible',
  text:[`À toi : Sciences mathématiques, 2025, session normale, exercice 4 (3,5 points). Le calcul de a) est fait : on trouve O. On note ${GN} la seconde matrice.`],html:()=>e25('2'),
  verifie:{label:'Pour b), quelle est ta première ligne ?',...VF([
    ['on suppose que M(1/2) a un inverse',true,`Oui : on multiplie par cet inverse, et il reste ${NW(`${GN} = O`)}. C’est faux.`],
    [`on suppose que ${GN} a un inverse`,false,`La conclusion parle de M(1/2), pas de ${GN}.`,'Par l’absurde : on suppose le contraire de ce qu’on veut prouver.'],
    ['on suppose que M(1/2) est nulle',false,'Une matrice peut être non nulle et sans inverse. Le contraire de « n’est pas inversible » est « est inversible ».','Par l’absurde : on suppose le contraire de ce qu’on veut prouver.']]),
    reveal:FINI('c1')}},
{cle:'seul-stable',beat:8,scene:'copie',d:1,set:CO('c2'),sujet:'une partie stable au bac',
  text:[`On a trouvé ${NW(`M(${X}) × M(${Y}) = M(${X} + ${Y} − 2${X}${Y})`)}, à la question 1. L’énoncé donne une identité : sers-t’en.`],html:()=>e25('3'),
  verifie:{label:'Que faut-il en déduire ?',...VF([
    [NW(`${X} + ${Y} − 2${X}${Y} ≠ 0`),false,`${NW(`${X} = ${Y} = 0`)} donne 0, et M(0) est permis : c’est I.`,'Quelle matrice a-t-on retirée ? Quelle valeur faut-il donc éviter ?'],
    [NW(`${X} + ${Y} − 2${X}${Y} ≠ 1/2`),true,'Oui : le membre de gauche de l’identité n’est pas nul, donc celui de droite non plus.'],
    [NW(`${X} + ${Y} − 2${X}${Y} ≠ 1`),false,`${NW(`${X} = 0`)} et ${NW(`${Y} = 1`)} donnent 1, et M(1) est permis.`,'Quelle matrice a-t-on retirée ? Quelle valeur faut-il donc éviter ?']]),
    reveal:FINI('c2')}},
{cle:'seul-symetrique',beat:8,scene:'copie',d:1,cadreToile:CADRE('c3'),set:CO('c3',3),ctl:'calc',etats:[{p:{n:4}}],sujet:'l’inverse dans un groupe de matrices',
  text:[`Il reste les inverses. Commence par un exemple : on cherche ${Y} tel que ${NW(`M(2) × M(${Y}) = I`)}.`,{t:`Calcule ${Y}.`,fort:true}],html:()=>e25('4')},
{cle:'seul-phi',beat:8,scene:'copie',d:1,set:CO('c4'),sujet:'un homomorphisme vers une loi donnée',
  text:[`Applique la loi T aux deux images ${NW(`φ(${X})`)} et ${NW(`φ(${Y})`)}.`],html:()=>e25('5'),
  verifie:{label:`${NW(`φ(${X}) T φ(${Y}) = M(…)`)} : quel nombre ?`,...VF([
    [NW(`(1 − ${X})/2 + (1 − ${Y})/2 − 1/2`),true,`Oui : la formule de T. Il reste ${NW(`(1 − (${X} + ${Y}))/2`)}, donc ${NW(`φ(${X} + ${Y})`)}.`],
    [NW(`(1 − ${X})/2 + (1 − ${Y})/2`),false,'La loi T retire encore 1/2.','Relis la formule de T, jusqu’au bout.'],
    [NW(`(1 − ${X})/2 × (1 − ${Y})/2`),false,'T n’est pas une multiplication : elle ajoute les deux nombres, puis retire 1/2.','Relis la formule de T, jusqu’au bout.']]),
    reveal:FINI('c4')}},
{cle:'seul-corps',beat:8,scene:'copie',d:1,set:CO('c5'),sujet:'la distributivité par une application',
  text:[`Deux groupes sont prêts. Il reste la distributivité de × sur T. On sait que ${NW(`φ(${X}) × φ(${Y}) = φ(${X}${Y})`)}.`],html:()=>e25('6'),
  verifie:{label:`Que vaut ${NW(`φ(${X}) × (φ(${Y}) T φ(${Z}))`)} ?`,...VF([
    [NW(`φ(${X}(${Y} + ${Z}))`),true,`Oui : T devient +, puis × reste ×. Et ${NW(`${X}(${Y} + ${Z}) = ${X}${Y} + ${X}${Z}`)} : la distributivité de ℝ voyage.`],
    [NW(`φ(${X} + ${Y}${Z})`),false,'Tu as échangé les deux lois : T vient de +, et × vient de ×.',`Commence par la parenthèse : que vaut ${NW(`φ(${Y}) T φ(${Z})`)} ?`],
    [NW(`φ(${X}${Y} + ${Z})`),false,`La parenthèse se calcule d’abord : ${X} multiplie toute la somme.`,`Commence par la parenthèse : que vaut ${NW(`φ(${Y}) T φ(${Z})`)} ?`]]),
    reveal:FINI('c5')}},
{cle:'bac-redige',beat:8,scene:'copie',d:1,cadreToile:CADRE('red'),set:CO('red',0),sujet:'rédiger un corps commutatif',
  text:['Une question neuve, à rédiger seul : Sciences mathématiques, 2017, session normale, exercice 1.'],html:()=>e17(),etats:[{p:{n:5}}],
  redige:{sur:1,p:{n:5},consigne:'Prends une feuille. Rédige a), puis b), comme au bac. Ensuite, on compare.',
    indices:['Pour a) : trois matrices quelconques de <i>E</i>, et la formule trouvée pour T.','Pour b) : deux groupes et la distributivité.'],
    lignes:[
      {t:`J’ai pris trois matrices quelconques de ${E}, et j’ai montré par le calcul que ${NW(`${L('M')} T (${GN} + ${L('P')}) = (${L('M')} T ${GN}) + (${L('M')} T ${L('P')})`)}.`,p:.25},
      {t:`J’ai traité l’autre côté : par le même calcul, ou en montrant que T est commutative dans ${E}.`,p:.25},
      {t:`J’ai écrit que ${NW(`(${E}, +)`)} est un groupe commutatif, et que T est distributive par rapport à +.`,p:.25},
      {t:`J’ai écrit que ${NW(`(${sup(E,'*')}, T)`)} est un groupe commutatif, où ${sup(E,'*')} est ${E} privé de son zéro M(0, 0), et j’ai conclu.`,p:.25}],
    note:`Pour a), développer ${NW(`${L('M')} × ${GA} × (${GN} + ${L('P')})`)} avec la distributivité de ${M3} est juste aussi, et plus court : coche les lignes 1 et 2 si tu as traité les deux côtés. Le sujet compte 0,5 point pour chaque question. Le partage ligne par ligne est le nôtre.`}},

/* ===== 9. bilan ===== */
{cle:'q1',beat:9,scene:'quiz',set:{k:0,rv:0},sujet:'une famille libre prouvée à l’envers',
  text:[`Une copie : « Avec ${NW('α = β = 0')}, on a ${NW(`α${U} + β${V} = 0`)}. Donc ${NW(`(${U}, ${V})`)} est libre. »`,{t:'Son erreur ?',fort:true}],
  verifie:{...VF([
    ['la preuve est à l’envers',true,`Oui : il fallait partir de ${NW(`α${U} + β${V} = 0`)} et montrer que α et β sont nuls.`],
    ['le calcul de départ est faux',false,`Il est juste : ${NW(`0${U} + 0${V} = 0`)}. Mais il est juste pour toutes les familles.`,`Essaie cette copie avec ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (2, 4)`)}.`],
    ['il manque un troisième vecteur',false,'Une famille libre peut avoir deux vecteurs, ou même un seul.',`Essaie cette copie avec ${NW(`${U} = (1, 2)`)} et ${NW(`${V} = (2, 4)`)}.`]]),
    reveal:[{p:{rv:1},d:1100}]}},
{cle:'q2',beat:9,scene:'quiz',d:1,set:{k:1,rv:0},sujet:'intègre pris pour corps',
  text:['Une autre copie : « ℤ est un anneau intègre. Donc ℤ est un corps. »',{t:'Son erreur ?',fort:true}],
  verifie:{...VF([
    ['ℤ n’est pas intègre',false,'Il l’est : dans ℤ, un produit nul a toujours un facteur nul.','Que demande un corps, en plus d’un anneau unitaire ?'],
    ['intègre ne donne pas d’inverses',true,'Oui : 2 n’est pas un diviseur de zéro, et pourtant il n’a pas d’inverse dans ℤ.'],
    ['× n’est pas commutative dans ℤ',false,'Elle l’est. Et ce n’est pas ce qu’un corps demande.','Que demande un corps, en plus d’un anneau unitaire ?']]),
    reveal:[{p:{rv:1},d:1100}]}},
{cle:'fin',beat:9,scene:'end',set:{n:0},seq:[1,2,3,4,5].map(n=>({p:{n},d:500,w:150})),
  text:['Devant une question sur un corps, cherche les deux groupes et la distributivité. Ou un seul élément non nul sans inverse, pour dire non.','Un mot sur les espaces vectoriels : dans les neuf sujets officiels que nous avons lus, une seule question porte sur eux. Mais ils sont au programme.'],html:()=>profileHTML()}
];

/* ---------- les énoncés cités, mot pour mot ---------- */
const enBloc=l=>l.startsWith('<span class="m"')?l:`<p>${ctx.ty(l)}</p>`;
const MB=(t,a)=>`<span class="m" data-display="1" data-tex="${t.replace(/"/g,'&quot;')}">${a}</span>`;
const bloc=L=>`<div class="lg-copie lg-enonce">${L.map(enBloc).join('')}</div>`;
function e22(q){
  const Mab=Mn('M(a,b)','M(<i>a</i>, <i>b</i>)'), Ex=Mn(String.raw`(E,+,\times)`,'(<i>E</i>, +, ×)');
  const rap=[`On rappelle que ${Mn(String.raw`(M_2(\mathbb{R}),+,\times)`,`(${M2}, +, ×)`)} est un anneau unitaire non commutatif d’unité ${Mn(`I=${pm(1,0,0,1)}`,'I = (1 0 ; 0 1)')} et que ${Mn(String.raw`(\mathbb{Z},+,\times)`,'(ℤ, +, ×)')} est un anneau commutatif unitaire et intègre.`];
  const En=['Soit',MB(String.raw`E=\left\{M(a,b)=${pm('a','3b','b','a')}\ /\ (a,b)\in\mathbb{Z}^2\right\}`,'<i>E</i> = {M(<i>a</i>, <i>b</i>) = (<i>a</i> 3<i>b</i> ; <i>b</i> <i>a</i>) / (<i>a</i>, <i>b</i>) ∈ ℤ²}')];
  const ph=['<b>2-</b> Soit φ l’application définie de <i>E</i> vers ℤ par :',MB(String.raw`\forall(a,b)\in\mathbb{Z}^2\ ;\ \varphi(M(a,b))=|a^2-3b^2|`,'∀(<i>a</i>, <i>b</i>) ∈ ℤ² ; φ(M(<i>a</i>, <i>b</i>)) = |<i>a</i>² − 3<i>b</i>²|')];
  const S3=[`<b>3-</b> Soit ${Mn(String.raw`M(a,b)\in E`,'M(<i>a</i>, <i>b</i>) ∈ <i>E</i>')}`];
  const ab=[`<b>a)</b> (0,25) Montrer que ${Mn(String.raw`M(a,b)\times M(a,-b)=(a^2-3b^2).I`,'M(<i>a</i>, <i>b</i>) × M(<i>a</i>, −<i>b</i>) = (<i>a</i>² − 3<i>b</i>²).I')}`];
  const P={
    '1a':[...En,`<b>1-a)</b> (0,25) Montrer que <i>E</i> est un sous-groupe de ${Mn(String.raw`(M_2(\mathbb{R}),+)`,`(${M2}, +)`)}`],
    '1b':[...En,`<b>b)</b> (0,25) Vérifier que pour tout <i>a</i>, <i>b</i>, <i>c</i> et <i>d</i> de ℤ, on a :`,MB(String.raw`M(a,b)\times M(c,d)=M(ac+3bd,ad+bc)`,'M(<i>a</i>, <i>b</i>) × M(<i>c</i>, <i>d</i>) = M(<i>ac</i> + 3<i>bd</i>, <i>ad</i> + <i>bc</i>)')],
    '1c':[...rap,`<b>c)</b> (0,5) Montrer que ${Ex} est un anneau commutatif et unitaire.`],
    '2':[...ph,`(0,5) Montrer que φ est un homomorphisme de ${Mn(String.raw`(E,\times)`,'(<i>E</i>, ×)')} vers ${Mn(String.raw`(\mathbb{Z},\times)`,'(ℤ, ×)')}`],
    '3b':[...S3,`<b>b)</b> (0,5) Montrer que si ${Mab} est inversible dans ${Mn(String.raw`(E,\times)`,'(<i>E</i>, ×)')} alors ${Mn(String.raw`\varphi(M(a,b))=1`,'φ(M(<i>a</i>, <i>b</i>)) = 1')}`],
    '3c':[...S3,...ab,`<b>c)</b> (0,5) On suppose que ${Mn(String.raw`\varphi(M(a,b))=1`,'φ(M(<i>a</i>, <i>b</i>)) = 1')}. Montrer que ${Mab} est inversible dans ${Mn(String.raw`(E,\times)`,'(<i>E</i>, ×)')} et préciser son inverse.`],
    '4a':[`<b>4-a)</b> (0,25) Montrer que :`,MB(String.raw`\forall(a,b)\in\mathbb{Z}^2\ ;\ \varphi(M(a,b))=0\Leftrightarrow a=b=0`,'∀(<i>a</i>, <i>b</i>) ∈ ℤ² ; φ(M(<i>a</i>, <i>b</i>)) = 0 ⇔ <i>a</i> = <i>b</i> = 0')],
    '4b':[`<b>b)</b> (0,25) En déduire que l’anneau ${Ex} est intègre.`],
    '4c':[`<b>c)</b> (0,25) Est-ce que ${Ex} est un corps ? justifier votre réponse.`]};
  return bloc(P[q]);
}
const M3x=(a,b,c)=>String.raw`\begin{pmatrix}${a}\\${b}\\${c}\end{pmatrix}`;
function e25(q){
  const m=Mn(String.raw`M\!\left(\tfrac12\right)`,'M(1/2)'), R3x=Mn(String.raw`(M_3(\mathbb{R}),\times)`,`(${M3}, ×)`);
  const pr=['Soient la matrice',MB(`A=${M3x('-1&-1&0','-1&-1&0','-1&1&-2')}`,'<i>A</i> = (−1 −1 0 ; −1 −1 0 ; −1 1 −2)'),'et l’ensemble',MB(String.raw`E=\left\{M(x)=I+xA\ /\ x\in\mathbb{R}\right\}.`,'<i>E</i> = {M(<i>x</i>) = I + <i>xA</i> / <i>x</i> ∈ ℝ}.')];
  const Em=Mn(String.raw`E-\left\{M\!\left(\tfrac12\right)\right\}`,'<i>E</i> − {M(1/2)}');
  const T5=['On munit <i>E</i> de la loi de composition interne T définie par :',MB(String.raw`\forall(x,y)\in\mathbb{R}^2\ ;\ M(x)\,T\,M(y)=M\!\left(x+y-\dfrac12\right)`,'∀(<i>x</i>, <i>y</i>) ∈ ℝ² ; M(<i>x</i>) T M(<i>y</i>) = M(<i>x</i> + <i>y</i> − 1/2)'),'et on considère l’application φ définie de ℝ vers <i>E</i> par :',MB(String.raw`\forall x\in\mathbb{R}\ ;\ \varphi(x)=M\!\left(\dfrac{1-x}{2}\right)`,'∀<i>x</i> ∈ ℝ ; φ(<i>x</i>) = M((1 − <i>x</i>)/2)')];
  const P={
    2:[...pr,`<b>2- a)</b> (0,25) Calculer ${Mn(String.raw`M\!\left(\tfrac12\right)\times`+M3x('0&0&0','0&0&0','0&0&1'),'M(1/2) × (0 0 0 ; 0 0 0 ; 0 0 1)')}`,`<b>b)</b> (0,25) En déduire que la matrice ${m} n’est pas inversible dans ${R3x}.`],
    3:[`<b>3-</b> (0,25) Montrer que : ${Em} est stable pour la multiplication dans ${M3} (on pourra utiliser l’identité :`,MB(String.raw`\left(x-\dfrac12\right)\left(y-\dfrac12\right)=\dfrac{-1}{2}\left(x+y-2xy-\dfrac12\right)\,)`,'(<i>x</i> − 1/2)(<i>y</i> − 1/2) = −1/2 (<i>x</i> + <i>y</i> − 2<i>xy</i> − 1/2) )')],
    4:[`<b>4-</b> (1) Montrer que : ${Mn(String.raw`\left(E-\left\{M\!\left(\tfrac12\right)\right\},\times\right)`,'(<i>E</i> − {M(1/2)}, ×)')} est un groupe commutatif.`],
    5:[...T5,`<b>a)</b> (0,5) Montrer que φ est un homomorphisme de ${Mn(String.raw`(\mathbb{R},+)`,'(ℝ, +)')} vers ${Mn('(E,T)','(<i>E</i>, T)')} et que ${Mn(String.raw`\varphi(\mathbb{R})=E`,'φ(ℝ) = <i>E</i>')}.`],
    6:[`<b>6-</b> (0,5) Montrer que ${Mn(String.raw`(E,T,\times)`,'(<i>E</i>, T, ×)')} est un corps commutatif.`]};
  return bloc(P[q]);
}
function e17(){
  return bloc([`On pose ${Mn(`A=${M3x('1&0&0','1&1&0','1&1&1')}`,'<i>A</i> = (1 0 0 ; 1 1 0 ; 1 1 1)')} et pour tout ${Mn('(a,b)','(<i>a</i>, <i>b</i>)')} de ${Mn(String.raw`\mathbb{R}^2`,'ℝ²')},`,
    MB(`M(a,b)=${M3x('a&b&-b','0&0&0','b&-a&a')}`,'M(<i>a</i>, <i>b</i>) = (<i>a</i> <i>b</i> −<i>b</i> ; 0 0 0 ; <i>b</i> −<i>a</i> <i>a</i>)'),
    'On considère l’ensemble',MB(String.raw`E=\{M(a,b)\ /\ (a,b)\in\mathbb{R}^2\}`,'<i>E</i> = {M(<i>a</i>, <i>b</i>) / (<i>a</i>, <i>b</i>) ∈ ℝ²}'),
    '<b>4- a)</b> (0,5) Montrer que la loi de composition interne « T » est distributive par rapport à la loi de composition interne « + » dans <i>E</i>',
    `<b>b)</b> (0,5) En déduire que ${Mn('(E,+,T)','(<i>E</i>, +, T)')} est un corps commutatif.`])
    +`<p>${ctx.ty(`La loi T est ${NW(`${L('M')} T ${GN} = ${L('M')} × ${GA} × ${GN}`)}. On a trouvé, aux questions 1 à 3 : ${E} est un sous-groupe de ${NW(`(${M3}, +)`)} ; ${Mn(String.raw`M(a,b)\,T\,M(c,d)`,'M(<i>a</i>, <i>b</i>) T M(<i>c</i>, <i>d</i>)')} ${NW(`${Mn(String.raw`=M(ac-bd,\,ad+bc)`,'= M(<i>ac</i> − <i>bd</i>, <i>ad</i> + <i>bc</i>)')} ;`)} ${Mn('(E^*,T)','(<i>E</i>*, T)')} est un groupe commutatif, où ${Mn(String.raw`E^*=E\setminus\{M(0,0)\}`,'<i>E</i>* = <i>E</i> privé de M(0, 0)')}.`)}</p>`;
}

// une inégalité ne commence jamais une ligne
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>|<) (?=\S)/g,'\u00a0$1\u00a0'):s;
STEPS.forEach(st=>{const Q=st.pari||st.verifie;if(Q)Q.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});});

/* ---------- les mots ---------- */
const mots={
  groupe:{t:'groupe commutatif',d:'Un ensemble avec une loi interne, associative et commutative, un élément neutre, et un symétrique pour chaque élément.'},
  homomorphisme:{t:'homomorphisme',d:'Une application φ de (A, ⊥) vers (B, T) telle que φ(x ⊥ y) = φ(x) T φ(y), pour tous x et y de A.'},
  distributive:{t:'distributive',d:'× est distributive par rapport à + quand a × (b + c) = a × b + a × c et (b + c) × a = b × a + c × a, pour tous a, b et c.'},
  anneau:{t:'anneau',d:'(A, +, ×) est un anneau quand (A, +) est un groupe commutatif, et que × est interne, associative et distributive par rapport à +. Dans un anneau, a × 0 = 0 : on écrit a × (0 + 0) = a × 0 + a × 0, puis on simplifie par a × 0.'},
  'diviseur-de-zero':{t:'diviseur de zéro',d:'Un élément a ≠ 0 pour lequel il existe b ≠ 0 tel que a × b = 0 ou b × a = 0.'},
  integre:{t:'anneau intègre',d:'Ici : un anneau commutatif et unitaire, où 1 ≠ 0, sans diviseur de zéro. Si a × b = 0, alors a = 0 ou b = 0.'},
  corps:{t:'corps',d:'Un anneau unitaire, où 1 ≠ 0, et où tout élément non nul a un inverse pour ×. Si × est commutative, c’est un corps commutatif.'},
  'espace-vectoriel':{t:'espace vectoriel réel',d:'(E, +, ·) est un espace vectoriel réel quand (E, +) est un groupe commutatif et que, pour tous réels α, β et tous u, v de E : α·(u + v) = α·u + α·v ; (α + β)·u = α·u + β·u ; α·(β·u) = (αβ)·u ; 1·u = u. Pour aller plus loin : le nombre de vecteurs d’une base s’appelle la dimension.'},
  'sous-espace':{t:'sous-espace vectoriel',d:'Une partie F de E, non vide, telle que αu + βv est dans F pour tous u, v de F et tous réels α, β.'},
  generatrice:{t:'famille génératrice',d:'(u, v) est génératrice de E quand tout vecteur de E peut s’écrire αu + βv, avec α et β réels.'},
  libre:{t:'famille libre',d:'(u, v) est libre quand αu + βv = 0 entraîne α = β = 0. Sinon, la famille est liée : un des vecteurs s’écrit avec les autres.'},
  base:{t:'base',d:'Une famille libre et génératrice. Chaque vecteur s’écrit alors αu + βv d’une seule façon : α et β sont ses composantes.'}
};

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const {phrase}=ctx.bilan(),controle=STEPS.filter(s=>s.verifie);
  const mark=r=>r===true?'✓':r===false?'✗':'·',cls=r=>r===true?'ok':r===false?'ko':'';
  const tete=t=>`<li class="tete">${t}</li>`;
  const rows=tete('Les questions de contrôle')+controle.map(s=>{const r=ctx.juste(s.k);return `<li class="${cls(r)}">${mark(r)} ${s.sujet}</li>`;}).join('')
    +tete('À faire : les exercices')+'<li>· inverse, diviseur de zéro, équation modulo <i>n</i> : exercices 1 et 3</li><li>· anneau ou corps : exercice 2</li><li>· sous-espace, famille, composantes : exercices 4, 5 et 6</li><li>· un plan de matrices : exercice 7</li><li>· deux lois, puis une question comme au bac : exercices 8 et 9</li>';
  return ty(`<p class="res">${phrase}</p><a class="lien-exos" href="/pilote/structures-corps/exercices">Faire les exercices →</a><details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- ce que l'élève fait de ses mains ---------- */
const neuf=()=>{ST.calc={};};
neuf();

/** les calculs à faire : la valeur, ce qui s'écrit une fois trouvée, les erreurs reconnues à leur résultat.
 *  cases : une matrice 2 × 2 ; champs : plusieurs nombres, chacun avec son nom. */
const CALC={
  'sav-inverse':{nom:Y,ex:'7',val:[4],p:{n:0},bon:`${NW('3 × 4 = 12 = 11 + 1')}, donc ${NW('3 × 4 ≡ 1')} : l’inverse de 3 est <b>4</b>.`,
    pieges:[[8,`${NW('3 + 8 = 11 ≡ 0')} : 8 est l’opposé de 3. Ici, on multiplie, et on veut 1.`],[1/3,`1/3 n’est pas dans la liste : on cherche un entier entre 0 et 10.`],[-7,'Le bon reste est bien celui de −7, mais on veut un nombre entre 0 et 10.']],
    sinon:'Essaie : 3 × 1, 3 × 2, 3 × 3… Quel produit donne 1 de plus qu’un multiple de 11 ?'},
  'deux-ordres':{cases:1,ex:'2',val:[3,3,-3,-3],p:{rv:1},bon:`${NW(`${GB} × ${GA}`)} a pour lignes <b>3 ; 3</b> et <b>−3 ; −3</b>. Ce n’est pas O : l’anneau ${M2} <b>n’est pas commutatif</b>.`,
    pieges:[[[0,0,0,0],`C’est ${NW(`${GA} × ${GB}`)}. Dans l’autre ordre, la première ligne vient de ${GB} : 1 et 2.`],[[1,2,-1,-2],'Tu as multiplié case par case. Une case du produit utilise une ligne entière et une colonne entière.']],
    sinon:`Première case : la première ligne de ${GB}, 1 et 2, avec la première colonne de ${GA}, 1 et 1.`},
  combiner:{champs:['première coordonnée','seconde coordonnée'],ex:'2',val:[5,9],p:{pv:2,lg:'2·*u* + *v* = (5, 9)',lo:1},bon:`${NW(`2·${U} = (2, 4)`)}, puis ${NW('(2, 4) + (3, 5)')} = <b>(5, 9)</b>. C’est une <b>combinaison</b> de ${U} et ${V}.`,
    pieges:[[[8,14],`Tu as doublé la somme. Seul ${U} est multiplié par 2.`],[[4,7],`C’est ${NW(`${U} + ${V}`)}. Il manque le 2 devant ${U}.`],[[7,12],`Tu as doublé ${V} au lieu de ${U}.`],[[5,7],'Les deux coordonnées sont multipliées par 2, pas seulement la première.']],
    sinon:`Calcule d’abord ${NW(`2·${U}`)} : chaque coordonnée est doublée. Puis ajoute ${V}.`},
  base:{champs:['α','β'],ex:'3',val:[-1,2],p:{pv:3,lg:'*w* = −*u* + 2*v*',lo:1},bon:`${NW('α + 3β = 5')} et ${NW('2α + 5β = 8')} donnent <b>${NW('β = 2')}</b>, puis <b>${NW('α = −1')}</b>. Les composantes sont ${NW('(−1, 2)')}.`,
    pieges:[[[5,8],`5 et 8 sont les coordonnées habituelles. Ici, on compte en ${U} et en ${V}.`],[[2,-1],`${NW(`2${U} − ${V} = (−1, −1)`)}. Tu as les bons nombres, dans le mauvais ordre.`],[[1,2],`${NW(`${U} + 2${V} = (7, 12)`)}. Vérifie le signe de α.`]],
    sinon:`Écris une équation par coordonnée : ${NW('α + 3β = 5')} et ${NW('2α + 5β = 8')}.`},
  'carre-k':{cases:1,ex:'2',val:[1,0,0,1],p:{rv:1},bon:`${NW(`${K} × ${K}`)} a pour lignes <b>1 ; 0</b> et <b>0 ; 1</b> : ${NW(`<b>${K2} = I</b>`)}.`,
    pieges:[[[0,1,1,0],'Tu as mis chaque case au carré. Une case du produit utilise une ligne et une colonne.'],[[0,0,0,0],'La première ligne est (0 ; 1), la première colonne est (0 ; 1) : 0 × 0 + 1 × 1.']],
    sinon:'Première case : 0 × 0 + 1 × 1. Fais de même pour les trois autres.'},
  'deux-lois':{champs:['3 ⊕ 2','3 ⊗ 2'],ex:'7',val:[4,-1],p:{n:4},bon:`${NW('3 ⊕ 2 = 3 + 2 − 1 = <b>4</b>')} et ${NW('3 ⊗ 2 = 3 + 2 − 6 = <b>−1</b>')}.`,
    pieges:[[[5,6],'Ce sont 3 + 2 et 3 × 2. Chaque loi nouvelle a sa propre formule.'],[[4,6],`Pour ⊗, la formule est ${NW(`${X} + ${Y} − ${X}${Y}`)}, pas ${NW(`${X}${Y}`)}.`],[[4,1],'3 + 2 − 6 est négatif : attention au signe.']],
    sinon:`Remplace ${X} par 3 et ${Y} par 2 dans chaque formule.`},
  'zero-un':{nom:'l’élément',ex:'5',val:[1],p:{ht:1,lg:'le zéro est 1, l’unité est 0',lo:1},bon:`Le zéro de départ est 0, et ${NW('φ(0) = 1')} : le zéro du nouveau corps est <b>1</b>. En effet, ${NW(`1 ⊗ ${Y} = 1 + ${Y} − ${Y} = 1`)}, jamais l’unité, qui est ${NW('φ(1) = 0')}.`,
    pieges:[[0,`${NW(`0 ⊗ ${Y} = ${Y}`)} : 0 est l’unité de ce corps, et il est son propre inverse. Le zéro a changé de place.`],[-1,`${NW('(−1) ⊗ 1/2 = 0')}, et 0 est l’unité : −1 a un inverse.`]],
    sinon:`On cherche ${L('e')} tel que ${NW(`${X} ⊕ ${L('e')} = ${X}`)}, pour tous les ${X}. Ou bien l’image du zéro par φ.`},
  'bac-produit':{cases:1,ex:'2',val:[3,0,0,3],p:{n:2,rv:1},bon:`${NW(`<b>${K2} = 3I</b>`)}. Le terme ${NW(`${B}${D}${K2}`)} donne ${NW(`3${B}${D}`)} dans la première composante : la formule de l’énoncé en sort.`,
    pieges:[[[0,9,1,0],'Tu as mis chaque case au carré. Une case du produit utilise une ligne et une colonne.'],[[1,0,0,1],`Ce ${K} n’est pas celui de tout à l’heure : ${mat('K',0,3,1,0)}.`]],
    sinon:`${mat('K',0,3,1,0)}. Première case : 0 × 0 + 3 × 1.`},
  'bac-inverse':{cases:1,ex:'5',val:[2,-3,-1,2],p:{n:2,rv:1},bon:`D’après a), ${NW('M(2, 1) × M(2, −1) = (4 − 3)I = I')}. L’inverse est <b>M(2, −1)</b>, de lignes 2 ; −3 et −1 ; 2. En général, c’est ${NW(`(${sup(A,2)} − 3${sup(B,2)}) M(${A}, −${B})`)}.`,
    pieges:[[[-2,-3,-1,-2],'C’est l’opposée, le symétrique pour +. Ici, on veut un produit égal à I.'],[[1/2,1/3,1,1/2],'On n’inverse pas case par case. Et ces nombres ne sont pas tous entiers.'],[[2,-1,-3,2],`Dans ${NW(`M(${A}, ${B})`)}, la case en haut à droite est ${NW(`3${B}`)}, celle du bas est ${B}.`],[[2,3,1,2],'C’est M(2, 1) elle-même.']],
    sinon:`Écris a) avec ${NW(`${A} = 2`)} et ${NW(`${B} = 1`)}. Quelle matrice multiplie M(2, 1) ?`},
  'seul-symetrique':{nom:Y,ex:'3/4',val:[qv(T.SYM25)],p:{n:4},bon:`${NW(`2 + ${Y} − 4${Y} = 0`)} donne <b>${Y} = ${qs(T.SYM25)}</b>. En général, ${NW(`${X} + ${Y} − 2${X}${Y} = 0`)} donne ${NW(`${Y} = ${X}/(2${X} − 1)`)}, permis car ${NW(`${X} ≠ 1/2`)}. Et ce ${Y} n’est jamais 1/2.`,
    pieges:[[1/2,'1/2 est l’inverse de 2 dans ℝ. Et M(1/2) est justement la matrice retirée.'],[-2,`C’est l’opposé de 2. Ici, on résout ${NW(`2 + ${Y} − 4${Y} = 0`)}.`],[-2/3,`Attention au signe : ${NW(`2 − 3${Y} = 0`)}.`],[1/3,`${NW('I = M(0)')}, pas M(1) : le second membre est 0.`]],
    sinon:`${NW('I = M(0)')}. Résous ${NW(`2 + ${Y} − 4${Y} = 0`)}.`}
};
STEPS.forEach(st=>{if(st.ctl==='calc'){st.needLabel='Calcule d’abord';st.need=()=>!!(ST.calc[st.cle]&&ST.calc[st.cle].ok);}});

// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape(),c=ST.calc['sav-inverse'];if(!z||!st||st.cle!=='sav-inverse')return;
  if(c&&c.ok&&!c.vu&&!c.essais&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="anneau">Passer à la suite →</button>`;}
const CTL={
  // un calcul à faire : l'élève tape sa valeur (ou les quatre cases d'une matrice, ou deux nombres)
  calc:{html:st=>{const C=CALC[st.cle],inp=(i,l)=>`<input class="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="${l}"${C.cases||C.champs?'':` id="cin" placeholder="par exemple ${C.ex}"`}>`;
      return `<div class="ctl">${C.cases?`<div class="sg-mat" role="group" aria-label="Les quatre cases de la matrice">${['en haut à gauche','en haut à droite','en bas à gauche','en bas à droite'].map((l,i)=>inp(i,l)).join('')}</div>`:C.champs?`<div class="sc-champs">${C.champs.map((l,i)=>`<label class="saisie"><span>${l} =</span>${inp(i,l)}</label>`).join('')}</div>`:`<label class="saisie"><span>${C.nom} =</span>${inp(0,'Ta réponse')}${C.unite?`<span class="unite">${C.unite}</span>`:''}</label>`}<div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>${st.cle==='sav-inverse'?'<div id="saut"></div>':''}`;},
    init(st){const C=CALC[st.cle],c=ST.calc[st.cle]||(ST.calc[st.cle]={ok:false,vu:false,val:[],essais:0}),L=[...root.querySelectorAll('.cin')],ok=$('#cok'),voir=$('#cvoir'),fb=$('#cfb'),sc=scenes[st.scene];
      const bon=()=>ctx.html(C.bon),juste=(v,r)=>r.every((x,i)=>proche(v[i],x,{abs:1e-9}));
      const fini=anime=>{[...L,ok,voir].forEach(x=>{x.disabled=true;});if(c.vu)root.querySelector('.sc-champs,.saisie,.sg-mat').hidden=true;ok.hidden=voir.hidden=true;ctx.stop();ctx.majNav();majSaut();
        if(anime)ctx.tween(sc,C.p,900);else{Object.assign(sc.p,C.p);sc.render();}};
      if(c.ok){L.forEach((x,i)=>{x.value=c.val[i]||'';});fb.innerHTML=bon();fini(false);}
      const plein=()=>L.every(x=>x.value.trim());
      L.forEach(x=>x.addEventListener('input',()=>{ok.disabled=!plein();}));
      const tester=()=>{const v=L.map(x=>lireNombre(x.value));
        if(!v.every(Number.isFinite)){fb.innerHTML=ty(`Écris un nombre réel, par exemple ${C.ex}.`);ctx.voir(fb);return;}
        if(juste(v,C.val)){c.ok=true;c.val=L.map(x=>x.value);ctx.memoriser();fb.innerHTML=`Oui. ${bon()}`;fini(true);$('#next').focus();}
        else{c.essais++;ctx.memoriser();const p=C.pieges.find(([x])=>juste(v,[].concat(x)));fb.innerHTML=ctx.html(`<b>Pas tout à fait.</b> ${p?p[1]:C.sinon}`);}
        ctx.voir(fb);};
      ok.addEventListener('click',tester);
      L.forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'&&plein()){e.preventDefault();tester();}}));
      voir.addEventListener('click',()=>{c.ok=c.vu=true;ctx.memoriser();fb.innerHTML=bon();fini(true);ctx.voir(fb);$('#next').focus();});}}
};
const surClicL=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');
  if(b&&root.contains(b)){const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0)ctx.aller(i);}};
root.addEventListener('click',surClicL);

return {BEATS,STEPS,CTL,mots,profileHTML,autrement:AUTREMENT,
  etat:()=>({calc:ST.calc}),
  retablir(o){ST.calc=o.calc&&typeof o.calc==='object'?o.calc:{};},
  reset(){neuf();},
  plain:s=>s.replace(/⇔/g,' équivaut à ').replace(/≡/g,' congru à ').replace(/≠/g,' différent de ').replace(/∈/g,' appartient à ').replace(/⊕/g,' rond plus ').replace(/⊗/g,' rond fois ').replace(/ℝ/g,' R ').replace(/ℤ/g,' Z ').replace(/ℕ/g,' N ').replace(/ℚ/g,' Q ').replace(/′/g,' prime '),
  demonter(){root.removeEventListener('click',surClicL);}};
});
}
