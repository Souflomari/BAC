/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La fonction logarithme népérien : étude et limites », séance 2 du logarithme (format v3).
 * Plan d'auteur : docs/refonte/specs/ln-fonction.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties : l'énigme (la feuille, et la distance où ln atteint 25 cm), ce qu'il faut savoir (la pente de ln),
 * aux deux bouts (les limites en +∞ et en 0⁺), près de 1 (la tangente, ln x ≤ x − 1, ln(1 + x)/x, Mercator),
 * très loin (les croissances comparées, la branche parabolique, le rappel du milieu), le retour à l'énigme,
 * ln d'une fonction, une étude complète (ln x / x), deux extraits du bac (2021 et 2023), le logarithme
 * décimal (proposé en SM), le bilan.
 *
 * Les scènes vivent dans ln-fonction-scenes-{a,b,c}.js, les outils et les nombres dans ln-fonction-outils.js ; le
 * déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur calculée
 * n'est tapée à la main : elle sort d'un calcul de ln-fonction-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./ln-fonction-autrement";
import * as T from "./ln-fonction-outils";
import { scenesA } from "./ln-fonction-scenes-a";
import { scenesB } from "./ln-fonction-scenes-b";
import { scenesC } from "./ln-fonction-scenes-c";

const { fr, ent, M, outilsScene } = T;
const NNB = " ";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,S}=ctx;
const $=ctx.$;
const O=T.exposantsTel(outilsScene(ctx));
const {ty}=O;

const I=x=>`<i>${x}</i>`;
const x_=I('x'),f_=I('f'),g_=I('g'),X_=I('X'),t_=I('t'),u_=I('u');
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
// un texte de scène (…^{16}) dit dans le panneau : l'exposant devient un <sup>
const supTxt=s=>String(s).replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>');
// ce que la scène `etude` montre au début de chaque étape : tout est redit, rien n'est hérité de la figure d'avant
const Z=(f,o={})=>({f,tt:'t',cb:0,cb2:0,lo:T.LO_DEBUT,zm:0,tan:0,pt:0,asy:0,asy2:0,ec:0,sec:0,h:T.H_DEBUT,lect:0,note:0,fl:0,fm:0,dr:0,rv:0,...o});
// ce que la scène `course` montre
const ZC=(o={})=>({mode:'feuille',h:0,pt:0,lect:0,lx:T.LX_DEBUT,col:0,...o});
const MD=(tex,alt)=>`<div class="formula"><span class="m" data-display="1" data-tex="${String(tex).replace(/"/g,'&quot;')}">${alt}</span></div>`;

// le bilan : trois copies fautives
const COPIES=[
  {tag:'Copie 1 sur 3',copie:['« ln *x* et *x* tendent vers +∞,','donc lim ln *x* / *x* = 1. »'],lignes:['∞/∞ est une forme indéterminée','la limite vaut 0 : *x* l’emporte sur ln *x*']},
  {tag:'Copie 2 sur 3',copie:[`« (ln(${T.Q2.a}*x* + ${T.Q2.b}))′ = 1/(${T.Q2.a}*x* + ${T.Q2.b}). »`],lignes:[`il manque *u*′, la dérivée de *u* = ${T.Q2.a}*x* + ${T.Q2.b}`,`(ln *u*)′ = *u*′/*u* = ${T.Q2.a}/(${T.Q2.a}*x* + ${T.Q2.b})`]},
  {tag:'Copie 3 sur 3',copie:['« lim (ln *x*)/*x* = 0 en 0⁺,','par croissance comparée. »'],lignes:['pas de forme indéterminée : ln *x* → −∞ et 1/*x* → +∞','le produit tend vers −∞']},
];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,COPIES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Aux deux bouts',court:'Bornes'},{name:'Près de 1',court:'Près'},{name:'Très loin',court:'Loin'},{name:'Retour à l’énigme',court:'Retour'},{name:'ln d’une fonction',court:'ln u'},{name:'Une étude complète',court:'Étude'},{name:'Au bac',court:'Au bac'},{name:'Le logarithme décimal',court:'log'},{name:'Bilan',court:'Bilan'}
];
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
const PARI_NOTE='Pari noté. Regarde.';
// l'énoncé d'un sujet, cité mot pour mot
const ENONCE=ls=>`<div class="lf-copie lf-sujet">${ls.map(l=>`<p>${l}</p>`).join('')}</div>`;
const lim0=`\\lim_{x\\to0^{+}}`,limI=`\\lim_{x\\to+\\infty}`;
const ENO21=q=>()=>ENONCE([`Soit la fonction ${M('f','f')} définie sur ${M('[0,+\\infty[','[0, +∞[')} par : ${M('f(0)=0','f(0) = 0')} et ${M('f(x)=2x\\ln x-2x','f(x) = 2x ln x − 2x')} si ${M('x>0','x > 0')}`,...q]);
const Q21={
  '1':[`1. (0,5) Montrer que ${M('f','f')} est continue à droite au point ${M('0','0')}.`],
  '2a':[`2. a) (0,5) Calculer ${M(limI+'f(x)','lim f(x)')}`],
  '2b':[`b) (0,5) Calculer ${M(limI+'\\dfrac{f(x)}{x}','lim f(x)/x')} puis interpréter géométriquement le résultat`],
};
const ENO23=q=>()=>ENONCE([`On considère la fonction numérique ${M('f','f')} définie sur ${M(']0,+\\infty[',']0, +∞[')} par ${M('f(x)=2-\\dfrac2x+(1-\\ln x)^2','f(x) = 2 − 2/x + (1 − ln x)²')}`,...q]);
const TAB_LN=['\\begin{array}{c|ccccccc} x & 0 & & 1 & & e & & +\\infty \\\\ \\hline \\ln\'(x)=\\frac1x & \\Vert & + & & + & & + & \\\\ \\hline \\ln x & \\Vert\\,{-\\infty} & \\nearrow & 0 & \\nearrow & 1 & \\nearrow & +\\infty \\end{array}','tableau de variations de ln : de −∞ à +∞, strictement croissante, ln′(x) = 1/x > 0'];
const TAB_F=['\\begin{array}{c|ccccc} x & 0 & & e & & +\\infty \\\\ \\hline f\'(x) & \\Vert & + & 0 & - & \\\\ \\hline f(x) & \\Vert\\,{-\\infty} & \\nearrow & \\frac1e & \\searrow & 0 \\end{array}','tableau de variations de f : croissante de −∞ à 1/e sur ]0, e], décroissante de 1/e à 0 sur [e, +∞['];

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'feuille-pari',beat:0,scene:'course',set:ZC(),d:1,sujet:'jusqu’où il faut aller pour atteindre une hauteur',
  text:[`Trace la courbe de ln sur une feuille, 1 cm par unité. À ${x_} = 10 cm, elle n’est qu’à ${fr(T.LN_10,1)} cm de l’axe, et elle monte de moins en moins vite.`,'Tu prolonges l’axe vers la droite, autant qu’il faut.',{t:`La hauteur de ${T.H_PARI} cm, la courbe…`,fort:true}],
  pari:{ tranche: "sans-fin", ...BET([['l’atteint, à quelques mètres','Pari noté. Choisis la hauteur : la scène dit jusqu’où aller.'],['l’atteint, plus loin que la Lune','Pari noté. Choisis la hauteur : la scène dit jusqu’où aller.',1],['ne l’atteint jamais, elle plafonne','Pari noté. Choisis la hauteur : la scène dit jusqu’où aller.']]) }},
{cle:'feuille-curseur',beat:0,scene:'course',set:ZC({h:T.H_CRANS[0],pt:1,lect:1}),d:1,ctl:'h',need:()=>!!(S.hOk||S.hMontre),needLabel:`Atteins ${T.H_PARI} cm`,sujet:'la distance qui donne une hauteur',
  text:['Choisis la hauteur visée avec le curseur : la scène dit jusqu’où il faut aller.','Deux questions restent ouvertes : monte-t-elle sans fin ? Et pourquoi si lentement, plus lentement que quoi ?']},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'savoir',beat:1,scene:'savoir',set:{q:1,qr:0,r1:0,r2:0,r3:0},ctl:'saut',sujet:'la pente de ln',
  text:['Avant de répondre, un test sur la pente de ln. Réussi du premier coup, il te permet de passer le rappel.',{t:`Quelle est la pente de la courbe de ln en ${x_} = ${fr(T.SAV.x,1)} ?`,fort:true}],
  verifie:{...VF([
    [fr(T.SAV.pente,0),true,`Oui : la pente en ${x_} vaut 1/${x_}, et 1/${fr(T.SAV.x,1)} = ${fr(T.SAV.pente,0)}.`],
    [fr(T.SAV.x,1),false,`Tu as pris l’abscisse pour la pente. La pente en ${x_} vaut 1/${x_} : en ${fr(T.SAV.x,1)}, elle vaut ${fr(T.SAV.pente,0)}.`,`La pente en ${x_} vaut 1/${x_}. Que vaut 1/${fr(T.SAV.x,1)} ?`],
    [fr(T.SAV.hauteur,2),false,`Tu as pris la hauteur de la courbe, ln ${fr(T.SAV.x,1)} ≈ ${fr(T.SAV.hauteur,2)}. La pente est ln′(${fr(T.SAV.x,1)}) = 1/${fr(T.SAV.x,1)} = ${fr(T.SAV.pente,0)}.`,`${fr(T.SAV.hauteur,2)} est la hauteur de la courbe. Que dit ln′ ?`]]),reveal:[{p:{qr:1},d:700}]}},
{cle:'sav-rappel',beat:1,scene:'savoir',set:{q:0,qr:0},seq:[{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:600},{p:{r3:1},d:700,w:600}],
  text:['Trois faits sur ln serviront dans toute la leçon.',{t:`La pente de ln en ${x_} vaut 1/${x_}.`,a:0},{t:'ln 1 = 0, ln e = 1, et ln est strictement croissante.',a:1},{t:`Une puissance sort devant : ln(${I('a')}<sup>${I('n')}</sup>) = ${I('n')} ln ${I('a')}.`,a:2}],
  tex:[["\\ln'(x)=\\dfrac1x","ln′(x) = 1/x"],["\\ln\\left(2^{n}\\right)=n\\ln 2","ln(2ⁿ) = n ln 2"]]},

/* ===== 2. aux deux bouts ===== */
{cle:'sans-fin',beat:2,scene:'etude',set:Z('ln',{tt:'sf',cb:1}),d:1,sujet:'lim ln x = +∞ en +∞',
  text:[`Sur la feuille, ${T.H_PARI} cm a fini par être atteint.`,{t:`Quel réel ${x_} donne ln ${x_} &gt; ${ent(T.SEUIL)} ?`,fort:true}],
  pari:{...VF([
    [`${x_} = ${sup(2,ent(T.N_1000))}`,true,`Oui : ln(2<sup>${ent(T.N_1000)}</sup>) = ${ent(T.N_1000)} ln 2 ≈ ${fr(T.LN2_1500,1)}, au-delà de ${ent(T.SEUIL)}.`],
    [`${x_} = ${sup(2,ent(T.N_PIEGE))}`,false,`Tu as pris l’exposant pour le logarithme. Or ln(2<sup>${ent(T.N_PIEGE)}</sup>) = ${ent(T.N_PIEGE)} ln 2 ≈ ${fr(T.LN2_PIEGE,1)} : il manque le facteur ln 2, plus petit que 1.`,`ln(2<sup>n</sup>) = n ln 2, et ln 2 ≈ ${fr(Math.LN2,2)}. Que vaut ln(2<sup>${ent(T.N_PIEGE)}</sup>) ?`],
    ['aucun : ln plafonne avant',false,`Tu as pris « ralentir » pour « plafonner ». La pente diminue mais reste positive : ln continue de monter, et ln(2<sup>n</sup>) = n ln 2 grandit avec n.`,'Que vaut ln(2ⁿ) quand n grandit ?']]),
    reveal:[{p:{pt:1},d:900},{p:{fl:1},d:700}],
    apres:{tex:[["\\ln\\left(2^{n}\\right)=n\\ln 2","ln(2ⁿ) = n ln 2"],[`${T.N_1000}\\times\\ln 2\\approx${T.TN(T.LN2_1500,1)}`,`${T.N_1000} × ln 2 ≈ ${fr(T.LN2_1500,1)}`],[limI+'\\ln x=+\\infty','lim ln x = +∞']],html:`ln(2<sup>${ent(T.N_1000)}</sup>) &gt; ${ent(T.SEUIL)}, et ln est croissante : au-delà, plus haut encore. Aucune hauteur ne l’arrête.`}}},
{cle:'zero-plus',beat:2,scene:'etude',set:Z('ln',{tt:'zero',cb:1}),d:1,sujet:'lim ln x = −∞ en 0⁺',
  text:[`Quand ${x_} [[tendvers|tend vers]] 0⁺, 1/${x_} tend vers +∞.`,{t:`Que vaut ${M(lim0+'\\ln x','lim ln x')} ?`,fort:true}],
  pari:{...VF([
    ['−∞',true,`Oui : ln ${x_} = −ln(1/${x_}), et 1/${x_} → +∞ : ln ${x_} → −∞.`],
    ['0',false,`Tu as pris la limite en ${x_} = 1, où ln 1 = 0. Ici ${x_} tend vers 0 : 1/${x_} → +∞, donc ln ${x_} = −ln(1/${x_}) → −∞.`,'x tend vers 0, pas vers 1. En séance 1, près de 0, la courbe descendait sans fin.'],
    ['+∞',false,`Tu as lu 1/${x_} → +∞ comme la limite. Mais ln ${x_} = −ln(1/${x_}) : le signe moins renverse, d’où −∞.`,`ln ${x_} = −ln(1/${x_}). Le signe moins compte-t-il ?`]]),
    reveal:[{p:{lo:T.LO_FIN},d:1800},{p:{asy:1},d:600}],
    apres:{tex:[[lim0+'\\ln x=-\\infty','lim ln x = −∞']],html:`La droite ${x_} = 0 est <b>asymptote verticale</b> à la courbe.`}}},
{cle:'tableau-ln',beat:2,scene:'etude',set:Z('ln',{tt:'tab',cb:1,lo:T.LO_FIN,asy:1}),d:1,seq:[{p:{fl:1,fm:1},d:900}],sujet:'le tableau de variations de ln',
  text:['Continue et strictement croissante de −∞ à +∞ : ln prend chaque valeur réelle une seule fois.',{t:'ln va de −∞ à +∞.',fort:true,a:0}],
  tex:[TAB_LN]},

/* ===== 3. près de 1 ===== */
{cle:'tangente1',beat:3,scene:'etude',set:Z('lntan',{tt:'t1',zm:1,pt:1,lo:T.LO_FIN}),d:1,sujet:'la tangente à ln en 1',
  text:[`Rappel de la leçon dérivation : la tangente en ${I('a')} est ${I('y')} = ${f_}′(${I('a')})(${x_} − ${I('a')}) + ${f_}(${I('a')}).`,{t:`Quelle est la tangente à la courbe de ln en ${x_} = 1 ?`,fort:true}],
  pari:{...VF([
    [`${I('y')} = ${x_} − 1`,true,`Oui : ln′(1) = 1 et ln 1 = 0, donc ${I('y')} = 1 × (${x_} − 1) + 0.`],
    [`${I('y')} = ${x_}`,false,`Tu as oublié le point de contact : la droite ${I('y')} = ${x_} ne passe pas par (1 ; 0). La tangente est ${I('y')} = ln′(1)(${x_} − 1) + ln 1.`,`La droite ${I('y')} = ${x_} passe-t-elle par (1 ; 0) ?`],
    [`${I('y')} = 0`,false,`Tu as pris ln 1 = 0 pour la pente. La pente est ln′(1) = 1/1 = 1.`,'La pente est ln′(1), pas ln 1. Que vaut 1/1 ?']]),
    reveal:[{p:{tan:1},d:900}],
    apres:{tex:[["\\ln'(1)=1,\\quad\\ln 1=0\\ :\\quad y=1\\times(x-1)+0","ln′(1) = 1, ln 1 = 0 : y = 1 × (x − 1) + 0"]]}}},
{cle:'position-pari',beat:3,scene:'etude',set:Z('lntan',{tt:'pos',zm:1,tan:1,pt:1,lo:T.LO_FIN}),d:1,sujet:'la position de la courbe par rapport à sa tangente',
  text:[`Tu connais la pente de ln en chaque point : 1/${x_}.`,{t:'Près de (1 ; 0), puis loin, la courbe de ln est…',fort:true}],
  pari:{apresScene:true,...BET([['au-dessous de sa tangente',PARI_NOTE,1],['au-dessus de sa tangente',PARI_NOTE],['de part et d’autre, elle la traverse en 1',PARI_NOTE]]),
    reveal:[{p:{cb:1},d:1200},{p:{zm:0},d:2400},{p:{note:1},d:500}],
    apres:{html:`Avant 1, la pente de ln dépasse 1 : en reculant vers la gauche, la courbe descend plus vite que la droite. Après 1, elle monte moins vite. Des deux côtés, elle reste dessous.`}}},
{cle:'preuve-tangente',beat:3,scene:'etude',set:Z('lntan',{tt:'pos',cb:1,tan:1,pt:1,ec:1,note:1,lo:T.LO_FIN}),d:1,sujet:'prouver ln x ≤ x − 1 par le signe de la dérivée',
  text:['Pour le prouver, mesure l’écart.',{t:'La courbe de ln est sous sa tangente en 1.',fort:true}],
  deriv:[{tex:'g(x)=(x-1)-\\ln x,\\quad x>0',alt:'g(x) = (x − 1) − ln x, x > 0',r:'L’écart entre la tangente et la courbe.'},
    {tex:"g'(x)=1-\\dfrac1x=\\dfrac{x-1}{x}",alt:'g′(x) = 1 − 1/x = (x − 1)/x',r:'ln′(x) = 1/x.'}],
  pari:{label:`Sur ]0, 1[, g′(${x_}) est…`,opts:[
    {t:`négatif : ${x_} − 1 &lt; 0`,ok:true,fb:`Oui : sur ]0, 1[, ${x_} &gt; 0 et ${x_} − 1 &lt; 0, donc ${g_}′(${x_}) &lt; 0.`},
    {t:`positif : ${x_} &gt; 0`,indice:`${x_} &gt; 0 donne le signe du dénominateur. Et le numérateur ${x_} − 1 ?`,fb:`Tu as étendu ${x_} &gt; 0 à tout le quotient. Le dénominateur est positif, mais le numérateur ${x_} − 1 est négatif sur ]0, 1[.`},
    {t:`nul : ${g_}(1) = 0`,indice:`${g_}(1) = 0 est une valeur de ${g_}, pas de ${g_}′. Que vaut (${x_} − 1)/${x_} en ${x_} = ${fr(T.X_SIGNE,1)} ?`,fb:`Tu as pris la valeur de ${g_} pour le signe de ${g_}′. ${g_}(1) = 0 est une valeur de ${g_} ; ${g_}′ ne s’annule qu’en 1.`}],
    apres:{tex:[["g'<0\\ \\text{sur}\\ ]0,1[,\\quad g'>0\\ \\text{sur}\\ ]1,+\\infty[","g′ < 0 sur ]0, 1[, g′ > 0 sur ]1, +∞["],["g(1)=0\\ \\text{est le minimum de}\\ g\\ :\\quad \\ln x\\le x-1","g(1) = 0 est le minimum de g : ln x ≤ x − 1"]],html:`${g_} décroît puis croît : ${g_}(x) ≥ 0 pour tout ${x_} &gt; 0, avec égalité en ${x_} = 1 seulement.`}}},
{cle:'taux-1',beat:3,scene:'etude',set:Z('taux1',{tt:'t',cb:1,sec:1,pt:1,h:T.H_DEBUT}),d:1,sujet:'la limite de ln(1 + x)/x en 0',
  text:[`1 + ${x_} est près de 1 quand ${x_} est près de 0.`,`ln(1 + ${x_})/${x_} est le taux d’accroissement de ln entre 1 et 1 + ${x_} : forme 0/0 quand ${x_} tend vers 0.`,{t:`Que vaut ${M('\\lim_{x\\to0}\\dfrac{\\ln(1+x)}{x}','lim ln(1 + x)/x')} ?`,fort:true}],
  pari:{...VF([
    ['1',true,`Oui : c’est le taux d’accroissement de ln entre 1 et 1 + ${x_}, qui tend vers ln′(1) = 1.`],
    ['0',false,`Le dénominateur tend aussi vers 0 : 0/0 n’est pas 0. Le quotient est le taux de ln en 1, qui tend vers ln′(1) = 1.`,'Le dénominateur tend aussi vers 0. Que devient le taux d’accroissement d’une fonction dérivable ?'],
    ['elle n’existe pas',false,`Une forme 0/0 demande un calcul, pas un renoncement : ici, le taux de ln en 1 tend vers ln′(1) = 1.`,'Une forme 0/0 demande un calcul. Quelle est la pente de ln en 1 ?']]),
    reveal:[{p:{lect:1},d:300},{p:{h:T.H_FIN},d:3200}],
    apres:{tex:[["\\lim_{x\\to0}\\dfrac{\\ln(1+x)}{x}=\\ln'(1)=1","lim ln(1 + x)/x = ln′(1) = 1"],["\\lim_{x\\to1}\\dfrac{\\ln x}{x-1}=1","lim ln x/(x − 1) = 1"]],html:'Limite usuelle : <b>à savoir redémontrer</b>, c’est le taux de ln en 1.'}}},
{cle:'habille',beat:3,scene:'etude',set:Z('taux1',{tt:'t',cb:1,sec:1,pt:1,h:T.H_FIN}),d:1,sujet:'une limite habillée d’un facteur',
  ...(k=>({text:[`ln(1 + ${k}${x_})/${x_} : même forme, avec un ${k}.`,{t:`Que vaut ${M(`\\lim_{x\\to0}\\dfrac{\\ln(1+${k}x)}{x}`,`lim ln(1 + ${k}x)/x`)} ?`,fort:true}],
  pari:{...VF([
    [`${k}`,true,`Oui : ln(1 + ${k}${x_})/${x_} = ${k} × ln(1 + ${k}${x_})/(${k}${x_}), et ln(1 + ${X_})/${X_} → 1 quand ${X_} → 0 : la limite vaut ${k} × 1.`],
    ['1',false,`Tu as oublié le facteur ${k} : le taux ln(1 + ${X_})/${X_} → 1 demande ${X_} = ${k}${x_} en bas, pas seulement ${x_}.`,`Le ${k} est dans le ln, pas au dénominateur. Fais-le apparaître en bas.`],
    [`1/${k}`,false,`Tu as divisé par ${k} au lieu de multiplier : ${x_} = (${k}${x_})/${k}, donc il faut un facteur ${k} devant.`,`Fais apparaître ${k}${x_} au dénominateur. Que faut-il compenser ?`]]),
    apres:{tex:[[`\\dfrac{\\ln(1+${k}x)}{x}=${k}\\times\\dfrac{\\ln(1+${k}x)}{${k}x}\\to${k}\\times1`,`ln(1 + ${k}x)/x = ${k} × ln(1 + ${k}x)/(${k}x) → ${k} × 1`]]}}}))(T.T_TROIS.lim)},
{cle:'mercator',beat:3,scene:'etude',set:Z('merc',{tt:'t',zm:1,cb:1}),d:1,tag:'1668',sujet:'la série de Mercator et son premier terme',
  text:[`En 1668, Nicolaus Mercator écrit ln(1 + ${x_}) comme une somme sans fin de termes.`,{t:'Son premier terme est…',fort:true}],
  pari:{apresScene:true,...BET([[x_,'Pari noté. Regarde ce qu’il a écrit.',1],[`ln ${x_}`,'Pari noté. Regarde ce qu’il a écrit.'],[`1 + ${x_}`,'Pari noté. Regarde ce qu’il a écrit.']]),
    reveal:[{p:{rv:1},d:900},{p:{tan:1},d:700,w:200},{p:{pt:1},d:600},{p:{lect:1},d:400}],
    apres:{html:`La tangente ${I('y')} = ${t_} − 1, lue en ${t_} = 1 + ${x_}, donne ${x_} : le premier terme de Mercator. C’est la limite ln(1 + ${x_})/${x_} → 1, écrite autrement.`}}},

/* ===== 4. très loin ===== */
{cle:'course-pari',beat:4,scene:'course',set:ZC({mode:'course'}),d:1,sujet:'ln x / x quand x grandit',
  text:[`ln ${x_} et ${x_} tendent tous deux vers +∞.`,{t:`Quand ${x_} tend vers +∞, ln ${x_} / ${x_}…`,fort:true}],
  pari:{apresScene:true,...BET([['tend vers 0','Pari noté. Regarde la course.',1],['tend vers 1','Pari noté. Regarde la course.'],['tend vers +∞','Pari noté. Regarde la course.']]),
    reveal:[{p:{col:1},d:300},{p:{lx:6},d:7000}],
    apres:{html:'Le calcul va le prouver.'}}},
{cle:'course-preuve',beat:4,scene:'course',set:ZC({mode:'course',lx:6,col:1}),d:1,sujet:'prouver ln x / x → 0 en choisissant X',
  text:()=>[(r=>r===0?'Tu avais parié sur 0 : voici la preuve.':r===1?'Tu avais parié sur 1 : la colonne dit autre chose. Voici pourquoi.':r===2?`Tu avais parié sur +∞ : c’est ${x_} qui l’emporte. Voici pourquoi.`:'Voici la preuve.')(ctx.rep('course-pari')),{t:`Dans la ligne 1, quel ${X_} choisir pour prouver que ln ${x_} / ${x_} tend vers 0 ?`,fort:true}],
  deriv:[{tex:'\\text{pour tout }X>0,\\quad\\ln X\\le X-1<X',alt:'pour tout X > 0, ln X ≤ X − 1 < X',r:'La tangente en 1, prouvée plus haut.'}],
  pari:{...VF([
    [`${X_} = √${x_}`,true,`Oui : ln √${x_} = ½ ln ${x_} &lt; √${x_}, donc ln ${x_} &lt; 2√${x_}, et ln ${x_} / ${x_} &lt; 2/√${x_}, qui tend vers 0.`],
    [`${X_} = ${x_}`,false,`Tu obtiens ln ${x_} &lt; ${x_}, donc ln ${x_} / ${x_} &lt; 1 : une borne qui ne tend pas vers 0. Il faut un ${X_} qui grandit moins vite que ${x_}.`,`Avec ${X_} = ${x_}, que vaut la borne de ln ${x_} / ${x_} ? Tend-elle vers 0 ?`],
    [`${X_} = ${x_}²`,false,`Tu obtiens 2 ln ${x_} &lt; ${x_}², donc ln ${x_} / ${x_} &lt; ${x_}/2 : une borne qui tend vers +∞. Elle ne prouve rien.`,`Avec ${X_} = ${x_}², ln ${x_} / ${x_} &lt; ${x_}/2. Que fait ${x_}/2 en +∞ ?`]]),
    apres:{tex:[["\\ln\\sqrt x=\\tfrac12\\ln x<\\sqrt x\\ \\Longrightarrow\\ \\ln x<2\\sqrt x","ln √x = ½ ln x < √x, donc ln x < 2√x"],["\\text{pour }x>1,\\quad 0<\\dfrac{\\ln x}{x}<\\dfrac{2}{\\sqrt x}\\to0","pour x > 1, 0 < ln x / x < 2/√x → 0"],[limI+'\\dfrac{\\ln x}{x}=0','lim ln x / x = 0']],
      html:`Le bac 2020 (sciences expérimentales, exercice 3, 1-c) fait montrer « ${M('0\\le\\ln x\\le2\\sqrt x','0 ≤ ln x ≤ 2√x')} » sur ${M('[1,+\\infty[','[1, +∞[')}.`}}},
{cle:'croissances-nom',beat:4,scene:'course',set:ZC({mode:'course',lx:6,col:1}),d:1,sujet:'les croissances comparées',
  text:[`Ce sont des [[croissances-comparees|croissances comparées]] : toute puissance de ${x_} l’emporte sur ln ${x_}.`,{t:`En +∞, ${x_} l’emporte sur ln ${x_}.`,fort:true}],
  tex:[[limI+'\\dfrac{\\ln x}{x}=0','lim ln x / x = 0'],[limI+'\\dfrac{\\ln x}{x^{n}}=0\\quad(n\\ge1)','lim ln x / xⁿ = 0 (n entier, n ≥ 1)']]},
{cle:'x-ln-x',beat:4,scene:'etude',set:Z('xlnx'),d:1,sujet:'lim x ln x = 0 en 0⁺ par le changement de variable X = 1/x',
  text:[`En 0⁺, ${x_} → 0 et ln ${x_} → −∞ : forme 0 × ∞.`,`Pose ${X_} = 1/${x_} : ${X_} → +∞ quand ${x_} → 0⁺.`,{t:`Avec ${X_} = 1/${x_}, ${x_} ln ${x_} = ?`,fort:true}],
  pari:{...VF([
    [`−(ln ${X_})/${X_}`,true,`Oui : ${x_} ln ${x_} = (1/${X_}) × ln(1/${X_}) = (1/${X_}) × (−ln ${X_}).`],
    [`(ln ${X_})/${X_}`,false,`Tu as perdu un signe : ln(1/${X_}) = −ln ${X_}, donc x ln x = −(ln ${X_})/${X_}.`,`ln(1/${X_}) = −ln ${X_} (séance 1). Où est passé le signe ?`],
    [`${X_} ln ${X_}`,false,`Tu as remplacé ${x_} par ${X_} au lieu de 1/${X_}.`,`${x_} = 1/${X_}, pas ${X_}. Remplace ${x_} par 1/${X_} dans les deux facteurs.`]]),
    reveal:[{p:{cb:1},d:1300},{p:{pt:1},d:400}],
    apres:{tex:[["x\\ln x=\\dfrac1X\\ln\\dfrac1X=-\\dfrac{\\ln X}{X}","x ln x = (1/X) ln(1/X) = −(ln X)/X"],["-\\dfrac{\\ln X}{X}\\to0\\ \\text{quand}\\ X\\to+\\infty","−(ln X)/X → 0 quand X → +∞"],[lim0+'x\\ln x=0','lim x ln x = 0']],html:`Donc ${x_}<sup>n</sup> ln ${x_} → 0 en 0⁺ aussi. La courbe de ${x_} ln ${x_} tend vers l’origine, sans la contenir : ${x_} ln ${x_} n’est pas défini en 0.`}}},
{cle:'branche',beat:4,scene:'etude',set:Z('ln60',{tt:'branche',cb:1}),d:1,sujet:'la branche parabolique de ln',
  text:[`${M(limI+'\\ln x=+\\infty','lim ln x = +∞')} et ${M(limI+'\\dfrac{\\ln x}{x}=0','lim ln x / x = 0')}.`,'Rappel de la leçon dérivation : quand f tend vers l’infini, la limite de f(x)/x donne la direction.',{t:'Au voisinage de +∞, la courbe de ln admet…',fort:true}],
  pari:{...VF([
    ['une branche parabolique de direction l’axe des abscisses',true,`Oui : ln ${x_} → +∞ et ln ${x_} / ${x_} → 0. La courbe s’aplatit vers la direction de l’axe des abscisses, noté (Ox).`],
    ['une asymptote horizontale, d’équation y = 0',false,`Tu as pris lim ln ${x_} / ${x_} = 0 pour lim ln ${x_}. Mais ln ${x_} tend vers +∞ : la courbe ne se rapproche d’aucune droite horizontale.`,'Une asymptote horizontale demande lim ln x finie. Est-ce le cas ?'],
    ['une branche parabolique de direction l’axe des ordonnées',false,`Tu as inversé les axes : cette direction correspond à f(${x_})/${x_} → +∞. Ici ln ${x_} / ${x_} → 0 : la courbe monte moins vite que toute droite.`,`ln ${x_} / ${x_} → 0 : la courbe monte-t-elle plus vite ou moins vite qu’une droite ?`]]),
    reveal:[{p:{fl:1},d:900}],
    apres:{html:'Comme √x dans la leçon dérivation.'}}},
{cle:'rappel',beat:4,scene:'etude',set:Z('ln',{tt:'rap',cb:1,lo:T.LO_FIN}),d:1,sujet:'la limite de ln en 0⁺ lue sur ln(1/x)',
  text:['Mi-parcours : c’est le bon moment pour une pause.','Avant de repartir, un rappel.',{t:`Que vaut ${M(limI+'\\ln\\dfrac1x','lim ln(1/x)')} ?`,fort:true}],
  verifie:{...VF([
    ['−∞',true,`Oui : quand ${x_} → +∞, 1/${x_} → 0⁺, et ln ${X_} → −∞ quand ${X_} → 0⁺.`],
    ['0',false,`Tu as lu 1/${x_} → 0 comme ln(1/${x_}) → 0. Mais ln n’a pas pour limite 0 en 0⁺ : près de 0⁺, ln descend sans fin.`,`${x_} tend vers +∞, donc 1/${x_} tend vers 0⁺. Que vaut la limite de ln en 0⁺ ?`],
    ['+∞',false,`Tu as lu la limite sur ${x_} seul : ln ${x_} → +∞. Mais ici l’argument est 1/${x_}, qui tend vers 0⁺.`,`La limite de ln(1/${x_}) se lit sur 1/${x_}, pas sur ${x_}. Où va 1/${x_} ?`]]),
    apres:{html:`1/${x_} → 0⁺, et ln ${X_} → −∞ quand ${X_} → 0⁺.`}}},

/* ===== 5. retour à l'énigme ===== */
{cle:'retour-carre',beat:5,scene:'course',set:ZC({h:T.H_PARI,pt:1,lect:1}),d:1,sujet:'doubler la hauteur : élever la distance au carré',
  text:()=>[`Retour à la feuille : ${T.H_PARI} cm, à ${T.lenTxt(T.distCm(T.H_PARI))}.`,(r=>r===0?'Tu avais parié « à quelques mètres ».':r===1?'Tu avais parié « plus loin que la Lune ».':r===2?'Tu avais parié qu’elle plafonne.':'')(ctx.rep('feuille-pari')),{t:`Pour doubler la hauteur, de ${T.H_PARI} à ${T.H_DOUBLE} cm, il faut…`,fort:true}].filter(Boolean),
  pari:{...VF([
    ['élever la distance au carré',true,`Oui : ln(${x_}²) = 2 ln ${x_}, où ${x_} est le nombre de centimètres de la distance. Élever ce nombre au carré donne une hauteur double.`],
    ['doubler la distance',false,`Tu as lu ln(2${x_}) comme 2 ln ${x_}. Mais ln(2${x_}) = ln 2 + ln ${x_} : doubler la distance ajoute ${fr(Math.LN2,2)} cm, pas ${T.H_PARI}.`,`ln(2${x_}) = ln 2 + ln ${x_} : combien de cm gagne-t-on ?`],
    ['multiplier la distance par e',false,`Tu as lu ln(e${x_}) comme 2 ln ${x_}. Mais ln(e${x_}) = 1 + ln ${x_} : multiplier par e ajoute 1 cm.`,`ln(e${x_}) = 1 + ln ${x_} : un cm de plus. Quelle règle double un ln ?`]]),
    reveal:[{p:{h:T.H_DOUBLE},d:2600}],
    apres:{tex:[["\\ln\\left(x^{2}\\right)=2\\ln x","ln(x²) = 2 ln x"]],html:supTxt(`${T.H_DOUBLE} cm : on élève au carré le nombre de centimètres, ${T.sciF(T.CM_25,1)} cm. Cela donne ${x_} ≈ ${T.sciF(T.CM_50,1)} cm, soit ${T.lenTxt(T.distCm(T.H_DOUBLE))}.`)}}},
{cle:'retour-direction',beat:5,scene:'etude',set:Z('ln60',{tt:'retour',cb:1}),d:1,seq:[{p:{dr:1},d:900,w:200},{p:{pt:1},d:700}],sujet:'la courbe de ln passe sous toute droite',
  text:[{t:`Toute droite ${I('y')} = ${I('m')}${x_}, avec ${I('m')} &gt; 0, finit au-dessus de la courbe : c’est ln ${x_} / ${x_} → 0, la [[branche-parabolique|branche parabolique]] de tout à l’heure.`,a:0},{t:'Elle monte sans fin, plus lentement que n’importe quelle droite.',fort:true,a:1}]},

/* ===== 6. ln d'une fonction ===== */
{cle:'ln-u',beat:6,scene:'etude',set:Z('lnu1'),d:1,sujet:'la dérivée de ln u',
  text:[`Rappel de la leçon dérivation : (${f_} ∘ ${u_})′ = ${u_}′ × ${f_}′ ∘ ${u_}.`,`${x_}² + 1 &gt; 0 sur ℝ.`,{t:`Quelle est la dérivée de ${f_}(${x_}) = ln(${x_}² + 1) ?`,fort:true}],
  pari:{...VF([
    [`2${x_}/(${x_}² + 1)`,true,`Oui : (ln ${u_})′ = ${u_}′ × 1/${u_} = ${u_}′/${u_}, avec ${u_}′ = 2${x_}.`],
    [`1/(${x_}² + 1)`,false,`Tu as oublié ${u_}′ : la dérivée de ${x_}² + 1 est 2${x_}, et elle multiplie 1/${u_}.`,`Où est la dérivée de ${x_}² + 1 ?`],
    [`2${x_}`,false,`Tu as dérivé ${u_} sans appliquer ln′ : il reste à multiplier par 1/${u_}.`,`ln′ s’applique à ${u_} : 1/${u_}. L’as-tu écrit ?`]]),
    reveal:[{p:{cb:1},d:1200}],
    apres:{tex:[["(\\ln u)'=u'\\times\\dfrac1u=\\dfrac{u'}{u}","(ln u)′ = u′ × 1/u = u′/u"]]}}},
{cle:'ln-u-signe',beat:6,scene:'etude',set:Z('lnu2'),d:1,sujet:'les variations de ln u par le signe de u′',
  text:[`${x_}² − 4${x_} + 5 = (${x_} − 2)² + 1 &gt; 0 sur ℝ.`,{t:`${f_}(${x_}) = ln(${x_}² − 4${x_} + 5) est décroissante sur…`,fort:true}],
  tex:[["(\\ln u)'=\\dfrac{u'}{u}","(ln u)′ = u′/u"]],
  pari:{...VF([
    [']−∞, 2]',true,`Oui : le dénominateur est positif, f′(${x_}) a le signe de 2${x_} − 4, négatif pour ${x_} &lt; 2.`],
    ['[2, +∞[',false,`Tu as lu le signe à l’envers : pour ${x_} &lt; 2, 2${x_} − 4 est négatif, donc ${f_} décroît avant 2, pas après.`,`Pour ${x_} &lt; 2, 2${x_} − 4 est-il positif ?`],
    ['aucun intervalle',false,`Tu as cru que ln ${u_} est croissante comme ln. Ici ${u_} = ${x_}² − 4${x_} + 5 décroît pour ${x_} &lt; 2, et ${f_} décroît avec elle.`,`ln est croissante, mais ${u_} = ${x_}² − 4${x_} + 5 l’est-elle partout ?`]]),
    reveal:[{p:{cb:1},d:1300},{p:{pt:1},d:500}],
    apres:{tex:[["f'(x)=\\dfrac{2x-4}{(x-2)^{2}+1}","f′(x) = (2x − 4)/((x − 2)² + 1)"]]}}},
{cle:'ln-u-nom',beat:6,scene:'etude',set:Z('lnu2',{cb:1,pt:1}),d:1,sujet:'ln u varie comme u',
  text:[`Là où ${u_} &gt; 0, 1/${u_} &gt; 0 : (ln ${u_})′ a le signe de ${u_}′.`,{t:`ln ${u_} varie comme ${u_}.`,fort:true}],
  tex:[["(\\ln u)'=\\dfrac{u'}{u}\\quad\\text{là où}\\ u>0","(ln u)′ = u′/u, là où u > 0"]]},
{cle:'ln-3x',beat:6,scene:'etude',set:Z('lnu3'),d:1,sujet:'la dérivée de ln(3x)',
  text:[{t:`Que vaut (ln(3${x_}))′, pour ${x_} &gt; 0 ?`,fort:true}],
  verifie:{...VF([
    [`1/${x_}`,true,`Oui : (ln ${u_})′ = ${u_}′/${u_} = 3/(3${x_}) = 1/${x_}.`],
    [`3/${x_}`,false,`Tu as appliqué 1/${x_} au lieu de 1/${u_} : (ln ${u_})′ = ${u_}′/${u_} = 3/(3${x_}).`,`ln′ s’applique à ${u_} = 3${x_} : 1/(3${x_}). Multiplie par ${u_}′ = 3.`],
    [`1/(3${x_})`,false,`Tu as oublié ${u_}′ = 3 : (ln ${u_})′ = ${u_}′ × 1/${u_} = 3 × 1/(3${x_}).`,`Où est la dérivée de 3${x_} ?`]]),
    reveal:[{p:{cb:1},d:1100},{p:{cb2:1},d:900}],
    apres:{html:`Ou bien : ln(3${x_}) = ln 3 + ln ${x_}. Les deux courbes ont, à chaque ${x_}, la même pente.`}}},

/* ===== 7. une étude complète ===== */
{cle:'etude-0',beat:7,scene:'etude',set:Z('lnsx'),d:1,sujet:'la limite en 0⁺ de (ln x)/x',
  text:[`On étudie ${f_}(${x_}) = (ln ${x_})/${x_} sur ]0,+∞[.`,{t:`Que vaut ${M(lim0+'f(x)','lim f(x)')} ?`,fort:true}],
  pari:{...VF([
    ['−∞',true,`Oui : ln ${x_} → −∞ et 1/${x_} → +∞, donc le produit tend vers −∞.`],
    ['0',false,`Tu as cherché une croissance comparée là où il n’y a pas de forme indéterminée : ln ${x_} → −∞ et 1/${x_} → +∞.`,`ln ${x_} → −∞ et 1/${x_} → +∞ : est-ce une forme indéterminée ?`],
    ['+∞',false,`Tu as oublié le signe de ln ${x_} près de 0 : il est négatif. Le produit de −∞ par +∞ est −∞.`,`${f_}(${x_}) = ln ${x_} × 1/${x_}. Quel est le signe de ln ${x_} près de 0 ?`]]),
    reveal:[{p:{asy:1},d:700}],
    apres:{html:`Pas de forme indéterminée : −∞ × (+∞). Asymptote verticale ${x_} = 0.`}}},
{cle:'etude-inf',beat:7,scene:'etude',set:Z('lnsx',{asy:1}),d:1,sujet:'la branche infinie de (ln x)/x en +∞',
  text:[`En +∞, la limite de ${f_}(${x_}) est celle de ln ${x_} / ${x_}.`,{t:`Au voisinage de +∞, la courbe de ${f_} admet…`,fort:true}],
  pari:{...VF([
    ['l’asymptote horizontale y = 0',true,`Oui : lim ${f_}(${x_}) = 0, un nombre fini : la droite ${I('y')} = 0 est asymptote.`],
    ['une branche parabolique de direction l’axe des abscisses',false,`Tu as repris la conclusion de ln. Mais ici ${f_}(${x_}) tend vers 0, un nombre : c’est une asymptote.`,`Ici, lim ${f_} est-elle finie ou infinie ?`],
    ['l’asymptote verticale x = 0',false,`Tu as pris l’asymptote de la question précédente. Ici ${x_} tend vers +∞, pas vers 0.`,`x tend vers +∞, pas vers 0. Quelle droite la courbe longe-t-elle ?`]]),
    reveal:[{p:{asy2:1},d:700}],
    apres:{html:`${f_} tend vers un nombre : asymptote. ln tendait vers +∞ : branche.`}}},
{cle:'etude-derivee',beat:7,scene:'etude',set:Z('lnsx',{asy:1,asy2:1}),d:1,sujet:'dériver un quotient avec ln',
  text:[`Dérive ${f_} = ${u_}/${I('v')}, avec ${u_} = ln ${x_} et ${I('v')} = ${x_}.`],
  deriv:[{tex:"\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^{2}}",alt:'(u/v)′ = (u′v − uv′)/v²',r:'La leçon dérivation.'},
    {tex:"f'(x)=\\dfrac{\\frac1x\\times x-\\ln x\\times1}{x^{2}}",alt:'f′(x) = ((1/x) × x − ln x × 1)/x²',r:'u = ln x, v = x.'}],
  pari:{label:`La ligne suivante${NNB}?`,opts:[
    {t:M("f'(x)=\\dfrac{1-\\ln x}{x^{2}}",'f′(x) = (1 − ln x)/x²'),ok:true,fb:`Oui : (1/${x_}) × ${x_} = 1, d’où le numérateur 1 − ln ${x_}, sur ${x_}².`},
    {t:M("f'(x)=\\dfrac{\\ln x-1}{x^{2}}",'f′(x) = (ln x − 1)/x²'),indice:`(1/${x_}) × ${x_} vient en premier : ${u_}′${I('v')}.`,fb:`Tu as inversé ${u_}′${I('v')} − ${u_}${I('v')}′ : le numérateur commence par ${u_}′${I('v')} = (1/${x_}) × ${x_} = 1.`},
    {t:M("f'(x)=\\dfrac{1-\\ln x}{x}",'f′(x) = (1 − ln x)/x'),indice:`Le dénominateur de la ligne 2 est ${I('v')}² = ${x_}². Est-il resté ?`,fb:`Tu as perdu le carré : le dénominateur est ${I('v')}² = ${x_}².`}],
    apres:{tex:[["f'(x)=\\dfrac{1-\\ln x}{x^{2}}","f′(x) = (1 − ln x)/x²"]]}}},
{cle:'etude-signe',beat:7,scene:'etude',set:Z('lnsx',{asy:1,asy2:1}),d:1,sujet:'le signe de 1 − ln x',
  text:[`${f_}′(${x_}) = (1 − ln ${x_})/${x_}², et ${x_}² &gt; 0.`,{t:`1 − ln ${x_} &gt; 0 équivaut à…`,fort:true}],
  pari:{...VF([
    ['0 &lt; x &lt; e',true,`Oui : 1 − ln ${x_} &gt; 0 équivaut à ln ${x_} &lt; 1 = ln e, donc à ${x_} &lt; e (ln est croissante), avec ${x_} &gt; 0.`],
    ['0 &lt; x &lt; 1',false,`Tu as lu ln ${x_} &lt; 1 comme ${x_} &lt; 1. Or 1 = ln e : ln ${x_} &lt; ln e équivaut à ${x_} &lt; e.`,`ln ${x_} &lt; 1 = ln e : à quoi compare-t-on ${x_} ?`],
    ['x &gt; e',false,`Tu as renversé l’inégalité : ln est croissante, donc ln ${x_} &lt; ln e donne ${x_} &lt; e, pas ${x_} &gt; e.`,`ln garde l’ordre : ln ${x_} &lt; ln e donne ${x_} … e.`]]),
    apres:{tex:[TAB_F]}}},
{cle:'etude-signe-f',beat:7,scene:'etude',set:Z('lnsx',{asy:1,asy2:1}),d:1,sujet:'le signe de f sur ]0, 1[',
  text:['Le tableau est au panneau. Il ne donne pas f(1).',{t:`Sur ]0, 1[, ${f_}(${x_}) est…`,fort:true}],
  tex:[TAB_F],
  verifie:{...VF([
    [`négatif : ln ${x_} &lt; 0 et ${x_} &gt; 0`,true,`Oui : ln ${x_} &lt; 0 pour ${x_} &lt; 1, et ${x_} &gt; 0, donc ${f_}(${x_}) &lt; 0.`],
    [`positif : ${f_} est croissante sur ]0, e]`,false,`Tu as lu « croissante » comme « positive ». ${f_} monte de −∞ à 1/e : elle est négative tant que ln ${x_} l’est, donc sur ]0, 1[.`,`Une fonction croissante peut être négative. Quel est le signe de ln ${x_} sur ]0, 1[ ?`],
    [`inconnu : le tableau ne le dit pas`,false,`Le signe de ${f_} se lit aussi dans ${f_}(${x_}) = ln ${x_} / ${x_}, dont le numérateur ln ${x_} est négatif sur ]0, 1[.`,`Une valeur peut ne pas être écrite dans le tableau. Quel est le signe de ln ${x_} sur ]0, 1[ ?`]]),
    apres:{html:`${f_}(1) = 0 : on l’ajoute au tableau. Sur ]0, 1[, ln ${x_} &lt; 0 et ${x_} &gt; 0 : ${f_}(${x_}) &lt; 0. Croissante n’est pas positive.`}}},
{cle:'etude-solutions',beat:7,scene:'etude',set:Z('lnsx',{asy:1,asy2:1}),d:1,sujet:'le nombre de solutions de f(x) = k par le tableau',
  text:[`1/e ≈ ${fr(T.F_MAX.y,2)}.`,{t:`${f_}(${x_}) = 1/4 a, sur ]0,+∞[…`,fort:true}],
  tex:[TAB_F],
  pari:{...VF([
    ['deux solutions : 1/4 est dans l’image de chaque flèche',true,`Oui : 1/4 est entre 0 et 1/e, valeurs prises par ${f_} sur ]0, e] comme sur [e, +∞[.`],
    ['une solution : 1/4 est entre −∞ et 1/e',false,`Tu as compté sur ]0, e] seulement. ${f_} n’est pas monotone sur ]0,+∞[ : on compte flèche par flèche.`,`${f_} est-elle monotone sur ]0,+∞[ ? Compte flèche par flèche.`],
    ['aucune : 1/4 n’est pas écrit dans le tableau',false,`Une valeur n’a pas besoin d’être écrite dans le tableau : il suffit qu’elle soit entre deux valeurs d’une même flèche.`,`1/4 est-il entre 0 et 1/e ?`]]),
    reveal:[{p:{cb:1},d:1300},{p:{dr:1},d:600},{p:{pt:1},d:600}],
    apres:{html:`Sur ]0, e], ${f_} est continue et strictement croissante : son image est ]−∞, 1/e], chaque valeur une fois. Sur [e, +∞[, strictement décroissante, de 1/e vers 0 sans l’atteindre : image ]0, 1/e]. 1/4 est dans les deux : une solution sur chacun.<br><b>Chaque flèche du tableau compte ses solutions.</b>`}}},

/* ===== 8. au bac ===== */
{cle:'bac',beat:8,scene:'etude',set:Z('bac21',{tt:'q1'}),d:1,sujet:'le premier geste devant « montrer qu’une fonction est continue à droite »',
  text:['Sciences expérimentales, 2021.',{t:'Quel est le premier geste ?',fort:true}],
  html:ENO21(Q21['1']),
  pari:{...VF([
    ['calculer la limite de f en 0⁺, la comparer à f(0)',true,`Oui : f(0) = 0 est donnée ; la continuité à droite en 0 se montre en comparant lim f(${x_}) quand ${x_} → 0⁺ à f(0).`],
    ['calculer f(0) avec la formule 2x ln x − 2x',false,`Tu as calculé f(0) avec la formule, mais ln 0 n’existe pas : f(0) = 0 est donnée par l’énoncé, la formule vaut pour ${x_} &gt; 0.`,`ln 0 existe-t-il ? Que vaut f(0) d’après l’énoncé ?`],
    ['calculer f′(x), puis f′(0) pour conclure',false,`Tu as vérifié la continuité par la dérivée. La question parle de continuité, pas de dérivabilité : on compare la limite à f(0).`,'La question parle de continuité, pas de dérivabilité.']]),
    apres:{html:`Continue à droite en 0 : lim f(${x_}) = f(0) quand ${x_} → 0⁺.`}}},
{cle:'bac-calc',beat:8,scene:'etude',set:Z('bac21',{tt:'q1'}),d:1,sujet:'lim x ln x = 0 en 0⁺ dans une copie',
  text:['Voici le début de la copie.',{t:`Ligne 2 : ${M(lim0+'2x\\ln x','lim 2x ln x')} = ?`,fort:true}],
  html:ENO21(Q21['1']),
  deriv:[{tex:'\\text{pour }x>0,\\ f(x)=2x\\ln x-2x\\ ;\\ \\ f(0)=0',alt:'pour x > 0, f(x) = 2x ln x − 2x ; f(0) = 0',r:'L’énoncé.'}],
  pari:{...VF([
    [`0 : ${x_} l’emporte sur ln ${x_}`,true,`Oui : en 0⁺, ${x_} l’emporte sur ln ${x_} : ${x_} ln ${x_} → 0, donc 2${x_} ln ${x_} → 0.`],
    [`−∞ : ln ${x_} l’emporte sur ${x_}`,false,`Tu as fait l’emporter ln ${x_}. En 0⁺, c’est ${x_} qui l’emporte : ${x_} ln ${x_} → 0.`,`Qui l’emporte en 0⁺, ${x_} ou ln ${x_} ? Revois la limite de ${x_} ln ${x_}.`],
    ['aucune limite : forme 0 × ∞',false,`0 × ∞ est une forme indéterminée, pas une absence de limite : on la lève avec ${x_} ln ${x_} → 0.`,`0 × ∞ est une forme indéterminée, pas une absence de limite. Que vaut lim ${x_} ln ${x_} ?`]]),
    reveal:[{p:{pt:1},d:600}],
    apres:{tex:[[lim0+'f(x)=0-0=0=f(0)','lim f(x) = 0 − 0 = 0 = f(0)']],html:`Donc ${f_} est continue à droite en 0. Barème : question 1, 0,5 point (barème imprimé du sujet).`}}},
{cle:'bac-lim',beat:8,scene:'etude',set:Z('bac21',{tt:'q2a'}),d:1,sujet:'lever +∞ − ∞ par factorisation',
  text:['Question 2-a.',{t:'Ligne 2 : devant +∞ − ∞, que conclure ?',fort:true}],
  html:ENO21(Q21['2a']),
  deriv:[{tex:limI+'2x\\ln x=+\\infty\\quad\\text{et}\\quad'+limI+'(-2x)=-\\infty',alt:'lim 2x ln x = +∞ et lim (−2x) = −∞',r:'Une forme « +∞ − ∞ ».'}],
  pari:{...VF([
    ['2x mis en facteur : f(x) → +∞',true,`Oui : f(${x_}) = 2${x_}(ln ${x_} − 1), avec 2${x_} → +∞ et ln ${x_} − 1 → +∞, le produit tend vers +∞.`],
    ['les infinis se compensent : f(x) → 0',false,`Tu as lu +∞ − ∞ comme 0. C’est une forme indéterminée : on la lève par une factorisation.`,'+∞ − ∞ est une forme indéterminée. Comment la lever ?'],
    ['−2x l’emporte : f(x) → −∞',false,`Tu as fait l’emporter −2${x_}. Mais 2${x_} ln ${x_} grandit plus vite que 2${x_} : la factorisation 2${x_}(ln ${x_} − 1) le montre.`,`2x ln x et 2x : lequel grandit le plus vite ? Mets 2x en facteur.`]]),
    apres:{tex:[['f(x)=2x(\\ln x-1)','f(x) = 2x(ln x − 1)'],[limI+'f(x)=+\\infty','2x → +∞ et ln x − 1 → +∞, donc lim f(x) = +∞']],html:'Barème : question 2-a, 0,5 point (barème imprimé du sujet).'}}},
{cle:'bac-branche',beat:8,scene:'etude',set:Z('bac21',{tt:'q2b'}),d:1,sujet:'interpréter lim f(x)/x = +∞',
  text:[`${f_}(${x_})/${x_} = 2 ln ${x_} − 2 → +∞. Donc…`],
  html:ENO21(Q21['2b']),
  pari:{...VF([
    ['une branche parabolique de direction l’axe des ordonnées',true,`Oui : f(${x_})/${x_} → +∞ : la courbe monte plus vite que toute droite, branche parabolique de direction l’axe des ordonnées.`],
    ['une branche parabolique de direction l’axe des abscisses',false,`Tu as pris l’axe des abscisses : cette direction correspond à f(${x_})/${x_} → 0, pas à +∞.`,`f(x)/x → +∞ : la courbe monte plus vite que toute droite.`],
    ['une asymptote oblique y = 2x',false,`Une asymptote oblique demande une limite finie de f(${x_})/${x_}. Ici elle est infinie : pas d’asymptote oblique.`,`Une asymptote oblique demande lim f(x)/x finie.`]]),
    reveal:[{p:{cb:1},d:1300},{p:{fl:1},d:700}],
    apres:{html:'Barème : question 2-b, 0,5 point (barème imprimé du sujet).'}}},
{cle:'bac-copie',beat:8,scene:'etude',set:Z('bac21',{tt:'q2b',cb:1,fl:1}),d:1,sujet:'rédiger les questions 1, 2-a et 2-b',
  text:['Voici la rédaction des questions 1, 2-a et 2-b, ligne à ligne.'],
  html:()=>ENONCE([
    `1. ${M(lim0+'2x\\ln x=0','lim 2x ln x = 0')} et ${M(lim0+'2x=0','lim 2x = 0')}, donc ${M(lim0+'f(x)=0=f(0)','lim f(x) = 0 = f(0)')}.`,
    `${f_} est continue à droite en 0.`,
    `2-a. ${M('f(x)=2x(\\ln x-1)','f(x) = 2x(ln x − 1)')}, avec ${M('2x\\to+\\infty','2x → +∞')} et ${M('\\ln x-1\\to+\\infty','ln x − 1 → +∞')}.`,
    `Donc ${M(limI+'f(x)=+\\infty','lim f(x) = +∞')}.`,
    `2-b. ${M('\\dfrac{f(x)}{x}=2\\ln x-2\\to+\\infty','f(x)/x = 2 ln x − 2 → +∞')}.`,
    `Branche parabolique de direction l’axe des ordonnées.`])+`<p class="lf-note">Pour la question 3-b, « calculer ${M("f'(x)","f′(x)")} pour tout ${M('x','x')} de ${M(']0,+\\infty[',']0, +∞[')} », une ligne suffit : ${M("f'(x)=2\\ln x+2x\\times\\dfrac1x-2=2\\ln x","f′(x) = 2 ln x + 2x × (1/x) − 2 = 2 ln x")}. La question 7-a (la réciproque) est dans la leçon réciproque.</p>`},
{cle:'bac-2',beat:8,scene:'etude',set:Z('bac23',{tt:'q1b'}),d:1,sujet:'poser t = √x dans x(ln x)²',
  text:['Sciences expérimentales, 2023.',{t:`Avec ${t_} = √${x_}, ${x_}(ln ${x_})² s’écrit…`,fort:true}],
  html:ENO23([`b) (0,5) Montrer que ${M(lim0+'x(\\ln x)^2=0','lim x(ln x)² = 0')} et que ${M(limI+'\\dfrac{(\\ln x)^2}{x}=0','lim (ln x)²/x = 0')} <em>(On peut poser\u202f: ${M('t=\\sqrt x','t = √x')})</em>`]),
  deriv:[{tex:'t=\\sqrt x,\\quad x=t^{2},\\quad\\ln x=2\\ln t',alt:'t = √x, x = t², ln x = 2 ln t',r:'L’indication du sujet.'}],
  pari:{...VF([
    [`4(${t_} ln ${t_})²`,true,`Oui : ${x_} = ${t_}² et ln ${x_} = 2 ln ${t_}, donc ${x_}(ln ${x_})² = ${t_}² × 4(ln ${t_})² = 4(${t_} ln ${t_})².`],
    [`2(${t_} ln ${t_})²`,false,`Tu as mal développé le carré : (2 ln ${t_})² = 4(ln ${t_})², pas 2(ln ${t_})².`,`(2 ln ${t_})² = 4(ln ${t_})².`],
    [`4(ln ${t_})²`,false,`Tu as oublié le facteur ${x_} = ${t_}² : ${x_}(ln ${x_})² = ${t_}² × 4(ln ${t_})² = 4(${t_} ln ${t_})², pas 4(ln ${t_})².`,`Où est passé ${x_} = ${t_}² ?`]]),
    apres:{tex:[["x(\\ln x)^{2}=4(t\\ln t)^{2}\\to0\\ \\text{quand}\\ t\\to0^{+}","x(ln x)² = 4(t ln t)² → 0 quand t → 0⁺"]]}}},
{cle:'bac-2-inf',beat:8,scene:'etude',set:Z('bac23',{tt:'q1b'}),d:1,sujet:'écrire (ln x)²/x avec t = √x',
  text:[`La première limite est démontrée : même changement de variable pour la seconde.`,{t:`Avec ${t_} = √${x_}, (ln ${x_})²/${x_} s’écrit…`,fort:true}],
  html:ENO23([`b) (0,5) Montrer que ${M(lim0+'x(\\ln x)^2=0','lim x(ln x)² = 0')} et que ${M(limI+'\\dfrac{(\\ln x)^2}{x}=0','lim (ln x)²/x = 0')} <em>(On peut poser\u202f: ${M('t=\\sqrt x','t = √x')})</em>`]),
  pari:{...VF([
    [`4(ln ${t_} / ${t_})²`,true,`Oui : (ln ${x_})²/${x_} = (2 ln ${t_})²/${t_}² = 4(ln ${t_} / ${t_})², et ln ${t_} / ${t_} → 0 quand ${t_} → +∞.`],
    [`4(${t_} ln ${t_})²`,false,`Tu as repris la ligne de la première limite, où ${x_} est au numérateur. Ici ${x_} est au dénominateur : (2 ln ${t_})²/${t_}².`,`Dans (ln x)²/x, x est au dénominateur. Que devient-il avec x = t² ?`],
    [`4${t_}(ln ${t_})²`,false,`Tu as mis ${t_} au numérateur : ${x_} = ${t_}² est au dénominateur, donc ${t_}² en bas, pas ${t_} en haut.`,`x = t² est au dénominateur de (ln x)²/x.`]]),
    apres:{tex:[["\\dfrac{(\\ln x)^{2}}{x}=4\\left(\\dfrac{\\ln t}{t}\\right)^{2}\\to0\\ \\text{quand}\\ t\\to+\\infty","(ln x)²/x = 4(ln t / t)² → 0 quand t → +∞"]],html:'Barème : question 1-b, 0,5 point (barème imprimé du sujet).'}}},
{cle:'bac-2-fin',beat:8,scene:'etude',set:Z('bac23',{tt:'q1d',asy:1}),d:1,sujet:'lim f(x)/x par développement du carré',
  text:['La question 1-c se déduit de 1-b : f tend vers −∞ en 0⁺, et la droite x = 0 est asymptote verticale.','Question 1-d : on étudie f(x)/x.',{t:`Que vaut ${M(limI+'\\dfrac{(1-\\ln x)^2}{x}','lim (1 − ln x)²/x')} ?`,fort:true}],
  html:ENO23([`d) (0,75) Calculer ${M(limI+'f(x)','lim f(x)')}, […]`]),
  deriv:[{tex:'\\dfrac{f(x)}{x}=\\dfrac{(1-\\ln x)^{2}}{x}+\\dfrac2x-\\dfrac{2}{x^{2}}',alt:'f(x)/x = (1 − ln x)²/x + 2/x − 2/x²',r:'Pour x > 0.'}],
  pari:{...VF([
    ['0',true,`Oui : (1 − ln ${x_})²/${x_} = 1/${x_} − 2(ln ${x_})/${x_} + (ln ${x_})²/${x_}, et chaque terme tend vers 0.`],
    ['+∞',false,`Tu as fait l’emporter (1 − ln ${x_})². Développe le carré : chaque terme est un quotient qui tend vers 0.`,`Développe : 1/${x_} − 2(ln ${x_})/${x_} + (ln ${x_})²/${x_}. Que vaut chaque terme ?`],
    ['1',false,`Tu as lu ∞/∞ comme 1. C’est une forme indéterminée : on développe le carré, puis on utilise 1-b, (ln ${x_})²/${x_} → 0, et ln ${x_} / ${x_} → 0.`,`∞/∞ n’est pas 1. Développe le carré, puis utilise 1-b : (ln ${x_})²/${x_} → 0, et ln ${x_} / ${x_} → 0.`]]),
    reveal:[{p:{cb:1},d:1300},{p:{fl:1},d:700}],
    apres:{tex:[["\\dfrac{(1-\\ln x)^{2}}{x}=\\dfrac1x-\\dfrac{2\\ln x}{x}+\\dfrac{(\\ln x)^{2}}{x}\\to0","(1 − ln x)²/x = 1/x − 2(ln x)/x + (ln x)²/x → 0"],["\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x}=0,\\quad\\lim_{x\\to+\\infty}f(x)=+\\infty","lim f(x)/x = 0 et lim f(x) = +∞"]],
      html:`1-d (0,75) : « Calculer ${M(limI+'f(x)','lim f(x)')}, puis montrer que la courbe ${M('(C_f)','(C_f)')} admet une branche parabolique de direction l’axe des abscisses au voisinage de ${M('+\\infty','+∞')} ». Barème : 1-c, 0,5 point ; 1-d, 0,75 point (barèmes imprimés du sujet).`}}},

{cle:'bac-redige',beat:8,scene:'etude',set:Z('bac19',{tt:'q2d'}),d:1,
  text:['Une question neuve, à rédiger seul : Sciences expérimentales, 2019, session normale, problème, première partie.'],
  html:()=>ENONCE([`Soit ${M('f','f')} la fonction numérique définie sur ${M(']0,+\\infty[',']0, +∞[')} par : ${M('f(x)=x+\\dfrac12-\\ln x+\\dfrac12(\\ln x)^2','f(x) = x + 1/2 − ln x + (1/2)(ln x)²')}`,
    `2. d) (0,75) Montrer que ${M('(C)','(C)')} admet au voisinage de ${M('+\\infty','+∞')} une branche parabolique de direction asymptotique la droite ${M('(\\Delta)','(Δ)')} d’équation ${M('y=x','y = x')}`])
    +`<p class="lf-note">On a trouvé avant : ${M(limI+'\\dfrac{(\\ln x)^2}{x}=0','lim (ln x)²/x = 0')} (question 2-c). ${M('(C)','(C)')} est la courbe de ${M('f','f')}.</p>`,
  redige:{sur:0.75,p:{cb:1,dr:1},consigne:'Prends une feuille. Rédige la démonstration, comme au bac. Ensuite, on compare.',
    indices:[`Deux calculs, comme dans la leçon dérivation : la limite de ${f_}(${x_})/${x_}, puis celle de ${f_}(${x_}) − ${x_}.`,`Pour ${f_}(${x_}) − ${x_}, mets ln ${x_} en facteur dans −ln ${x_} + ½(ln ${x_})².`],
    lignes:[
      {t:`J’ai divisé par ${x_} : ${M('\\dfrac{f(x)}{x}=1+\\dfrac{1}{2x}-\\dfrac{\\ln x}{x}+\\dfrac{(\\ln x)^2}{2x}.','f(x)/x = 1 + 1/(2x) − ln x/x + (ln x)²/(2x).')}`,p:0.125},
      {t:`J’ai cité ${M('\\dfrac{\\ln x}{x}\\to0','ln x/x → 0')} et ${M('\\dfrac{(\\ln x)^2}{x}\\to0','(ln x)²/x → 0')}, puis conclu ${M(limI+'\\dfrac{f(x)}{x}=1','lim f(x)/x = 1')}.`,p:0.25},
      {t:`J’ai montré que ${f_}(${x_}) − ${x_} tend vers +∞, en levant la forme indéterminée : ${M('f(x)-x=\\dfrac12+\\ln x\\left(\\dfrac12\\ln x-1\\right),','f(x) − x = 1/2 + ln x (½ ln x − 1),')} où ln ${x_} et ½ ln ${x_} − 1 tendent vers +∞.`,p:0.25},
      {t:`J’ai conclu : la limite de ${f_}(${x_})/${x_} est 1 et celle de ${f_}(${x_}) − ${x_} est infinie, donc (${I('C')}) a une branche parabolique de direction (Δ).`,p:0.125}],
    note:`La forme ${M('f(x)-x=\\dfrac12(\\ln x-1)^2','f(x) − x = ½(ln x − 1)²')} est juste aussi. Le sujet compte 0,75 point pour cette question. Le partage ligne par ligne est le nôtre.`}},

/* ===== 9. le logarithme décimal ===== */
{cle:'log-nom',beat:9,scene:'etude',set:Z('log2',{cb:1,cb2:1}),d:1,sujet:'le logarithme décimal',
  text:['Au programme de maths PC et SVT.','En SM, le cadre de maths ne le demande pas ; la chimie SM s’en sert (pH, pK<sub>A</sub> = −log K<sub>A</sub>).','Le [[log-decimal|logarithme décimal]] compte les puissances de 10.'],
  tex:[["\\log x=\\dfrac{\\ln x}{\\ln 10}","log x = ln x / ln 10"],["\\log 10=1,\\quad\\log\\left(10^{n}\\right)=n","log 10 = 1, log(10ⁿ) = n"]],
  html:()=>`<button type="button" class="ctl-btn alt saut" data-aller="q1">Filière SM : passer à la suite →</button>`},
{cle:'log-calc',beat:9,scene:'etude',set:Z('log2',{cb:1,cb2:1}),d:1,sujet:'log(m × 10^k) = k + log m',
  text:[`log a les mêmes règles que ln : log(${I('ab')}) = log ${I('a')} + log ${I('b')}. On donne log ${T.LOG_CALC.m} ≈ ${fr(T.LOG2,2)}.`,{t:`Que vaut log(${T.LOG_CALC.m} × 10<sup>${T.LOG_CALC.k}</sup>) ?`,fort:true}],
  pari:{...VF([
    [`${T.LOG_CALC.k} + log ${T.LOG_CALC.m} ≈ ${fr(T.LOG_CALC.val,2)}`,true,`Oui : log(${T.LOG_CALC.m} × 10<sup>${T.LOG_CALC.k}</sup>) = log ${T.LOG_CALC.m} + log 10<sup>${T.LOG_CALC.k}</sup> = log ${T.LOG_CALC.m} + ${T.LOG_CALC.k}.`],
    [`${T.LOG_CALC.k}`,false,`Tu as oublié log ${T.LOG_CALC.m} : log(${T.LOG_CALC.m} × 10<sup>${T.LOG_CALC.k}</sup>) = log ${T.LOG_CALC.m} + ${T.LOG_CALC.k}, pas ${T.LOG_CALC.k}.`,`log(ab) = log a + log b. Où est log ${T.LOG_CALC.m} ?`],
    [`ln(${T.LOG_CALC.m} × 10<sup>${T.LOG_CALC.k}</sup>) ≈ ${fr(T.LOG_CALC.lnVal,2)}`,false,`Tu as pris ln à la place de log : avec la base 10, on divise par ln 10, et log 10<sup>${T.LOG_CALC.k}</sup> = ${T.LOG_CALC.k}.`,`ln et log ne sont pas le même logarithme. Lequel donne log 10<sup>${T.LOG_CALC.k}</sup> = ${T.LOG_CALC.k} ?`]]),
    apres:{tex:(q=>[[`\\log(${q.m}\\times10^{${q.k}})=\\log ${q.m}+${q.k}\\approx${T.TN(q.val,2)}`,`log(${q.m} × 10^${q.k}) = log ${q.m} + ${q.k} ≈ ${fr(q.val,2)}`]])(T.LOG_CALC)}}},
{cle:'log-equation',beat:9,scene:'etude',set:Z('log1'),d:1,sujet:'résoudre 10^x = a par log',
  text:[`Pour ${x_} réel, 10<sup>${x_}</sup> est le nombre positif dont le log vaut ${x_} : log(10<sup>${x_}</sup>) = ${x_} (admis).`,'log est strictement croissante.',{t:`10<sup>${x_}</sup> = ${T.LOG_EQ.a} équivaut à…`,fort:true}],
  pari:{...VF([
    [`x = log ${T.LOG_EQ.a} ≈ ${fr(T.LOG_EQ.x,2)}`,true,`Oui : log est strictement croissante, et log(10<sup>${x_}</sup>) = ${x_} : 10<sup>${x_}</sup> = ${T.LOG_EQ.a} équivaut à ${x_} = log ${T.LOG_EQ.a}.`],
    [`x = ${T.LOG_EQ.a / 10}`,false,`Tu as lu 10<sup>${x_}</sup> comme 10${x_}. C’est une puissance : on applique log aux deux membres.`,`10<sup>x</sup> est une puissance, pas le produit 10x. Que donne log appliqué aux deux membres ?`],
    [`x = ln ${T.LOG_EQ.a} ≈ ${fr(T.LOG_EQ.lnx,2)}`,false,`Tu as pris ln à la place de log : pour la base 10, c’est log ${T.LOG_EQ.a} = ln ${T.LOG_EQ.a} / ln 10.`,`ln et log ne sont pas le même logarithme. Lequel donne log(10<sup>x</sup>) = x ?`]]),
    reveal:[{p:{cb:1},d:1200},{p:{pt:1},d:700},{p:{lect:1},d:400}],
    apres:{tex:(q=>[[`10^{x}=${q.a}\\iff x=\\log ${q.a}=${q.k}+\\log ${q.m}\\approx${T.TN(q.x,2)}`,`10ˣ = ${q.a} ⇔ x = log ${q.a} = ${q.k} + log ${q.m} ≈ ${fr(q.x,2)}`],[`10^{x}\\le${q.a}\\iff x\\le\\log ${q.a}`,`10ˣ ≤ ${q.a} ⇔ x ≤ log ${q.a}`]])(T.LOG_EQ)}}},

/* ===== 10. bilan ===== */
{cle:'q1',beat:10,scene:'quiz',set:{qi:0,rv:0},sujet:'ln x / x → 0 : une forme indéterminée',
  text:[`Trois copies fautives, pour finir. Une copie : « ln ${x_} et ${x_} tendent vers +∞, donc lim ln ${x_} / ${x_} = 1. »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    ['forme indéterminée : x l’emporte sur ln x',true,`Oui : ∞/∞ est une forme indéterminée ; ici, ${x_} l’emporte sur ln ${x_} (croissance comparée) et la limite vaut 0.`],
    ['ln x plafonne : il ne tend pas vers +∞',false,`Tu as pris « ralentir » pour « plafonner ». ln ${x_} tend bien vers +∞ : l’erreur est de lire ∞/∞ comme 1.`,`ln(2<sup>n</sup>) = n ln 2 : ln ${x_} a-t-il un plafond ?`],
    ['forme indéterminée : ln x l’emporte sur x',false,`Tu as inversé la croissance comparée : c’est ${x_} qui l’emporte sur ln ${x_}, et la limite vaut 0.`,`Qui l’emporte en +∞, ${x_} ou ln ${x_} ?`]])}},
{cle:'q2',beat:10,scene:'quiz',set:{qi:1,rv:0},sujet:'(ln u)′ = u′/u',
  text:[`Une copie : « (ln(${T.Q2.a}${x_} + ${T.Q2.b}))′ = 1/(${T.Q2.a}${x_} + ${T.Q2.b}). »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`il fallait ${T.Q2.a}/(${T.Q2.a}${x_} + ${T.Q2.b})`,true,`Oui, il manque ${u_}′ : (ln ${u_})′ = ${u_}′/${u_}, avec ${u_} = ${T.Q2.a}${x_} + ${T.Q2.b} et ${u_}′ = ${T.Q2.a}.`],
    [`il fallait ${T.Q2.a}/${x_}`,false,`Tu as appliqué ln′ à ${x_} au lieu de ${u_} : (ln ${u_})′ = ${u_}′/${u_}, et le dénominateur reste ${u_} = ${T.Q2.a}${x_} + ${T.Q2.b}.`,`ln′ s’applique à ${u_} = ${T.Q2.a}${x_} + ${T.Q2.b}, pas à ${x_}. Que devient 1/${u_} ?`],
    [`il fallait −${T.Q2.a}/(${T.Q2.a}${x_} + ${T.Q2.b})²`,false,`Tu as dérivé 1/${u_} au lieu de ln ${u_} : la dérivée de ln ${u_} n’a pas de carré, c’est ${u_}′/${u_}.`,`(ln u)′ = u′/u. Où serait le carré ?`]]),
    apres:{html:`(ln ${u_})′ = ${u_}′/${u_} = ${T.Q2.a}/(${T.Q2.a}${x_} + ${T.Q2.b}).`}}},
{cle:'q3',beat:10,scene:'quiz',set:{qi:2,rv:0},sujet:'une croissance comparée sans forme indéterminée',
  text:[`Une copie : « lim ln ${x_} / ${x_} = 0 en 0⁺, par croissance comparée. »`,{t:'Quelle est son erreur ?',fort:true}],
  pari:{label:'Réponds',reveal:[{p:{rv:2},d:1500}],...VF([
    [`ln ${x_} → −∞ et 1/${x_} → +∞ : la limite vaut −∞`,true,`Oui : en 0⁺, ln ${x_} → −∞ et 1/${x_} → +∞ : le produit tend vers −∞.`],
    [`−∞ sur 0⁺ est indéterminé : on ne peut pas conclure`,false,`Tu as vu une forme indéterminée là où il n’y en a pas : diviser par ${x_} → 0⁺, c’est multiplier par 1/${x_} → +∞, et −∞ × (+∞) donne −∞.`,`Écris ln ${x_} / ${x_} = ln ${x_} × 1/${x_}. Que fait chaque facteur en 0⁺ ?`],
    [`1/${x_} → +∞ l’emporte : la limite vaut +∞`,false,`Tu as oublié le signe de ln ${x_} près de 0 : il est négatif. Le produit tend vers −∞.`,`ln ${x_} est négatif sur ]0, 1[. Que devient le signe du produit ?`]])}},
{cle:'fin',beat:10,scene:'end',set:{n:0},seq:[{p:{n:6},d:3400,w:300}],
  text:['Fin de la leçon « La fonction logarithme népérien : étude et limites ».'],html:()=>profileHTML()}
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
  tendvers:{t:'tend vers',d:'« <i>h</i> tend vers 0 » : <i>h</i> devient aussi proche de 0 qu’on veut, sans jamais valoir 0. On écrit <i>h</i> → 0.'},
  'croissances-comparees':{t:'croissances comparées',d:'En +∞, toute puissance de <i>x</i> l’emporte sur ln <i>x</i> : ln <i>x</i> / <i>x</i><sup><i>n</i></sup> → 0. En 0⁺, <i>x</i><sup><i>n</i></sup> ln <i>x</i> → 0. Une forme indéterminée « ∞/∞ » ou « 0 × ∞ » se lève par cette comparaison, jamais en lisant « 1 » ou « 0 » d’avance.'},
  'branche-parabolique':{t:'branche parabolique',d:'Quand <i>f</i>(<i>x</i>) tend vers l’infini en +∞ et que <i>f</i>(<i>x</i>)/<i>x</i> tend vers 0, la courbe admet une branche parabolique de direction l’axe des abscisses ; si <i>f</i>(<i>x</i>)/<i>x</i> tend vers l’infini, de direction l’axe des ordonnées ; si <i>f</i>(<i>x</i>)/<i>x</i> tend vers un réel <i>a</i> non nul et <i>f</i>(<i>x</i>) − <i>ax</i> vers l’infini, de direction la droite <i>y</i> = <i>ax</i>. Dans tous ces cas, ce n’est pas une asymptote.'},
  'log-decimal':{t:'logarithme décimal',d:'log <i>x</i> = ln <i>x</i> / ln 10, pour <i>x</i> &gt; 0. Il vérifie log 10 = 1 et log(10<sup><i>n</i></sup>) = <i>n</i>. Il sert en chimie : pH = −log[H₃O⁺], p<i>K</i><sub>A</sub> = −log <i>K</i><sub>A</sub>.'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const Q=[['q1','ln x / x → 0 : une forme indéterminée','exercice 2'],['q2','(ln u)′ = u′/u','exercice 3'],['q3','une croissance comparée sans forme indéterminée','exercice 2']];
  const res=Q.map(([k])=>ctx.juste(k));
  const {phrase}=ctx.bilan();
  const r=k=>ctx.rep(k),paris=[];
  if(r('feuille-pari')!=null)paris.push(r('feuille-pari')===2?'tu avais parié qu’elle plafonne : elle monte sans fin':'tu avais vu que la courbe finit par atteindre 25 cm');
  if(r('position-pari')!=null)paris.push(r('position-pari')===0?'tu avais vu que la courbe reste sous sa tangente':'la position sous la tangente t’a surpris');
  if(r('mercator')!=null)paris.push(r('mercator')===0?'tu avais lu le premier terme de Mercator':'le premier terme de Mercator t’a surpris');
  if(r('course-pari')!=null)paris.push(r('course-pari')===0?'tu avais vu que ln x / x tend vers 0':'la course de ln x / x t’a surpris');
  const ligne=`${phrase}${paris.length?` Tes paris : ${paris.join(' ; ')}.`:''}`;
  const rows=res.map((ok,i)=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${Q[i][1]} : ${Q[i][2]}</li>`).join('')
    +'<li>· les limites aux bornes : exercice 1</li><li>· la tangente en 1 : exercice 4</li><li>· ln x ≤ x − 1 : exercice 5</li><li>· la branche infinie : exercice 6</li><li>· l’étude complète : exercice 7</li><li>· en PC et SVT, le logarithme décimal : exercice 8</li>';
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/ln-fonction/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- contrôles par étape ---------- */
const resetS=()=>{S.hOk=false;S.hMontre=false;S.hEssais=0;S.hDispo=false;S.hVus=[0];};
resetS();
let minuteurH=null,boucle=0;
// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape();if(!z||!st||st.cle!=='savoir')return;
  if(ctx.juste('savoir')===true&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="sans-fin">Passer à la suite →</button>`;}
const nl=T.H_CRANS.length;
const reponseCran=h=>{
  const base=T.lectureH(h);
  if(h<T.H_PARI)return base;
  const r=ctx.rep('feuille-pari');
  const pari=r===0?'Tu avais parié « à quelques mètres » : c’est bien plus loin.':r===1?'Tu avais parié « plus loin que la Lune » : c’est presque deux fois sa distance.':r===2?'Tu avais parié qu’elle plafonne : elle y arrive, mais très loin.':'';
  return `${base}, presque deux fois la distance Terre-Lune (${T.fr(T.LUNE_KM,0)}${T.NB}km). ${pari} <b>Elle y arrive, mais très loin.</b>`;
};
const CTL={
  saut:{html:()=>'<div id="saut"></div>',init(){majSaut();}},
  // h : la hauteur visée, à cinq crans ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend le cran 25
  h:{html:()=>`<div class="ctl"><label class="sl"><span>Hauteur visée : <output id="oh"></output></span><input id="rh" type="range" min="0" max="${nl-1}" step="1" value="0"></label></div><p class="ctl-note" id="hfb"></p><button type="button" class="ctl-btn alt${S.hDispo&&!S.hOk&&!S.hMontre?'':' lf-cache'}" id="hmontre"${S.hMontre||S.hOk?' disabled hidden':''}>Montre-moi</button>`,
    init(){const sc=scenes.course,rh=$('#rh'),bt=$('#hmontre');
      const dispo=()=>{if(S.hOk||S.hMontre)return;S.hDispo=true;const b=$('#hmontre');if(b)b.classList.remove('lf-cache');};
      const pose=i=>{sc.p.mode='feuille';sc.p.h=T.H_CRANS[i];sc.p.pt=1;sc.p.lect=1;sc.render();};
      const sync=()=>{if(!$('#oh'))return;const i=+rh.value,h=T.H_CRANS[i];$('#oh').textContent=`${h}${T.NB}cm`;
        if(h>=T.H_PARI&&!S.hOk&&!S.hMontre){S.hOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();}
        $('#hfb').innerHTML=ty(reponseCran(h).replace(/\*([^*]+)\*/g,'<i>$1</i>'));};
      rh.addEventListener('input',()=>{ctx.stop();pose(+rh.value);sync();});
      rh.addEventListener('change',()=>{if(S.hOk||S.hMontre)return;S.hEssais++;if(S.hEssais>=2)dispo();});
      bt.addEventListener('click',()=>{if(S.hOk||S.hMontre)return;S.hMontre=true;bt.disabled=true;bt.hidden=true;ctx.majNav();ctx.stop();
        const mon=++boucle;(async()=>{for(let i=+rh.value;i<nl;i++){if(mon!==boucle||!$('#rh'))return;rh.value=i;pose(i);sync();await ctx.wait(900);}sync();})();});
      pose(+rh.value);sync();
      clearTimeout(minuteurH);minuteurH=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='feuille-curseur')dispo();},20000);}},
};
// « Passer à l'énigme » ; après un choix (clic ou touche), le noyau a rendu la réponse : on relit la réussite
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(b&&root.contains(b)){const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}return;}setTimeout(majSaut,0);};
const surToucheL=()=>setTimeout(majSaut,0);
root.addEventListener('click',surSaut);window.addEventListener('keydown',surToucheL);
return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,profileHTML,
  reset(){resetS();},
  plain:s=>s.replace(/\+∞/g,' plus l’infini').replace(/−∞/g,' moins l’infini').replace(/≤/g,' inférieur ou égal à ').replace(/≥/g,' supérieur ou égal à ').replace(/≠/g,' différent de ').replace(/⟹/g,' donc ').replace(/√/g,' racine de ').replace(/→/g,' tend vers '),
  demonter(){boucle++;clearTimeout(minuteurH);root.removeEventListener('click',surSaut);window.removeEventListener('keydown',surToucheL);}};
});
}
