/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le théorème des valeurs intermédiaires », seconde partie du chapitre « limites et continuité »
 * (format v3). Plan d'auteur : docs/refonte/specs/tvi.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties : l'énigme (le randonneur qui
 * monte, puis redescend par le même sentier), ce qu'il faut savoir (un test sur la continuité en un point), des signes contraires (une fonction qui saute), le théorème
 * (Bolzano, 1817), combien de solutions (la stricte monotonie), l'image d'un intervalle (et le rappel du
 * milieu), situer la solution (f(x) = x, le signe, l'encadrement), le retour à l'énigme, deux extraits du
 * bac (2021 et 2024), la dichotomie (SM seulement), le bilan.
 *
 * Les scènes vivent dans tvi-scenes-{a,c}.js, les outils et les nombres dans tvi-outils.js ; le déroulé, le
 * panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur calculée n'est
 * tapée à la main : elle sort d'un calcul de tvi-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./tvi-autrement";
import * as T from "./tvi-outils";
import { scenesA } from "./tvi-scenes-a";
import { scenesC } from "./tvi-scenes-c";

const { fr, ent, M, outilsScene, fracTxt } = T;
const NNB = " ";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,hooks,S}=ctx;
const $=ctx.$;
const O=outilsScene(ctx);
const {ty}=O;

// le bilan : trois copies fautives
const Q1=T.BIL.q1,Q2=T.BIL.q2,Q3=T.BIL.q3;
const COPIES=[
  {tag:'Copie 1 sur 3',copie:[`*f* continue sur [${Q1.a} ; ${Q1.b}],`,`*f*(${Q1.a}) = ${ent(Q1.fa)}, *f*(${Q1.b}) = ${ent(Q1.fb)},`,`donc *f*(*x*) = 0 a une solution`,`unique dans ]${Q1.a} ; ${Q1.b}[.`],lignes:['des signes contraires : au moins une solution','l’unicité : il faut *f* strictement monotone']},
  {tag:'Copie 2 sur 3',copie:[`*f*(*x*) = ${Q2.tex} ;`,`*f*(${Q2.a}) = ${ent(Q2.fa)} > 0 et *f*(${Q2.b}) = ${ent(Q2.fb)} < 0,`,`donc, d’après le TVI,`,`*f*(*x*) = 0 a une solution dans ]${Q2.a} ; ${Q2.b}[.`],lignes:['la conclusion est juste',`mais « *f* continue sur [${Q2.a} ; ${Q2.b}] » n’est pas écrit`]},
  {tag:'Copie 3 sur 3',copie:[`*f* continue et strictement décroissante`,`sur [${Q3.a} ; ${Q3.b}], *f*(${Q3.a}) = ${ent(Q3.fa)}, *f*(${Q3.b}) = ${ent(Q3.fb)},`,`donc *f*([${Q3.a} ; ${Q3.b}]) = [${ent(Q3.fa)} ; ${ent(Q3.fb)}].`],lignes:[`*f* décroît : *f*([${Q3.a} ; ${Q3.b}]) = [${ent(Q3.fb)} ; ${ent(Q3.fa)}]`,'le plus petit nombre d’abord']},
];
scenesA(ctx,O);
scenesC(ctx,O,COPIES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Des signes contraires',court:'Signes'},{name:'Le théorème',court:'Théorème'},{name:'Combien de solutions ?',court:'Combien'},{name:'L’image d’un intervalle',court:'Image'},{name:'Situer la solution',court:'Situer'},{name:'Retour à l’énigme',court:'Retour'},{name:'Au bac',court:'Bac'},{name:'SM : la dichotomie',court:'SM'},{name:'Bilan',court:'Bilan'}
];
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
const PARI_NOTE='Pari noté. Regarde la suite.';
// l'état complet d'une figure : tout est redit, rien n'est hérité de la figure d'avant
const Z=(f,o={})=>({f,c1:0,c2:0,c3:0,p1:0,p2:0,p3:0,p4:0,p5:0,pm:0,l1:0,l2:0,sg:0,bd:0,sgn:0,rv1:0,rv2:0,lab:0,lect:0,cx:0,cur:0,z:0,r:T.R_PARI,dt:0,n:0,zn:0,...o});
const I=x=>`<i>${x}</i>`;
const x_=I('x');
const f_=I('f');
const fx_=`${f_}(${x_})`;
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
// l'énoncé d'un sujet, cité mot pour mot, et ce que la leçon admet : deux blocs séparés
const ENONCE=ls=>`<div class="tv-copie tv-sujet">${ls.map(l=>`<p>${l}</p>`).join('')}</div>`;
// replié : l'énoncé, la question et les options tiennent dans le panneau ; le résumé dit ce que l'encadré contient
const ADMIS=(t,r)=>`<details class="tv-admis"><summary>Admis ici${r?` : ${r}`:''}</summary><p>${t}</p></details>`;
const MD=(tex,alt)=>`<div class="formula"><span class="m" data-display="1" data-tex="${String(tex).replace(/"/g,'&quot;')}">${alt}</span></div>`;
const nwt=s=>`<span style="white-space:nowrap">${s}</span>`;
const nn=x=>typeof x==="number"?(Number.isInteger(x)?ent(x):fr(x,1)):x;
const iv=(a,b)=>`[${nn(a)} ; ${nn(b)}]`;
const IV04=iv(ent(T.A.x),ent(T.B.x));
const fA=ent(T.A.y),fB=ent(T.B.y);
const ZH=sup('e','2'+I('x'));   // e^{2x}
// le tableau de variations de 3-b (calculé par la leçon, pas cité) : trois rangées
const TAB24=['\\begin{array}{c|ccccc} x & -\\infty & & 1 & & +\\infty \\\\ \\hline f\'(x) & & + & 0 & - & \\\\ \\hline f(x) & & \\nearrow & f(1) & \\searrow & \\end{array}','tableau de variations de f : f′ > 0 sur ]−∞, 1[, f′(1) = 0, f′ < 0 sur ]1, +∞['];
const TABF=['\\begin{array}{c|ccc} x & '+T.TAB.a+' & & '+T.TAB.b+' \\\\ \\hline f(x) & '+T.TAB.ya+' & \\searrow & '+T.TAB.yb+' \\end{array}',`tableau de variations de f : f décroît de ${ent(T.TAB.ya)} à ${ent(T.TAB.yb)}`];
const ADM21=`Tu verras la fonction exponentielle plus tard. Ici, il suffit de : ${I('x')} ↦ e<sup>${I('x')}</sup> est continue sur ℝ ; e⁰ = 1 ; 0 &lt; e<sup>${I('x')}</sup> &lt; 1 si ${x_} &lt; 0 ; e<sup>2${I('x')}</sup> = (e<sup>${I('x')}</sup>)².`;
const ENO21=()=>ENONCE([`2. (0,5) Montrer que l’équation ${M('e^{2x}+e^x+4x=0','e^{2x} + e^x + 4x = 0')} admet une solution dans l’intervalle ${M('[-1,0]','[−1, 0]')}`])+ADMIS(ADM21,'e<sup>x</sup>, e⁰, e<sup>2x</sup>')+`<p class="tv-note">[a ; b] et [a, b] désignent le même intervalle ; le sujet écrit la virgule.</p>`;
const ENO24=()=>ENONCE([`On considère la fonction numérique ${M('f','f')} définie par ${M('f(x)=x+1-\\ln\\left(e^x-x\\right)','f(x) = x + 1 − ln(e^x − x)')}.`,`[…]`,`c) (0,75) Montrer que l’équation ${M('f(x)=0','f(x) = 0')} admet une solution unique dans l’intervalle ${M(']{-1},0[',']−1, 0[')}`])+ADMIS(`ln 1 = 0 ; ln ${I('u')} &gt; 0 si ${I('u')} &gt; 1 (leçon logarithme). ${f_} est continue sur ℝ (somme et composée de fonctions continues, admis). Les questions 1-a, 3-a et 3-b sont supposées traitées ; le tableau de 3-b, qui paraît aux étapes suivantes, est calculé par la leçon : il n’est pas cité.`,`ln 1, signe de ln, continuité de ${f_}`);
const ENO24c=()=>ENONCE([`c) (0,75) Montrer que l’équation ${M('f(x)=0','f(x) = 0')} admet une solution unique dans l’intervalle ${M(']{-1},0[',']−1, 0[')}`])+MD(TAB24[0],TAB24[1])+`<p class="tv-note">Tableau de 3-b, calculé par la leçon : il n’est pas cité.</p>`;
const STEPS=[

/* ===== 0. l'énigme : le sentier ===== */
{cle:'sentier-pari',beat:0,scene:'courbe',set:Z('sentier',{c1:1}),d:1,sujet:'deux trajets sur un même sentier',
  text:[`Un randonneur monte du village au refuge, ${T.SENT.km} km de sentier : il part à ${T.SENT.t0} h, arrive à ${T.SENT.t1} h, à son rythme.`,`Le lendemain, il redescend par le même sentier, de ${T.SENT.t0} h à ${T.SENT.t1} h, à un autre rythme.`,{t:'Un endroit où il passe à la même heure les deux jours…',fort:true}],
  pari:{tranche:'sentier-curseur',...BET([['existe, quel que soit son rythme',PARI_NOTE,1],['existe seulement s’il marche au même rythme les deux jours',PARI_NOTE],['n’existe que par chance',PARI_NOTE]]),
    reveal:[{p:{c2:1},d:1600},{p:{cx:1},d:600},{p:{lect:1},d:400}],
    apres:{html:'Pose les deux jours sur un même graphique : un marcheur monte, un autre descend, le même jour.'}}},
{cle:'sentier-curseur',beat:0,scene:'courbe',set:Z('sentier',{c1:1,c2:1,cx:1,lect:1,cur:1}),d:1,ctl:'r',need:()=>!!(S.rOk||S.rMontre),needLabel:'Essaie les trois rythmes',sujet:'le croisement quand le rythme change',
  text:['Change le rythme du second jour avec le curseur : la courbe change, le croisement suit.','Deux questions restent ouvertes : pourquoi forcément ? Et combien de fois ?']},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'savoir',set:{q:1,qr:0,r1:0,r2:0,r3:0},sujet:'la continuité en un point',
  text:['Avant de répondre, un seul test sur la continuité en un point.',{t:`La fonction ${f_} est-elle continue au point ${T.SAV.a} ?`,fort:true}],
  verifie:{...VF([
    [`continue au point ${T.SAV.a} : à gauche, à droite et en ${T.SAV.a}, la valeur est la même`,true,`Oui : ${x_}² + 1 s’approche de ${ent(T.SAV.limG)} à gauche, et 3${x_} − 1 vaut ${ent(T.SAV.val)} en ${T.SAV.a}, comme à droite.`],
    [`pas continue au point ${T.SAV.a} : la formule change en ${T.SAV.a}, il y a donc une rupture`,false,`Tu as lu le changement de formule comme une rupture. Ce qui compte : la limite à gauche, la limite à droite et ${f_}(${T.SAV.a}).`,`Calcule ${x_}² + 1 puis 3${x_} − 1 en ${T.SAV.a} : retrouves-tu le même nombre ?`],
    [`continue à droite seulement : 3${x_} − 1 commence en ${T.SAV.a}, ${x_}² + 1 s’arrête`,false,`Tu as oublié la gauche. ${x_}² + 1 s’approche de ${ent(T.SAV.limG)} quand ${x_} s’approche de ${T.SAV.a}, comme ${f_}(${T.SAV.a}) : les deux côtés coïncident.`,`Où va ${x_}² + 1 quand ${x_} s’approche de ${T.SAV.a} par la gauche ?`]]),
    reveal:[{p:{qr:1},d:600},{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:300},{p:{r3:1},d:700,w:300}],
    apres:{tex:[[`\\lim_{x\\to${T.SAV.a}^{-}}f(x)=${T.SAV.limG}`,`lim_{x→${T.SAV.a}⁻} f(x) = ${T.SAV.limG}`],[`f(${T.SAV.a})=\\lim_{x\\to${T.SAV.a}^{+}}f(x)=${T.SAV.val}`,`f(${T.SAV.a}) = lim_{x→${T.SAV.a}⁺} f(x) = ${T.SAV.val}`]]}}},

/* ===== 2. des signes contraires ===== */
{cle:'saut',beat:2,scene:'courbe',set:Z('saut',{p1:1,p2:1}),d:1,sujet:'des signes contraires aux bornes',
  text:[`${f_} est définie sur tout l’intervalle ${IV04}. En ${T.A.x}, elle est négative ; en ${T.B.x}, positive.`,{t:`Entre ${T.A.x} et ${T.B.x}, ${f_} s’annule…`,fort:true}],
  pari:{...BET([
    [`au moins une fois, quelle que soit ${f_}`,'Ce serait vrai si la courbe se traçait sans lever le crayon. Rien ne l’impose ici : regarde.'],
    [`une seule fois, quelle que soit ${f_}`,`Ici, ${f_} peut ne jamais s’annuler : regarde. Le nombre de solutions viendra plus loin.`],
    [`peut-être jamais, pour certaines ${f_}`,'Oui : une fonction peut sauter par-dessus 0. Il manque une hypothèse pour être sûr.',1]]),
    reveal:[{p:{c1:1},d:700},{p:{p3:1},d:200},{p:{c2:1,p4:1},d:700},{p:{lab:1},d:400}],
    apres:{html:`${f_}(${x_}) = ${ent(T.SAUT.bas)} + ${x_}/4 si ${x_} &lt; ${T.SAUT.x0} ; ${f_}(${x_}) = ${ent(T.SAUT.haut)} + ${x_}/4 si ${x_} ≥ ${T.SAUT.x0}. À gauche de ${T.SAUT.x0}, ${f_} reste sous ${fr(T.SAUT.gauche,1)} ; à droite, elle vaut au moins ${fr(T.SAUT.droite,1)} : elle ne vaut jamais 0. Des signes contraires aux bornes ne suffisent pas.`}}},
{cle:'continue-nom',beat:2,scene:'courbe',set:Z('saut',{p1:1,p2:1,c1:1,c2:1,p3:1,p4:1,lab:1}),d:1,seq:[{p:{c1:0,c2:0,p3:0,p4:0,lab:0},d:700},{p:{c3:1},d:1200,w:200},{p:{lect:1},d:400}],sujet:'la continuité sur un intervalle',
  text:[`${f_} est [[continue-intervalle|continue sur un intervalle]] <i>I</i> quand elle est continue en chaque point de <i>I</i>.`,'Sa courbe se trace alors sans lever le crayon.',{t:'Continue sur un intervalle : une courbe d’un seul trait.',fort:true,a:2}]},
{cle:'boite',beat:2,scene:'courbe',set:Z('boite',{bd:1}),d:1,sujet:'une fonction continue sur un segment',
  text:['Admis : les polynômes sont continus ; les quotients de polynômes et √, là où ils sont définis ; les sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues.',{t:`Laquelle de ces trois fonctions est continue sur ${iv(T.BOITE.a,T.BOITE.b)} ?`,fort:true}],
  pari:{...VF([
    [`<i>u</i>(${x_}) = (${x_} + 1)/(${x_} − ${T.BOITE.polU})`,false,`Tu as regardé la formule sans chercher où le dénominateur s’annule : ${x_} − ${T.BOITE.polU} = 0 en ${T.BOITE.polU}, qui est dans ${iv(T.BOITE.a,T.BOITE.b)}.`,`Où le dénominateur de <i>u</i> s’annule-t-il ? Ce point est-il dans ${iv(T.BOITE.a,T.BOITE.b)} ?`],
    [`<i>v</i>(${x_}) = (${x_} + 1)/(${x_} − ${T.BOITE.polV})`,true,`Oui : le dénominateur de <i>v</i> s’annule en ${T.BOITE.polV}, qui n’est pas dans ${iv(T.BOITE.a,T.BOITE.b)} : <i>v</i> est un quotient de polynômes défini sur tout ${iv(T.BOITE.a,T.BOITE.b)}.`],
    [`<i>w</i>(${x_}) = 2 si ${x_} &lt; 1 ; <i>w</i>(${x_}) = ${x_} si ${x_} ≥ 1`,false,`Chaque morceau est continu, mais la fonction peut sauter là où ils se rejoignent : à gauche de 1, <i>w</i> tend vers ${ent(T.BOITE.limW)}, et <i>w</i>(1) = ${ent(T.BOITE.valW)}.`,'Compare la limite de <i>w</i> à gauche de 1 et <i>w</i>(1).']]),
    reveal:[{p:{c1:1},d:1200}],
    apres:{html:`<i>u</i> n’est pas définie en ${T.BOITE.polU}, et ${T.BOITE.polU} est dans ${iv(T.BOITE.a,T.BOITE.b)}. <i>w</i> saute en 1 : à gauche, <i>w</i> tend vers ${ent(T.BOITE.limW)} ; <i>w</i>(1) = ${ent(T.BOITE.valW)}.`}}},

/* ===== 3. le théorème ===== */
{cle:'entre',beat:3,scene:'courbe',set:Z('lisse',{p1:1,p2:1}),d:1,sujet:'les valeurs prises entre f(a) et f(b)',
  text:[`${f_} est continue sur ${IV04}, ${f_}(${T.A.x}) = ${fA} et ${f_}(${T.B.x}) = ${fB}.`,'On ne connaît pas sa formule.',{t:`Quelle valeur ${f_} prend-elle forcément sur ${IV04} ?`,fort:true}],
  pari:{...VF([
    [ent(T.K_ENTRE),true,`Oui : ${ent(T.K_ENTRE)} est entre ${fA} et ${fB}.`],
    [fr(3.5,1),false,`Tu as pris une valeur entre ${T.A.x} et ${T.B.x}, les abscisses. Une valeur de ${f_} se compare à ${f_}(${T.A.x}) = ${fA} et à ${f_}(${T.B.x}) = ${fB}.`,`${fr(3.5,1)} est entre ${T.A.x} et ${T.B.x}, deux abscisses. Le trait monte de quelle hauteur à quelle hauteur ?`],
    [ent(-3),false,`${ent(-3)} est sous ${fA} : rien n’oblige une courbe de A à B à descendre aussi bas.`,`Une courbe de A à B doit-elle descendre sous ${fA} ?`]]),
    reveal:[{p:{c1:1},d:1400},{p:{l1:1},d:500},{p:{p3:1},d:600}],
    apres:{html:`Toute valeur entre ${fA} et ${fB} est prise : pour aller de la hauteur de A à celle de B, le trait traverse chaque hauteur intermédiaire. ${fr(3.5,1)} ou ${ent(-3)} peuvent être prises, rien ne l’impose.`}}},
{cle:'bolzano',beat:3,scene:'courbe',set:Z('cub',{p1:1,p2:1}),d:1,tag:'1817',sujet:'ce qu’annonce le théorème de Bolzano',
  text:['En 1817, à Prague, Bernard Bolzano publie une « démonstration purement analytique » de ce que tu viens de voir.','Son titre dit qu’entre deux valeurs qui donnent des résultats de signes opposés, il se trouve…',{t:'Les mots qui manquent : « … de l’équation ».',fort:true}],
  pari:{...BET([
    ['exactement une racine','C’est ce qu’on croit souvent. Bolzano écrit « wenigstens eine » : au moins une. Une courbe d’un seul trait peut couper l’axe plusieurs fois.'],
    ['au moins une racine','Oui : « wenigstens eine reelle Wurzel », au moins une racine réelle. Le théorème promet qu’il en existe, pas combien ni où.',1],
    ['une racine, au milieu',`Bolzano ne dit pas où : « wenigstens eine », au moins une. La courbe qui suit en a trois, et aucune au milieu de ${IV04}.`]]),
    reveal:[{p:{rv1:1},d:700},{p:{rv2:1},d:700,w:200},{p:{c1:1},d:1400,w:200},{p:{p3:1},d:600},{p:{lab:1},d:400}],
    apres:{html:'Bolzano, Prague, 1817. Son titre se termine par « wenigstens eine reelle Wurzel » : au moins une racine réelle (d’après S. Russ, <i>The Mathematical Works of Bernard Bolzano</i>, 2004).'}}},
{cle:'tvi-nom',beat:3,scene:'courbe',set:Z('cub',{p1:1,p2:1,c1:1,p3:1,lab:1,rv1:1,rv2:1}),d:1,seq:[{p:{lect:1,l1:1},d:700}],sujet:'l’énoncé du théorème',
  text:['C’est le [[tvi|théorème des valeurs intermédiaires]].',`${I('k')} doit être entre ${f_}(${I('a')}) et ${f_}(${I('b')}), dans un ordre ou dans l’autre.`,`Le cas ${I('k')} = 0 : si ${f_}(${I('a')}) × ${f_}(${I('b')}) &lt; 0, l’équation ${f_}(${x_}) = 0 a au moins une solution dans ]${I('a')} ; ${I('b')}[.`,{t:`Continue sur [${I('a')} ; ${I('b')}] : toute valeur entre ${f_}(${I('a')}) et ${f_}(${I('b')}) est prise au moins une fois.`,fort:true,a:0}],
  tex:[['f\\ \\text{continue sur }[a\\,;\\,b],\\quad k\\ \\text{entre}\\ f(a)\\ \\text{et}\\ f(b)','f continue sur [a ; b], k entre f(a) et f(b)'],['\\Longrightarrow\\ \\exists\\,c\\in[a\\,;\\,b],\\ f(c)=k','il existe c dans [a ; b] tel que f(c) = k'],['f\\ \\text{continue et}\\ f(a)\\times f(b)<0\\ \\Longrightarrow','f continue et f(a) × f(b) < 0 donne'],['f(x)=0\\ \\text{a au moins une solution dans }]a\\,;\\,b[','f(x) = 0 a au moins une solution dans ]a ; b[']]},

/* ===== 4. combien de solutions ? ===== */
{cle:'strict',beat:4,scene:'courbe',set:Z('mono',{p1:1,p2:1}),d:1,sujet:'au plus une solution',
  text:[`${f_} est continue et strictement croissante sur ${IV04} : si ${x_}₁ &lt; ${x_}₂, alors ${f_}(${x_}₁) &lt; ${f_}(${x_}₂).`,`${f_}(${T.A.x}) = ${fA} et ${f_}(${T.B.x}) = ${fB}.`,{t:`Sur ${IV04}, l’équation ${f_}(${x_}) = 0 a…`,fort:true}],
  pari:{...VF([
    ['exactement une solution',true,`Oui : ${fA} &lt; 0 &lt; ${fB} donne au moins une solution ; ${f_} ne prend jamais deux fois la même valeur, donc au plus une.`],
    ['au moins une solution, peut-être trois',false,`Tu as gardé « au moins une ». Une courbe strictement croissante ne redescend jamais : elle ne peut pas recouper l’axe.`,'Pour couper l’axe trois fois, la courbe devrait redescendre. Le peut-elle ?'],
    ['au moins une solution, peut-être une infinité (un palier)',false,`Tu as confondu croissante et strictement croissante : sur un palier, ${f_}(${x_}₁) = ${f_}(${x_}₂) avec ${x_}₁ &lt; ${x_}₂, ce que « strictement » interdit.`,`Sur un palier, ${f_}(${x_}₁) = ${f_}(${x_}₂) avec ${x_}₁ &lt; ${x_}₂. Est-ce permis ici ?`]]),
    reveal:[{p:{c2:1},d:1200},{p:{p3:1},d:500}],
    apres:{tex:[[`x_1<x_2\\ \\Longrightarrow\\ f(x_1)<f(x_2)`,'x₁ < x₂ ⟹ f(x₁) < f(x₂)']],html:`${f_}(${x_}₁) et ${f_}(${x_}₂) ne valent pas 0 toutes les deux. <b>Le théorème donne au moins une solution ; la stricte monotonie, au plus une.</b>`}}},
{cle:'unique-tab',beat:4,scene:'courbe',set:Z('tab',{p1:1,p2:1,l1:1}),d:1,sujet:'l’unicité lue sur un tableau de variations',
  text:[`${f_} est continue sur ${iv(T.TAB.a,T.TAB.b)}, et voici son tableau de variations.`,{t:`Dans ${iv(T.TAB.a,T.TAB.b)}, l’équation ${f_}(${x_}) = ${T.TAB.k} admet…`,fort:true}],
  tex:[TABF],
  pari:{...VF([
    [`une seule solution : ${f_} décroît strictement, et ${ent(T.TAB.yb)} &lt; ${T.TAB.k} &lt; ${ent(T.TAB.ya)}`,true,`Oui : ${T.TAB.k} est entre ${ent(T.TAB.yb)} et ${ent(T.TAB.ya)}, et ${f_} est continue et strictement décroissante : une solution, et une seule.`],
    [`au moins une solution : ${ent(T.TAB.yb)} &lt; ${T.TAB.k} &lt; ${ent(T.TAB.ya)}, mais le tableau ne dit pas combien de fois`,false,`Tu as lu « au moins » au lieu de « exactement » : la flèche d’un tableau dit que ${f_} est strictement monotone, donc chaque valeur est prise une seule fois.`,`Que dit une flèche du tableau sur le sens de variation de ${f_} ?`],
    [`aucune solution : ${T.TAB.k} n’est pas écrit dans le tableau, qui donne ${ent(T.TAB.ya)} et ${ent(T.TAB.yb)}`,false,`Le théorème n’exige pas que ${T.TAB.k} soit écrit dans le tableau : il suffit qu’il soit entre ${ent(T.TAB.yb)} et ${ent(T.TAB.ya)}.`,`Le théorème demande-t-il que ${I('k')} soit écrit dans le tableau, ou seulement entre deux valeurs ?`]]),
    reveal:[{p:{c1:1},d:1200},{p:{p3:1},d:500}],
    apres:{html:`${T.TAB.k} est entre ${ent(T.TAB.yb)} et ${ent(T.TAB.ya)} ; ${f_} est continue et strictement décroissante sur ${iv(T.TAB.a,T.TAB.b)} : une solution, et une seule. Dans un tableau de variations, une flèche se lit : ${f_} est strictement monotone sur cet intervalle.`}}},

/* ===== 5. l'image d'un intervalle ===== */
{cle:'image-dec',beat:5,scene:'courbe',set:Z('dec',{p1:1,p2:1}),d:1,sujet:'l’image d’un segment par une fonction décroissante',
  text:[`L’ensemble des valeurs ${fx_} pour ${x_} dans ${iv(T.DEC.a,T.DEC.b)} est l’[[image|image]] de ${iv(T.DEC.a,T.DEC.b)}, notée ${f_}(${iv(T.DEC.a,T.DEC.b)}).`,`${f_} est continue et strictement décroissante, ${f_}(${T.DEC.a}) = ${ent(T.DEC.ya)} et ${f_}(${T.DEC.b}) = ${ent(T.DEC.yb)}.`,{t:`${f_}(${iv(T.DEC.a,T.DEC.b)}) = ?`,fort:true}],
  pari:{...VF([
    [iv(ent(T.DEC.yb),ent(T.DEC.ya)),true,`Oui : ${f_} décroît de ${ent(T.DEC.ya)} à ${ent(T.DEC.yb)} et prend toutes les valeurs entre les deux, bornes comprises.`],
    [iv(ent(T.DEC.ya),ent(T.DEC.yb)),false,`Tu as recopié ${f_}(${T.DEC.a}) puis ${f_}(${T.DEC.b}). Un intervalle s’écrit du plus petit nombre au plus grand.`,`Dans [<i>u</i> ; <i>v</i>], <i>u</i> est le plus petit. Lequel de ${ent(T.DEC.ya)} et ${ent(T.DEC.yb)} l’est ?`],
    [`]${ent(T.DEC.yb)} ; ${ent(T.DEC.ya)}[`,false,`Tu as exclu les bornes. ${f_}(${T.DEC.a}) = ${ent(T.DEC.ya)} et ${f_}(${T.DEC.b}) = ${ent(T.DEC.yb)} sont des valeurs prises : les crochets se ferment.`,`${f_}(${T.DEC.a}) = ${ent(T.DEC.ya)} : la valeur ${ent(T.DEC.ya)} est-elle prise ?`]]),
    reveal:[{p:{c1:1},d:1200},{p:{sg:1},d:900}],
    apres:{tex:[['f\\ \\text{croissante}:\\ f([a\\,;\\,b])=[f(a)\\,;\\,f(b)]','croissante : f([a ; b]) = [f(a) ; f(b)]'],['f\\ \\text{décroissante}:\\ f([a\\,;\\,b])=[f(b)\\,;\\,f(a)]','décroissante : f([a ; b]) = [f(b) ; f(a)]']]}}},
{cle:'image-bosse',beat:5,scene:'courbe',set:Z('parab',{bd:1,p1:1,p2:1}),d:1,sujet:'l’image d’un segment sans monotonie',
  text:[`<i>q</i> est continue sur ${iv(T.PARAB.a,T.PARAB.b)} ; <i>q</i>(${ent(T.PARAB.a)}) = ${ent(T.PARAB.ya)} et <i>q</i>(${T.PARAB.b}) = ${ent(T.PARAB.yb)}.`,{t:`<i>q</i>(${iv(ent(T.PARAB.a),ent(T.PARAB.b))}) = ?`,fort:true}],
  pari:{...VF([
    [iv(ent(T.PARAB.min),ent(T.PARAB.max)),true,`Oui : le minimum de <i>q</i> est <i>q</i>(0) = ${ent(T.PARAB.min)}, son maximum <i>q</i>(${ent(T.PARAB.a)}) = ${ent(T.PARAB.max)}.`],
    [iv(ent(T.PARAB.yb),ent(T.PARAB.max)),false,`Tu as pris les valeurs aux bornes. Entre les deux, <i>q</i> passe par ${ent(T.PARAB.min)}, en ${x_} = 0 qui est dans ${iv(ent(T.PARAB.a),ent(T.PARAB.b))}.`,`Que vaut <i>q</i>(0) ? 0 est-il dans ${iv(ent(T.PARAB.a),ent(T.PARAB.b))} ?`],
    [iv(ent(T.PARAB.min),ent(T.PARAB.yb)),false,`Tu as lu la borne de droite pour le maximum. Mais <i>q</i>(${ent(T.PARAB.a)}) = ${ent(T.PARAB.ya)} est plus grand que <i>q</i>(${T.PARAB.b}) = ${ent(T.PARAB.yb)}.`,`<i>q</i>(${ent(T.PARAB.a)}) = ${ent(T.PARAB.ya)} : la valeur ${ent(T.PARAB.ya)} est-elle prise ?`]]),
    reveal:[{p:{c1:1},d:1300},{p:{p3:1},d:500},{p:{sg:1},d:900}],
    apres:{html:`<i>q</i> décroît sur ${iv(ent(T.PARAB.a),0)}, puis croît sur ${iv(0,T.PARAB.b)} : le minimum est <i>q</i>(0) = ${ent(T.PARAB.min)}. <b>L’image d’un segment par une fonction continue est un segment ${iv('<i>m</i>','<i>M</i>')}</b> (admis) : sans monotonie, on cherche <i>m</i> et <i>M</i>.`}}},
{cle:'image-ouvert',beat:5,scene:'courbe',set:Z('ouv'),d:1,sujet:'l’image d’un intervalle ouvert par les limites',
  text:[`${f_} est continue et strictement croissante sur ]0 ; +∞[.`,`Dans la leçon « Les limites » : ${M('\\lim_{x\\to0^{+}}f(x)=-\\infty','lim f(x) = −∞')} et ${M('\\lim_{x\\to+\\infty}f(x)='+T.OUV.l,'lim f(x) = '+T.OUV.l)}.`,{t:`${f_}(]0 ; +∞[) = ?`,fort:true}],
  pari:{...VF([
    [`]−∞ ; ${ent(T.OUV.l)}[`,true,`Oui : aux bornes ouvertes, les limites −∞ et ${ent(T.OUV.l)} ; ${f_} les approche sans les atteindre.`],
    [`]−∞ ; ${ent(T.OUV.l)}]`,false,`Tu as fermé le crochet en ${ent(T.OUV.l)}. C’est une limite, pas une valeur prise : ${ent(T.OUV.l)} − 1/${x_} reste strictement sous ${ent(T.OUV.l)}.`,`${ent(T.OUV.l)} est une limite en +∞. Existe-t-il ${x_} tel que ${ent(T.OUV.l)} − 1/${x_} = ${ent(T.OUV.l)} ?`],
    [`]0 ; ${ent(T.OUV.l)}[`,false,`Tu as pris 0, une borne de l’intervalle de départ, pour une valeur de ${f_}. Quand ${x_} s’approche de 0 par la droite, ${f_}(${x_}) tend vers −∞.`,`0 est une borne de l’intervalle de départ, pas une valeur de ${f_}. Que devient ${fx_} quand ${x_} → 0⁺ ?`]]),
    reveal:[{p:{c1:1},d:1300},{p:{l1:1},d:400},{p:{sg:1},d:900}],
    apres:{html:`Aux bornes ouvertes, les limites ; elles ne sont pas atteintes.<br>Tu le reverras avec la fonction réciproque. Bac 2022, sciences expérimentales, problème, 7-a (0,5 point) : « Montrer que la fonction ${M('f','f')} admet une fonction réciproque ${M('f^{-1}','f⁻¹')} définie sur ${M('\\mathbb{R}','ℝ')} » : ℝ y est l’image de ℝ par ${f_}, trouvée par les limites.`}}},
{cle:'image-sol',beat:5,scene:'courbe',set:Z('ouv2',{sg:1,l2:1}),d:1,sujet:'une équation f(x) = λ avec λ dans l’image',
  text:[`${f_} est continue et strictement croissante sur ]0 ; +∞[, et ${f_}(]0 ; +∞[) = ]−∞ ; ${ent(T.OUV.l)}[.`,{t:`Dans ]0 ; +∞[, l’équation ${f_}(${x_}) = 0 a…`,fort:true}],
  pari:{...VF([
    [`une seule solution : 0 est dans ]−∞ ; ${ent(T.OUV.l)}[, et ${f_} ne reprend aucune valeur`,true,`Oui : 0 est une valeur de l’image, donc prise ; ${f_} est strictement croissante, donc une seule fois.`],
    [`au moins une solution : 0 est dans ]−∞ ; ${ent(T.OUV.l)}[, sans savoir combien`,false,`Tu as oublié la stricte monotonie : une valeur de l’image est prise exactement une fois quand ${f_} est strictement monotone.`,`Que t’apprend « strictement croissante » sur le nombre de solutions ?`],
    [`rien de sûr : ]0 ; +∞[ n’est pas un segment, le théorème ne s’applique pas`,false,`Tu as réservé le théorème aux segments. L’image ]−∞ ; ${ent(T.OUV.l)}[ est connue : elle dit que ${f_} prend la valeur 0, et la monotonie dit qu’une seule fois.`,`Que dit l’image ${f_}(]0 ; +∞[) sur les valeurs que prend ${f_} ?`]]),
    reveal:[{p:{c1:1},d:1200},{p:{p2:1},d:500}],
    apres:{html:`<b>λ dans ${f_}(<i>I</i>), ${f_} strictement monotone : une solution, et une seule.</b> Ici, ${ent(T.OUV.l)} − 1/${x_} = 0 se résout (${x_} = ${fr(T.Z_OUV,1)}) ; au bac, l’équation ne se résout pas, et ce geste suffit.<br>Filière SM. On dit aussi que ${f_} est une [[bijection|bijection]] de ]0 ; +∞[ sur ]−∞ ; ${ent(T.OUV.l)}[ : chaque valeur de l’image est prise une fois, et une seule.`}}},
{cle:'rappel',beat:5,scene:'courbe',set:Z('rappel',{p1:1,p2:1}),d:1,sujet:'les hypothèses du théorème',
  text:['Mi-parcours : c’est le bon moment pour une pause, puis un rappel.',{t:`${f_} est continue sur ${iv(ent(T.RAPPEL.a),ent(T.RAPPEL.b))}, ${f_}(${ent(T.RAPPEL.a)}) = ${ent(T.RAPPEL.fa)} et ${f_}(${ent(T.RAPPEL.b)}) = ${ent(T.RAPPEL.fb)}. Pour ${f_}(${x_}) = 0 sur ${iv(ent(T.RAPPEL.a),ent(T.RAPPEL.b))}, le théorème garantit…`,fort:true}],
  verifie:{...VF([
    [`au moins une solution : 0 est entre ${ent(T.RAPPEL.fa)} et ${ent(T.RAPPEL.fb)}`,true,`Oui : 0 est entre ${ent(T.RAPPEL.fa)} et ${ent(T.RAPPEL.fb)}, ${f_} est continue sur ${iv(ent(T.RAPPEL.a),ent(T.RAPPEL.b))} : au moins une solution.`],
    [`exactement une solution : 0 est entre ${ent(T.RAPPEL.fa)} et ${ent(T.RAPPEL.fb)}`,false,`Tu as lu l’existence comme l’unicité. Le théorème donne au moins une solution ; pour une seule, il faut aussi la stricte monotonie.`,'Le théorème dit-il combien de fois la valeur est prise ?'],
    [`rien : il faudrait ${f_}(${ent(T.RAPPEL.a)}) &lt; ${f_}(${ent(T.RAPPEL.b)})`,false,`Tu as supposé ${f_}(${I('a')}) &lt; ${f_}(${I('b')}). Le théorème vaut dans un ordre ou dans l’autre : ${I('k')} doit seulement être entre les deux.`,`${I('k')} doit-il être entre ${f_}(${I('a')}) et ${f_}(${I('b')}) dans cet ordre, ou dans un ordre quelconque ?`]]),
    apres:{html:`${I('k')} doit être entre ${f_}(${I('a')}) et ${f_}(${I('b')}), dans un ordre ou dans l’autre. Le théorème ne dit pas combien de solutions.`}}},

/* ===== 6. situer la solution ===== */
{cle:'auxiliaire',beat:6,scene:'courbe',set:Z('fx',{p1:1,p2:1}),d:1,sujet:'ramener f(x) = x à une fonction qui change de signe',
  text:[`${f_} est continue sur ${iv(T.FX.a,T.FX.b)}, ${f_}(${T.FX.a}) = ${fr(T.FX.fa,1)} et ${f_}(${T.FX.b}) = ${fr(T.FX.fb,1)}.`,`On veut montrer que l’équation ${f_}(${x_}) = ${x_} a une solution dans ${iv(T.FX.a,T.FX.b)}.`,{t:'On applique le théorème…',fort:true}],
  pari:{...VF([
    [`à φ(${x_}) = ${fx_} − ${x_} : φ(${T.FX.a}) = ${fr(T.FX.phiA,1)} et φ(${T.FX.b}) = ${fr(T.FX.phiB,1)}`,true,`Oui : avec φ, φ(${T.FX.a}) = ${fr(T.FX.fa,1)} − ${T.FX.a} = ${fr(T.FX.phiA,1)} et φ(${T.FX.b}) = ${fr(T.FX.fb,1)} − ${T.FX.b} = ${fr(T.FX.phiB,1)}, de signes contraires.`],
    [`à φ(${x_}) = ${fx_} − ${x_} : φ(${T.FX.a}) = ${fr(T.FX.fa,1)} et φ(${T.FX.b}) = ${fr(T.FX.fb,1)}`,false,`Tu as recopié les valeurs de ${f_} pour celles de φ. φ(${T.FX.b}) = ${f_}(${T.FX.b}) − ${T.FX.b}, pas ${f_}(${T.FX.b}).`,`φ(${T.FX.b}) = ${f_}(${T.FX.b}) − ${T.FX.b}. Que vaut-il ?`],
    [`à ${f_}, avec ${I('k')} = ${x_} : ${f_}(${T.FX.a}) = ${fr(T.FX.fa,1)} et ${f_}(${T.FX.b}) = ${fr(T.FX.fb,1)}`,false,`Dans le théorème, ${I('k')} est un nombre fixé. Ici ${x_} change : on ramène tout d’un côté, φ(${x_}) = ${f_}(${x_}) − ${x_}.`,`Dans le théorème, ${I('k')} est un nombre fixé. Ici, ${x_} change : ramène tout d’un côté.`]]),
    reveal:[{p:{c1:1},d:1200},{p:{l1:1},d:700},{p:{p3:1},d:600}],
    apres:{tex:[['\\varphi(x)=f(x)-x','φ(x) = f(x) − x'],[`\\varphi(${T.FX.a})=${TN0(T.FX.phiA)}>0,\\quad\\varphi(${T.FX.b})=${TN0(T.FX.phiB)}<0`,`φ(${T.FX.a}) = ${fr(T.FX.phiA,1)} > 0, φ(${T.FX.b}) = ${fr(T.FX.phiB,1)} < 0`],['\\varphi(\\alpha)=0\\ \\text{donc}\\ f(\\alpha)=\\alpha','φ(α) = 0, donc f(α) = α']]}}},
{cle:'signe',beat:6,scene:'courbe',set:Z('sgn',{p1:1}),d:1,sujet:'le signe de part et d’autre de la solution',
  text:[`<i>s</i> est continue et strictement décroissante sur ℝ, et <i>s</i>(α) = 0.`,{t:`Pour ${x_} &lt; α, <i>s</i>(${x_}) est…`,fort:true}],
  pari:{...VF([
    ['strictement positif',true,`Oui : <i>s</i> décroît, donc pour ${x_} &lt; α, <i>s</i>(${x_}) &gt; <i>s</i>(α) = 0.`],
    ['strictement négatif',false,`Tu as pris le signe d’une fonction croissante. <i>s</i> décroît : à gauche de α, elle est au-dessus de <i>s</i>(α) = 0.`,'Quand x augmente, <i>s</i> augmente-t-elle ou diminue-t-elle ?'],
    ['de signe inconnu sans la formule',false,`La formule est inutile : la stricte décroissance compare <i>s</i>(${x_}) à <i>s</i>(α) dès qu’on compare ${x_} à α.`,`Que dit « strictement décroissante » quand on compare ${x_} et α ?`]]),
    reveal:[{p:{c1:1},d:1300},{p:{sgn:1},d:700}],
    apres:{tex:[['\\begin{array}{c|ccccc} x & -\\infty & & \\alpha & & +\\infty \\\\ \\hline s(x) & & + & 0 & - & \\end{array}','tableau de signe de s : + avant α, 0 en α, − après']],html:`<i>s</i>(${x_}) &gt; 0 équivaut à ${x_} &lt; α : une inéquation résolue sans connaître α.`}}},
{cle:'encadrer',beat:6,scene:'courbe',set:Z('g3',{p1:1,p2:1,p3:1,p4:1}),d:1,sujet:'encadrer la solution entre deux décimales',
  text:[`<i>g</i> est continue et strictement croissante sur ${iv(T.G3.a,T.G3.b)}, <i>g</i>(${T.G3.a}) = ${ent(T.G3.ga)} et <i>g</i>(${T.G3.b}) = ${ent(T.G3.gb)} : <i>g</i>(${x_}) = 0 a une solution unique α dans ]${T.G3.a} ; ${T.G3.b}[. On calcule <i>g</i> en deux points voisins.`,{t:'Que peut-on dire de α ?',fort:true}],
  tex:[[`g(${TN0(T.G3.lo,1)})=${TN0(T.G3.glo,3)},\\quad g(${TN0(T.G3.hi,1)})=${TN0(T.G3.ghi,3)}`,`g(${fr(T.G3.lo,1)}) = ${fr(T.G3.glo,3)}, g(${fr(T.G3.hi,1)}) = ${fr(T.G3.ghi,3)}`]],
  pari:{...VF([
    [`${fr(T.G3.lo,1)} &lt; α &lt; ${fr(T.G3.hi,1)}`,true,`Oui : <i>g</i>(${fr(T.G3.lo,1)}) &lt; 0 &lt; <i>g</i>(${fr(T.G3.hi,1)}), et <i>g</i> est strictement croissante : α est entre ${fr(T.G3.lo,1)} et ${fr(T.G3.hi,1)}.`],
    [`${fr(T.G3.glo,3)} &lt; α &lt; ${fr(T.G3.ghi,3)}`,false,`Tu as encadré α par des valeurs de <i>g</i>. α est une abscisse : on l’encadre par des abscisses.`,`${fr(T.G3.glo,3)} et ${fr(T.G3.ghi,3)} sont des valeurs de <i>g</i>. α est une abscisse : entre quelles abscisses <i>g</i> change-t-elle de signe ?`],
    [`${T.G3.a} &lt; α &lt; ${fr(T.G3.lo,1)}`,false,`Tu as pris la moitié où le signe ne change pas : <i>g</i> est négative en ${T.G3.a} comme en ${fr(T.G3.lo,1)}.`,`<i>g</i>(${T.G3.a}) et <i>g</i>(${fr(T.G3.lo,1)}) sont tous deux négatifs. Où le signe change-t-il ?`],
    [`${fr(T.G3.hi,1)} &lt; α &lt; ${ent(T.G3.b)}`,false,`Tu as pris l’autre moitié où le signe ne change pas : <i>g</i> est positive en ${fr(T.G3.hi,1)} comme en ${T.G3.b}.`,`<i>g</i>(${fr(T.G3.hi,1)}) et <i>g</i>(${T.G3.b}) sont tous deux positifs. Où le signe change-t-il ?`]]),
    reveal:[{p:{c1:1},d:1300},{p:{bd:1},d:700},{p:{p5:1},d:500}],
    apres:{html:`<i>g</i>(${fr(T.G3.lo,1)}) &lt; 0 &lt; <i>g</i>(${fr(T.G3.hi,1)}), <i>g</i> continue et strictement croissante : ${fr(T.G3.lo,1)} &lt; α &lt; ${fr(T.G3.hi,1)}.<br>Bac 2020 (sciences expérimentales, session normale), problème, question 6 (0,5 point) : « Montrer que l’équation ${M('f(x)=0','f(x) = 0')} admet une solution unique ${M('\\alpha','α')} telle que ${M('2+\\ln 3<\\alpha<2+\\ln 4','2 + ln 3 < α < 2 + ln 4')} ».`}}},

/* ===== 7. retour à l'énigme ===== */
{cle:'retour-sentier',beat:7,scene:'courbe',set:Z('dif'),d:1,sujet:'le théorème appliqué à la différence des deux trajets',
  text:()=>['Deux questions restaient : pourquoi forcément ? Combien de fois ?',(r=>r===0?'Tu avais parié qu’il existe, quel que soit son rythme : voici pourquoi.':r===1?'Tu avais parié qu’il faudrait le même rythme : au curseur, les rythmes étaient tous différents. Voici pourquoi.':r===2?'Tu avais parié sur la chance : voici pourquoi il n’en faut pas.':'Voici pourquoi.')(ctx.rep('sentier-pari'))],
  deriv:[
    {tex:'d(t)=m(t)-n(t)',alt:'d(t) = m(t) − n(t)',r:'m(t) et n(t) : sa distance au village à l’heure t, le premier et le second jour.'},
    {tex:`d(${T.SENT.t0})=0-${T.SENT.km}<0\\quad\\text{et}\\quad d(${T.SENT.t1})=${T.SENT.km}-0>0`,alt:`d(${T.SENT.t0}) = 0 − ${T.SENT.km} < 0 et d(${T.SENT.t1}) = ${T.SENT.km} − 0 > 0`,r:`À ${T.SENT.t0} h, il part du village le premier jour, du refuge le second.`,p:{p1:1,p2:1},d:700},
    {tex:`d\\ \\text{continue sur}\\ [${T.SENT.t0}\\,;\\,${T.SENT.t1}]`,alt:`d est continue sur [${T.SENT.t0} ; ${T.SENT.t1}]`,r:'On ne se téléporte pas : m et n sont continues, leur différence aussi.'}],
  pari:{label:`La conclusion${NNB}?`,reveal:[{p:{c1:1,p1:1,p2:1},d:1400},{p:{z:1},d:500},{p:{c2:1,c3:1},d:1200,w:200},{p:{cx:1},d:600}],opts:[
    {t:`il existe <i>t</i> dans ]${T.SENT.t0} ; ${T.SENT.t1}[ tel que <i>d</i>(<i>t</i>) = 0 : à cette heure-là, <i>m</i>(<i>t</i>) = <i>n</i>(<i>t</i>)`,ok:true,fb:`Oui : 0 est entre <i>d</i>(${T.SENT.t0}) et <i>d</i>(${T.SENT.t1}), et <i>d</i> est continue sur [${T.SENT.t0} ; ${T.SENT.t1}]. C’est le théorème des valeurs intermédiaires.`},
    {t:`il existe <i>t</i> tel que <i>m</i>(<i>t</i>) = <i>n</i>(<i>t</i>) = ${T.SENT.km/2} : ils se croisent à mi-chemin`,indice:'Le théorème donne-t-il la valeur de <i>m</i>(<i>t</i>), ou seulement l’existence de <i>t</i> ?',fb:'Le théorème dit qu’un instant existe, pas à quel endroit ils se croisent : regarde la révélation.'},
    {t:`il existe <i>t</i> dans ]${ent(T.D_PAS.a)} ; ${ent(T.D_PAS.b)}[, entre <i>d</i>(${T.SENT.t0}) et <i>d</i>(${T.SENT.t1}), tel que <i>d</i>(<i>t</i>) = 0`,indice:`Sur quel axe lit-on ${ent(T.D_PAS.a)} et ${ent(T.D_PAS.b)} : celui des heures, ou celui de <i>d</i> ?`,fb:`${ent(T.D_PAS.a)} et ${ent(T.D_PAS.b)} sont des valeurs de <i>d</i>, pas des heures. 0 est entre <i>d</i>(${T.SENT.t0}) et <i>d</i>(${T.SENT.t1}) ; <i>t</i>, lui, est entre ${T.SENT.t0} et ${T.SENT.t1}.`}],
    apres:{html:`<b>Quel que soit son rythme : un instant où il est au même endroit les deux jours.</b>`}}},
{cle:'retour-combien',beat:7,scene:'courbe',set:Z('sentier',{c1:1,c2:1,cx:1,lect:1}),d:1,sujet:'combien de fois les deux trajets se croisent',
  text:['Un instant existe.',{t:'Il n’y en a qu’un…',fort:true}],
  pari:{...BET([
    ['toujours, quoi qu’il fasse en route','Regarde : un demi-tour suffit à en faire trois.'],
    ['s’il avance sans cesse les deux jours','Oui : si <i>m</i> croît et <i>n</i> décroît, <i>d</i> = <i>m</i> − <i>n</i> est strictement croissante : un seul instant.',1],
    ['s’il ne fait aucune pause en route','Le demi-tour se fait sans pause, et donne trois instants : ce qui compte, c’est d’avancer sans cesse.']]),
    reveal:[{p:{cx:0,lect:0},d:300},{p:{dt:1},d:1600},{p:{lab:1},d:300},{p:{cx:1},d:600}],
    apres:{html:`Un demi-tour, sans aucune pause : trois instants. S’il avance sans cesse les deux jours, <i>m</i> croît et <i>n</i> décroît, donc <i>d</i> = <i>m</i> − <i>n</i> est strictement croissante : un seul instant. <b>Le théorème donne au moins un ; la stricte monotonie, au plus un.</b>`}}},

/* ===== 8. au bac ===== */
{cle:'bac',beat:8,scene:'courbe',set:Z('bac21e'),d:1,sujet:'le premier geste devant « montrer qu’une équation admet une solution »',
  text:['Sciences expérimentales, 2021.',{t:'Quel est le premier geste ?',fort:true}],
  html:ENO21,
  pari:{...VF([
    [`poser <i>h</i>(${x_}) = ${ZH} + e<sup>${x_}</sup> + 4${x_}, puis justifier la continuité de <i>h</i>`,true,`Oui : on ramène l’équation à <i>h</i>(${x_}) = 0, puis on vérifie les hypothèses du théorème.`],
    [`poser <i>t</i> = e<sup>${x_}</sup>, puis résoudre en <i>t</i> l’équation <i>t</i>² + <i>t</i> + 4${x_} = 0`,false,`Tu as cherché la solution elle-même. La question demande qu’il en existe une, et le 4${x_} ne s’écrit pas avec <i>t</i>.`,`La question demande une solution, pas sa valeur. Et 4${x_} ne s’écrit pas avec <i>t</i>.`],
    [`calculer <i>h</i>(−1) et <i>h</i>(0) : des signes contraires suffisent`,false,`Tu as oublié la continuité. Des signes contraires ne suffisent pas : la fonction qui saute avait les mêmes signes.`,'Des signes contraires suffisent-ils ? Repense à la fonction qui saute.']]),
    apres:{html:`On ramène l’équation à <i>h</i>(${x_}) = 0, puis on vérifie les hypothèses du théorème.`}}},
{cle:'bac-calc',beat:8,scene:'courbe',sujet:'les signes de h aux bornes',
  text:['Voici le début de la copie.'],
  deriv:[{tex:'h(x)=e^{2x}+e^x+4x',alt:'h(x) = e^{2x} + e^x + 4x',r:'On pose h : l’équation s’écrit h(x) = 0.'},
    {tex:'h\\ \\text{continue sur}\\ [-1,0]',alt:'h est continue sur [−1, 0]',r:'x ↦ e<sup>2x</sup> (composée de x ↦ 2x et de exp) et x ↦ e<sup>x</sup> sont continues, x ↦ 4x aussi ; une somme de fonctions continues est continue.'}],
  pari:{label:`La ligne suivante${NNB}?`,reveal:[{p:{c1:1},d:1400},{p:{p1:1},d:700}],opts:[
    {t:M('h(-1)=e^{-2}+e^{-1}-4','h(−1) = e^{−2} + e^{−1} − 4'),ok:true,fb:`Oui : e<sup>−2</sup> &lt; 1 et e<sup>−1</sup> &lt; 1, donc <i>h</i>(−1) &lt; 1 + 1 − 4 = −2 &lt; 0.`},
    {t:M('h(-1)=e^{-2}+e^{-1}+4','h(−1) = e^{−2} + e^{−1} + 4'),indice:`4${x_} en ${x_} = −1 vaut combien ?`,fb:`Tu as perdu un signe : 4${x_} en ${x_} = −1 vaut −4, pas +4.`},
    {t:M('h(-1)=e^{2}+e-4','h(−1) = e² + e − 4'),indice:`e<sup>2${x_}</sup> en ${x_} = −1, c’est e à quelle puissance ?`,fb:`Tu as lu e<sup>−2</sup> comme e<sup>2</sup> : un exposant négatif donne un inverse, e<sup>−2</sup> = 1/e² &lt; 1.`}],
    apres:{tex:[['h(0)=1+1+0=2>0','h(0) = 1 + 1 + 0 = 2 > 0'],['h(-1)<0<h(0),\\ h\\ \\text{continue sur}\\ [-1,0]','h(−1) < 0 < h(0), h continue sur [−1, 0]']],
      html:`e⁰ = 1. D’après le théorème des valeurs intermédiaires (TVI), l’équation admet au moins une solution dans [−1, 0]. Barème de la question 2 : 0,5 point (barème imprimé du sujet).`}}},
{cle:'bac-2',beat:8,scene:'courbe',set:Z('bac24'),d:1,sujet:'le signe de f au bord gauche',
  text:[{t:`Quelle est la ligne de ${f_}(−1) ?`,fort:true}],
  deriv:[{tex:'f\\ \\text{continue sur}\\ [-1,0]',alt:'f est continue sur [−1, 0]'}],
  html:ENO24,
  pari:{...VF([
    [M('f(-1)=-\\ln(1+e^{-1})<0','f(−1) = −ln(1 + e^{−1}) < 0')+', <span style="white-space:nowrap">car 1 + e<sup>−1</sup> &gt; 1</span>',true,`Oui : ${f_}(−1) = −1 + 1 − ln(e<sup>−1</sup> + 1) = −ln(1 + e<sup>−1</sup>), négatif car 1 + e<sup>−1</sup> &gt; 1.`],
    [M('f(-1)=-\\ln(1+e)<0','f(−1) = −ln(1 + e) < 0')+', <span style="white-space:nowrap">car 1 + e &gt; 1</span>',false,`Tu as lu e<sup>−1</sup> comme e : e<sup>−1</sup> = 1/e. Ici ${f_}(−1) = −1 + 1 − ln(e<sup>−1</sup> + 1) = −ln(1 + e<sup>−1</sup>).`,`Que vaut eˣ pour x = −1 : e, ou 1/e ?`],
    [M('f(-1)=-\\ln(1+e^{-1})>0','f(−1) = −ln(1 + e^{−1}) > 0')+', <span style="white-space:nowrap">car 1 + e<sup>−1</sup> &gt; 0</span>',false,`Tu as lu ln <i>u</i> &gt; 0 pour <i>u</i> &gt; 0. Le logarithme est positif quand <i>u</i> &gt; 1 : ici ln(1 + e<sup>−1</sup>) &gt; 0, donc son opposé est négatif.`,`ln <i>u</i> est positif pour quels <i>u</i> : ceux qui dépassent 0, ou ceux qui dépassent 1 ?`]]),
    apres:{tex:[[`f(0)=1-\\ln 1=${T.B24.f0}>0`,`f(0) = 1 − ln 1 = ${T.B24.f0} > 0`]],html:`La ligne 3 est donnée : ${f_}(0) &gt; 0.`}}},
{cle:'bac-2-mono',beat:8,scene:'courbe',sujet:'la monotonie sur l’intervalle, lue sur le tableau',
  text:['Les trois premières lignes sont écrites. Le tableau de 3-b reste sous les yeux.'],
  deriv:[{tex:'f\\ \\text{continue sur}\\ [-1,0]',alt:'f est continue sur [−1, 0]',r:'Donnée.'},{tex:`f(-1)=-\\ln(1+e^{-1})<0`,alt:'f(−1) = −ln(1 + e^{−1}) < 0',r:'Car 1 + e⁻¹ > 1.'},{tex:'f(0)=1-\\ln 1=1>0',alt:'f(0) = 1 − ln 1 = 1 > 0',r:'ln 1 = 0.'}],
  html:ENO24c,
  pari:{label:`La ligne de la monotonie${NNB}?`,opts:[
    {t:`${f_} est strictement croissante sur ]−∞, 1] (3-b), donc sur [−1, 0]`,ok:true,fb:`Oui : 3-b donne ${f_}′ &gt; 0 sur ]−∞, 1[ et ${f_}′(1) = 0, donc ${f_} strictement croissante sur ]−∞, 1], et [−1, 0] ⊂ ]−∞, 1].`},
    {t:`${f_} est strictement croissante sur ℝ, donc sur [−1, 0]`,indice:`Relis le tableau de 3-b : que fait ${f_} après 1 ?`,fb:`Tu as lu la monotonie sur tout l’ensemble de définition. Après 1, ${f_} décroît : elle n’est pas strictement croissante sur ℝ.`},
    {t:`${f_}′ ne s’annule pas sur ℝ, donc ${f_} est strictement croissante sur [−1, 0]`,indice:`Que vaut ${f_}′(1) dans le tableau ? Et 1 est-il dans [−1, 0] ?`,fb:`Tu as affirmé que ${f_}′ ne s’annule jamais : ${f_}′(1) = 0. Ce zéro est hors de [−1, 0], et c’est le signe de ${f_}′ sur [−1, 0] qui compte.`}],
    apres:{html:`3-b : ${f_}′(x) &gt; 0 sur ]−∞, 1[ et ${f_}′(1) = 0 ; ${f_} est strictement croissante sur ]−∞, 1], et [−1, 0] ⊂ ]−∞, 1].`}}},
{cle:'bac-2-fin',beat:8,scene:'courbe',sujet:'conclure sur l’intervalle demandé',
  text:['Les quatre premières lignes sont écrites. Il reste à conclure.'],
  deriv:[{tex:'f\\ \\text{continue sur}\\ [-1,0]',alt:'f est continue sur [−1, 0]',r:'Donnée.'},{tex:`f(-1)<0`,alt:'f(−1) < 0',r:'Car 1 + e⁻¹ > 1.'},{tex:'f(0)=1>0',alt:'f(0) = 1 > 0',r:'ln 1 = 0.'},{tex:'f\\ \\text{strictement croissante sur}\\ [-1,0]',alt:'f est strictement croissante sur [−1, 0]',r:'3-b : ]−∞, 1] contient [−1, 0].'}],
  html:ENO24c,
  pari:{label:`La conclusion${NNB}?`,reveal:[{p:{c1:1},d:1400},{p:{p1:1},d:600}],opts:[
    {t:`${f_}(−1) ≠ 0 et ${f_}(0) ≠ 0 : la solution unique α est dans ]−1, 0[`,ok:true,fb:`Oui : ${f_} est continue et strictement croissante, ${f_}(−1) &lt; 0 &lt; ${f_}(0) : une solution unique, qui n’est ni −1 ni 0. Barème : 3-c, 0,75 point (barème imprimé du sujet).`},
    {t:`${f_} continue et strictement croissante : α est dans [−1, 0], sans pouvoir exclure −1 ni 0`,indice:`La question demande ]−1, 0[. Que disent les lignes 2 et 3 de ${f_}(−1) et de ${f_}(0) ?`,fb:`Tu as conclu pour [−1, 0] sans exclure les bornes ; la question demande ]−1, 0[. Les lignes 2 et 3 donnent ${f_}(−1) ≠ 0 et ${f_}(0) ≠ 0 : α n’est pas une borne.`},
    {t:`${f_}(−1) ≠ 0 et ${f_}(0) ≠ 0 : la solution unique est α = ${fracTxt((-1+0)/2)}, milieu de ]−1, 0[`,indice:'Le théorème dit-il où se trouve α dans l’intervalle ?',fb:`Le théorème donne l’existence, pas la place : le milieu n’est pas la solution, ${f_}(${fracTxt((-1+0)/2)}) n’est pas nul.`}],
    apres:{html:'Une solution unique dans ]−1, 0[ : la question 3-c est démontrée.'}}},

{cle:'bac-redige',beat:8,scene:'courbe',set:Z('sm24'),d:1,
  text:['Une question neuve, à rédiger seul : un sujet de la filière SM, 2024, session normale, exercice 1. Ta leçon suffit pour y répondre.'],
  html:()=>ENONCE([`Soit ${M('f','f')} la fonction numérique définie sur l’intervalle ${M('[1,+\\infty[','[1, +∞[')} par : ${M('f(1)=\\dfrac12','f(1) = 1/2')} et pour tout ${M('x\\in\\,]1,+\\infty[','x ∈ ]1, +∞[')}, ${M('f(x)=\\dfrac{\\ln(x)}{x^2-1}','f(x) = ln(x)/(x² − 1)')}`,
    `7. (0,5) Montrer que l’équation ${M('f(x)=x-1','f(x) = x − 1')} admet une unique solution ${M('a','a')} dans ${M(']1,2[',']1, 2[')}.`])
    +`<p>On a trouvé avant : ${f_} est continue sur ${M('[1,+\\infty[','[1, +∞[')}, dérivable sur ${M(']1,+\\infty[',']1, +∞[')}, et ${M("-\\dfrac12\\le f'(x)\\le0",'−1/2 ≤ f′(x) ≤ 0')} sur ${M(']1,+\\infty[',']1, +∞[')}. Rappel : ln 2 ≈ 0,69.</p>`,
  redige:{sur:0.5,p:{c1:1,l1:1,p1:1},consigne:'Prends une feuille. Rédige l’existence et l’unicité, comme au bac. Ensuite, on compare.',
    indices:['Ramène l’équation à la forme « une fonction égale 0 ».',`Pour la fonction que tu as posée : sa continuité, le signe de sa dérivée, puis ses valeurs en 1 et en 2.`],
    lignes:[
      {t:`J’ai posé ${M('h(x)=f(x)-x+1','h(x) = f(x) − x + 1')} et dit que ${I('h')} est continue sur [1, 2].`,p:0.125},
      {t:`J’ai justifié la stricte monotonie : ${M("h'(x)=f'(x)-1\\le-1<0",'h′(x) = f′(x) − 1 ≤ −1 < 0')} sur ]1, 2[, donc ${I('h')} est strictement décroissante sur [1, 2].`,p:0.125},
      {t:`J’ai calculé les bornes : ${nwt(`${I('h')}(1) = 1/2 &gt; 0`)} et ${nwt(`${I('h')}(2) = (ln 2)/3 − 1 &lt; 0`)}.`,p:0.125},
      {t:`J’ai conclu avec le théorème des valeurs intermédiaires et la stricte monotonie : une unique solution ${I('a')}, dans ]1, 2[ car ${I('h')}(1) et ${I('h')}(2) ne sont pas nuls.`,p:0.125}],
    note:`Autre écriture juste : ${f_} décroissante et ${x_} ↦ −${x_} + 1 strictement décroissante, donc leur somme ${I('h')} l’est aussi. Poser ${x_} − 1 − ${f_}(${x_}) est juste aussi : tous les signes sont alors inversés. Le sujet compte 0,5 point pour cette question. Le partage ligne par ligne est le nôtre.`}},

/* ===== 9. SM : la dichotomie ===== */
{cle:'dicho-moitie',beat:9,scene:'courbe',set:Z('p3',{p1:1,p2:1,p3:1,n:1}),d:1,sujet:'couper en deux et garder la moitié où le signe change',
  text:['Filière SM. En PC et SVT, ce n’est pas à ton programme.',`<i>p</i> est continue et strictement croissante sur ${iv(T.P3.a,T.P3.b)}, <i>p</i>(${T.P3.a}) &lt; 0 &lt; <i>p</i>(${T.P3.b}). Pour approcher α, coupe ${iv(T.P3.a,T.P3.b)} en deux : <i>p</i>(${fr(T.DICHO[1].m,1)}) = ${fr(T.DICHO[1].pm,3)}.`,{t:'Que faire ?',fort:true}],
  html:()=>`<button type="button" class="ctl-btn alt saut" data-aller="q1">Passer à la suite →</button>`,
  pari:{...VF([
    [`on garde ${iv(fr(T.DICHO[1].a,1),ent(T.DICHO[1].b))}`,true,`Oui : <i>p</i>(${fr(T.DICHO[1].m,1)}) &lt; 0 &lt; <i>p</i>(${T.P3.b}) : le signe change entre ${fr(T.DICHO[1].m,1)} et ${T.P3.b}.`],
    [`on garde ${iv(T.P3.a,fr(T.DICHO[1].m,1))}`,false,`Tu as gardé la moitié où le signe ne change pas : <i>p</i> est négative en ${T.P3.a} comme en ${fr(T.DICHO[1].m,1)}.`,`<i>p</i>(${T.P3.a}) et <i>p</i>(${fr(T.DICHO[1].m,1)}) sont négatifs tous les deux. Où le signe change-t-il ?`],
    [`on s’arrête : α ≈ ${fr(T.DICHO[1].m,1)}`,false,`Tu as pris le milieu pour α. ${fr(T.DICHO[1].m,1)} est le milieu, pas la solution : <i>p</i>(${fr(T.DICHO[1].m,1)}) n’est pas nul.`,`${fr(T.DICHO[1].m,1)} est le milieu, pas α : <i>p</i>(${fr(T.DICHO[1].m,1)}) ≠ 0.`]]),
    reveal:[{p:{c1:1},d:1200},{p:{bd:1},d:800}],
    apres:{html:'On garde la moitié où le signe change, et l’on recommence : c’est la méthode de [[dichotomie|dichotomie]].'}}},
{cle:'dicho-curseur',beat:9,scene:'courbe',set:Z('p3',{c1:1,bd:1,pm:1,cur:1,n:1,zn:1}),d:1,ctl:'n',need:()=>!!(S.nOk||S.nMontre),needLabel:'Pousse jusqu’à l’étape 7',sujet:'la largeur divisée par 2 à chaque coupe',
  text:['Fais glisser l’étape <i>n</i> : à chaque coupe, on garde la moitié où le signe change.',`Pousse jusqu’à une largeur inférieure à ${fr(T.SEUIL_DICHO,2)}.`]},
{cle:'dicho-etapes',beat:9,scene:'courbe',set:Z('p3',{c1:1,bd:1,pm:1,cur:1,n:T.N_DICHO,zn:T.N_DICHO}),d:1,sujet:'combien de coupes pour une précision donnée',
  text:[{t:`Sur ${iv(T.ETAPES.a,T.ETAPES.b)}, combien de coupes faut-il pour une largeur au plus égale à ${fr(T.SEUIL_DICHO,2)} ?`,fort:true}],
  pari:{...VF([
    [ent(T.ETAPES.rep),true,`Oui : ${T.ETAPES.w}/2<sup>${T.ETAPES.rep}</sup> ≈ ${fr(T.ETAPES.w/2**T.ETAPES.rep,4)} ≤ ${fr(T.SEUIL_DICHO,2)}, alors que ${T.ETAPES.w}/2<sup>${T.ETAPES.rep-1}</sup> ≈ ${fr(T.ETAPES.w/2**(T.ETAPES.rep-1),4)} est trop large.`],
    [ent(T.ETAPES.faux),false,`Tu as compté la largeur de départ 1. Elle vaut ${T.ETAPES.b} − ${T.ETAPES.a} = ${T.ETAPES.w}.`,'Quelle est la largeur de l’intervalle de départ ?'],
    [ent(T.ETAPES.petit),false,`Tu as compté une coupe par décimale. Une coupe divise la largeur par 2, pas par 10.`,'Par quel nombre une coupe divise-t-elle la largeur ?']]),
    apres:{tex:[[`\\dfrac{${T.ETAPES.w}}{2^{${T.ETAPES.rep-1}}}\\approx${TN0(T.ETAPES.w/2**(T.ETAPES.rep-1),4)}>${TN0(T.SEUIL_DICHO,2)}`,`${T.ETAPES.w}/2^${T.ETAPES.rep-1} ≈ ${fr(T.ETAPES.w/2**(T.ETAPES.rep-1),4)} > ${fr(T.SEUIL_DICHO,2)}`],[`\\dfrac{${T.ETAPES.w}}{2^{${T.ETAPES.rep}}}\\approx${TN0(T.ETAPES.w/2**T.ETAPES.rep,4)}\\le${TN0(T.SEUIL_DICHO,2)}`,`${T.ETAPES.w}/2^${T.ETAPES.rep} ≈ ${fr(T.ETAPES.w/2**T.ETAPES.rep,4)} ≤ ${fr(T.SEUIL_DICHO,2)}`]],html:`Une décimale de plus demande trois ou quatre coupes : 2³ = 8 &lt; 10 &lt; 16 = 2⁴.`}}},

/* ===== 10. bilan ===== */
{cle:'q1',beat:10,scene:'quiz',set:{qi:0,rv:0},sujet:'l’unicité demande la stricte monotonie',
  text:[`Trois copies fautives, pour finir. Une copie : « ${I('f')} est continue sur [${Q1.a} ; ${Q1.b}], ${I('f')}(${Q1.a}) = ${ent(Q1.fa)} et ${I('f')}(${Q1.b}) = ${ent(Q1.fb)}, donc ${I('f')}(${x_}) = 0 a une solution unique dans ]${Q1.a} ; ${Q1.b}[. »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`il faut que ${f_} soit strictement monotone sur [${Q1.a} ; ${Q1.b}]`,true,`Oui : des signes contraires et la continuité donnent au moins une solution. Pour une seule, il faut la stricte monotonie.`],
    [`il faut que ${f_} soit dérivable en tout point de [${Q1.a} ; ${Q1.b}]`,false,'Tu as ajouté une hypothèse inutile : le théorème n’exige pas la dérivabilité, et elle ne donne pas l’unicité (une courbe dérivable peut recouper l’axe). Pour une seule solution, il faut la stricte monotonie.','Une courbe dérivable peut-elle recouper l’axe plusieurs fois ?'],
    [`il faut aussi connaître ${f_}(${Q1.a+1}), pour situer la solution`,false,'Tu as cru qu’une valeur intérieure est nécessaire. Le théorème n’en demande pas : il donne l’existence sans la place.','Le théorème dit-il où est la solution ?']])}},
{cle:'q2',beat:10,scene:'quiz',set:{qi:1,rv:0},sujet:'écrire la continuité avant d’appliquer le théorème',
  text:[`Une copie : « ${I('f')}(${x_}) = ${x_}³ − 3${x_} + 1 ; ${I('f')}(${Q2.a}) = ${ent(Q2.fa)} &gt; 0 et ${I('f')}(${Q2.b}) = ${ent(Q2.fb)} &lt; 0, donc, d’après le théorème des valeurs intermédiaires (TVI), ${I('f')}(${x_}) = 0 a une solution dans ]${Q2.a} ; ${Q2.b}[. »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`elle ne dit pas que ${f_} est continue : le théorème l’exige`,true,`Oui : sans la continuité de ${f_} sur [${Q2.a} ; ${Q2.b}], le théorème ne s’applique pas.`],
    [`elle doit dire que ${f_} est strictement monotone : le théorème l’exige`,false,'Tu as demandé la stricte monotonie pour l’existence. Elle sert à l’unicité ; ce que la copie omet, c’est la continuité.','La stricte monotonie donne-t-elle l’existence, ou l’unicité ?'],
    [`elle doit donner la solution de ${f_}(${x_}) = 0, pas seulement l’existence`,false,'Tu as cherché la solution elle-même. Le théorème prouve qu’elle existe, et c’est ce qu’on demande.','La question demande-t-elle la valeur de la solution, ou son existence ?']]),
    apres:{html:`La conclusion est juste, mais la copie ne dit pas pourquoi le théorème s’applique : « <i>f</i> est continue sur [${Q2.a} ; ${Q2.b}] (polynôme) ». La fonction qui saute avait les mêmes signes.`}}},
{cle:'q3',beat:10,scene:'quiz',set:{qi:2,rv:0},sujet:'l’ordre des bornes de l’image',
  text:[`Une copie : « ${I('f')} est continue et strictement décroissante sur [${Q3.a} ; ${Q3.b}], ${I('f')}(${Q3.a}) = ${ent(Q3.fa)} et ${I('f')}(${Q3.b}) = ${ent(Q3.fb)}, donc ${I('f')}([${Q3.a} ; ${Q3.b}]) = [${ent(Q3.fa)} ; ${ent(Q3.fb)}]. »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`${f_} décroît : ${f_}([${Q3.a} ; ${Q3.b}]) = [${ent(Q3.fb)} ; ${ent(Q3.fa)}]`,true,`Oui : ${f_} décroît de ${ent(Q3.fa)} à ${ent(Q3.fb)} ; l’intervalle s’écrit du plus petit au plus grand.`],
    [`il faut chercher le minimum de ${f_} à l’intérieur de [${Q3.a} ; ${Q3.b}]`,false,`Tu as cherché un extremum à l’intérieur. Sur un intervalle où ${f_} est strictement monotone, le minimum et le maximum sont aux bornes ; ce qui manque à la copie, c’est l’ordre : ${f_} décroît, donc ${f_}(${Q3.b}) d’abord.`,`${f_} est strictement décroissante : où sont son plus grand et son plus petit nombre ?`],
    [`il faut ]${ent(Q3.fb)} ; ${ent(Q3.fa)}[ : les bornes ne sont pas prises`,false,`Tu as exclu les bornes. ${f_}(${Q3.a}) et ${f_}(${Q3.b}) sont des valeurs prises : les crochets se ferment.`,`${f_}(${Q3.a}) = ${ent(Q3.fa)} : la valeur ${ent(Q3.fa)} est-elle prise ?`]])}},
{cle:'fin',beat:10,scene:'end',set:{n:0},seq:[{p:{n:7},d:3600,w:300}],
  text:['Fin de la leçon « Le théorème des valeurs intermédiaires ».'],html:()=>profileHTML()}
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
  'continue-intervalle':{t:'continue sur un intervalle',d:'<i>f</i> est continue sur un intervalle <i>I</i> quand elle est continue en chaque point de <i>I</i>. Sa courbe se trace alors sans lever le crayon : c’est une image, pas la définition.'},
  tvi:{t:'théorème des valeurs intermédiaires',d:'Si <i>f</i> est continue sur [<i>a</i> ; <i>b</i>] et si <i>k</i> est entre <i>f</i>(<i>a</i>) et <i>f</i>(<i>b</i>), l’équation <i>f</i>(<i>x</i>) = <i>k</i> a au moins une solution dans [<i>a</i> ; <i>b</i>]. Il donne l’existence, pas le nombre de solutions ni leur place.'},
  image:{t:'image d’un intervalle',d:'L’image d’un intervalle <i>I</i> par <i>f</i>, notée <i>f</i>(<i>I</i>), est l’ensemble des valeurs <i>f</i>(<i>x</i>) pour <i>x</i> dans <i>I</i>.'},
  bijection:{t:'bijection (filière SM)',d:'Une fonction <i>f</i> est une bijection de <i>I</i> sur <i>J</i> quand chaque valeur de <i>J</i> est prise une fois, et une seule, par un <i>x</i> de <i>I</i>. C’est le cas quand <i>f</i> est continue et strictement monotone sur <i>I</i>, et que <i>J</i> = <i>f</i>(<i>I</i>).'},
  dichotomie:{t:'dichotomie (filière SM)',d:'Une méthode pour encadrer une solution de <i>f</i>(<i>x</i>) = 0 : on coupe l’intervalle en deux, on garde la moitié où le signe de <i>f</i> change, et l’on recommence. Après <i>n</i> coupes, la largeur est celle du départ divisée par 2<sup><i>n</i></sup>.'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q=[['q1','l’unicité demande la stricte monotonie','exercice 2'],['q2','la continuité à écrire','exercice 1'],['q3','l’ordre des bornes de l’image','exercice 3']];
  const res=Q.map(([k])=>ctx.juste(k));
  const {phrase}=ctx.bilan();
  const r=k=>ctx.rep(k),paris=[];
  if(r('sentier-pari')!=null)paris.push(r('sentier-pari')===0?'tu avais vu que les deux trajets se croisent toujours':'le croisement des deux trajets t’a surpris');
  if(r('saut')!=null)paris.push(r('saut')===2?'tu avais vu qu’une fonction peut sauter par-dessus 0':'la fonction qui saute t’a surpris');
  if(r('bolzano')!=null)paris.push(r('bolzano')===1?'tu avais lu « au moins une racine »':'« au moins une » t’a surpris');
  if(r('retour-combien')!=null)paris.push(r('retour-combien')===1?'tu avais vu qu’il faut avancer sans cesse':'le demi-tour t’a surpris');
  const ligne=`${phrase}${paris.length?` Tes paris : ${paris.join(' ; ')}.`:''}`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${Q[i][1]} : ${Q[i][2]}</li>`).join('')
    +'<li>· l’existence : exercice 1</li><li>· l’unicité, sur un tableau ou sans : exercice 2</li><li>· l’image d’un intervalle : exercice 3</li><li>· le signe et l’encadrement de α : exercice 4</li><li>· f(x) = x et f(x) = λ : exercice 5</li><li>· en SM, la dichotomie : exercice 6</li>';
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/tvi/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- contrôles par étape ---------- */
const resetS=()=>{S.rVus=[T.CRANS_R.indexOf(T.R_PARI)];S.rOk=false;S.rMontre=false;S.rAnim=false;S.rEssais=0;S.rDispo=false;S.nOk=false;S.nMontre=false;S.nAnim=false;S.nEssais=0;S.nDispo=false;};
resetS();
let minuteurR=null,minuteurN=null;
let boucle=0;
const CTL={
  // r : le rythme du second jour, à trois crans ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend les trois crans
  r:{html:()=>`<div class="ctl"><label class="sl"><span>Rythme du second jour : <output id="orr"></output></span><input id="rr" type="range" min="0" max="${T.CRANS_R.length-1}" step="1" value="${T.CRANS_R.indexOf(T.R_PARI)}"></label></div><p class="ctl-note" id="rfb"></p><button type="button" class="ctl-btn alt${S.rDispo&&!S.rOk&&!S.rMontre&&!S.rAnim?'':' tv-cache'}" id="rmontre"${S.rMontre||S.rOk||S.rAnim?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.courbe,rr=$('#rr'),bt=$('#rmontre');
      const dispo=()=>{if(S.rOk||S.rMontre)return;S.rDispo=true;const b=$('#rmontre');if(b)b.classList.remove('tv-cache');};
      const pose=i=>{sc.p.r=T.CRANS_R[i];sc.p.cx=1;sc.p.lect=1;sc.p.cur=1;sc.render();};
      const sync=()=>{if(!$('#orr'))return;const i=+rr.value;$('#orr').textContent=T.R_TXT[i];
        if(!S.rVus.includes(i))S.rVus.push(i);
        if(S.rVus.length>=T.CRANS_R.length&&!S.rOk&&!S.rMontre&&!S.rAnim){S.rOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();}
        $('#rfb').innerHTML=ty(S.rOk||S.rMontre?'<b>Quel que soit son rythme, les deux courbes se croisent.</b>':S.rAnim?'Voici chaque rythme, l’un après l’autre.':`Il reste ${T.CRANS_R.length-S.rVus.length} rythme${T.CRANS_R.length-S.rVus.length>1?'s':''} à essayer.`);};
      rr.addEventListener('input',()=>{ctx.stop();pose(+rr.value);sync();});
      rr.addEventListener('change',()=>{if(S.rOk||S.rMontre)return;S.rEssais++;if(S.rEssais>=2)dispo();});
      bt.addEventListener('click',()=>{if(S.rOk||S.rMontre||S.rAnim)return;S.rAnim=true;bt.disabled=true;bt.hidden=true;ctx.stop();
        const mon=++boucle;(async()=>{for(let i=0;i<T.CRANS_R.length;i++){if(mon!==boucle||!$('#rr')){S.rAnim=false;return;}if(S.rVus.includes(i)&&i===+rr.value)continue;rr.value=i;pose(i);sync();await ctx.wait(900);}if(mon!==boucle||!$('#rr')){S.rAnim=false;return;}S.rMontre=true;S.rAnim=false;sync();ctx.majNav();})();});
      pose(+rr.value);sync();
      clearTimeout(minuteurR);minuteurR=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='sentier-curseur')dispo();},20000);}},
  // n : l'étape de la dichotomie, de 1 à 7 ; l'étape attend n = 7
  n:{html:()=>`<div class="ctl"><label class="sl"><span>Étape <i>n</i> = <output id="on"></output></span><input id="rn" type="range" min="1" max="${T.N_DICHO}" step="1" value="1"></label></div><p class="ctl-note" id="nfb"></p><button type="button" class="ctl-btn alt${S.nDispo&&!S.nOk&&!S.nMontre&&!S.nAnim?'':' tv-cache'}" id="nmontre"${S.nMontre||S.nOk||S.nAnim?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.courbe,rn=$('#rn'),bt=$('#nmontre');
      const dispo=()=>{if(S.nOk||S.nMontre)return;S.nDispo=true;const b=$('#nmontre');if(b)b.classList.remove('tv-cache');};
      const pose=n=>{sc.p.n=n;sc.p.zn=n;sc.p.pm=1;sc.p.cur=1;sc.render();};
      const sync=()=>{if(!$('#on'))return;const n=+rn.value,D=T.DICHO[n];$('#on').textContent=n;
        if(n>=T.N_DICHO&&!S.nOk&&!S.nMontre&&!S.nAnim){S.nOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();}
        $('#nfb').innerHTML=ty(n>=T.N_DICHO?`<b>Chaque coupe divise la largeur par 2.</b> Après ${n} coupes : ${fr(D.a,4)} &lt; α &lt; ${fr(D.b,4)}, largeur ${fr(T.dichoLarg(n),4)}.`:`Largeur ${fr(T.dichoLarg(n),4)} : encore trop large. Fais glisser vers la droite.`);};
      rn.addEventListener('input',()=>{ctx.stop();pose(+rn.value);sync();});
      rn.addEventListener('change',()=>{if(S.nOk||S.nMontre)return;S.nEssais++;if(S.nEssais>=2)dispo();});
      bt.addEventListener('click',()=>{if(S.nOk||S.nMontre||S.nAnim)return;S.nAnim=true;bt.disabled=true;bt.hidden=true;ctx.stop();
        const mon=++boucle;(async()=>{for(let n=+rn.value;n<=T.N_DICHO;n++){if(mon!==boucle||!$('#rn')){S.nAnim=false;return;}rn.value=n;pose(n);sync();await ctx.wait(700);}if(mon!==boucle||!$('#rn')){S.nAnim=false;return;}S.nMontre=true;S.nAnim=false;sync();ctx.majNav();})();});
      pose(+rn.value);sync();
      clearTimeout(minuteurN);minuteurN=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='dicho-curseur')dispo();},20000);}},
};
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);
return {BEATS,STEPS,CTL,mots,profileHTML,autrement:AUTREMENT,
  reset(){resetS();},
  plain:s=>s.replace(/\+∞/g,' plus l’infini').replace(/−∞/g,' moins l’infini').replace(/≤/g,' inférieur ou égal à ').replace(/≥/g,' supérieur ou égal à ').replace(/≠/g,' différent de ').replace(/⟹/g,' donc ').replace(/φ/g,' phi ').replace(/α/g,' alpha '),
  demonter(){boucle++;clearTimeout(minuteurR);clearTimeout(minuteurN);root.removeEventListener('click',surSaut);}};
});
}
// un nombre pour KaTeX : 0{,}5 ; -0{,}8
function TN0(x,d=1){return T.TN(x,d);}
