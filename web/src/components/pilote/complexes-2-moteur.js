/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, deuxième partie » : tourner et agrandir (format v3). Plan d'auteur :
 * docs/refonte/specs/nombres-complexes-2.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Dix parties : l'énigme (multiplier par 1 + i tourne ET agrandit), ce qu'il faut savoir (les angles orientés),
 * l'argument et les formes trigonométrique et exponentielle, multiplier (la règle du produit, le quotient, la somme,
 * le conjugué), les puissances (Moivre, avec la pause et le rappel), le retour à l'énigme, les transformations
 * (rotation, homothétie, translation, centre), la géométrie par un quotient (angle, nature, alignement), la fin de deux
 * exercices du bac (2018 commenté, 2019 à compléter), puis le bilan. La séance suivante (linéarisation, formules
 * d'Euler, ensembles de points, racines n-ièmes) est annoncée à la fin.
 *
 * Les scènes vivent dans complexes-2-scenes-{a,b,c}.js, les outils et les nombres dans complexes-2-outils.js (corps
 * exact dans complexes-2-corps.js) ; le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans
 * noyau.js. Aucune valeur numérique affichée n'est tapée à la main : elle sort d'un calcul de complexes-2-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./complexes-2-autrement";
import * as T from "./complexes-2-outils";
import { scenesA } from "./complexes-2-scenes-a";
import { scenesB } from "./complexes-2-scenes-b";
import { scenesC } from "./complexes-2-scenes-c";

const { fr, ent, M, H: h, S: sv, TX: tx, MZ, MA, AH, C, ci, cmul, cadd, csub, cdiv, cscal, cconj, cneg, cre, cim, polStr, expStr, modStr, mod2Q, Q } = T;
const NNB = " ";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {clamp,scenes,hooks,S}=ctx;
const $=ctx.$;
const O=T.outilsScene(ctx);
const {ty}=O;

/* ---------- petits morceaux de texte ---------- */
const I='<i>i</i>', Z='<i>z</i>', ZP='<i>z</i>′';
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const sub=(b,e)=>`${b}<sub>${e}</sub>`;
const EI=a=>sup('<i>e</i>',`<i>i</i>${a}`);                               // e^{iθ} avec un angle écrit
const EK=k=>expStr(k,'html');                                             // e^{ikπ/12}
const NW=s=>`<span class="nw">${s}</span>`;
const vec=s=>M(`\\overrightarrow{${s.replace('Ω','\\Omega ')}}`,`${s}⃗`);                         // AB⃗
const lst=a=>a.join(' et ');
const fq=q=>q[1]===1?String(q[0]):`\\dfrac{${q[0]}}{${q[1]}}`;                // une fraction en TeX
const CS=k=>{const [c,s]=T.cosSin(k);return {c:T.rStr(c),s:T.rStr(s)};};      // cos et sin de kπ/12
const R24=cscal(2,T.fromPolar(1,2));
const KI=T.argK(ci);                                                        // l'argument de i : π/2                                         // √3 + i : la rotation du sujet 2024

/* les trois copies du bilan (scène `quiz`) : la copie, puis ce que la révélation en dit */
const PIEGES=[
  {tag:'Copie 1 sur 3',big:`(*c* − *a*)/(*b* − *a*) = ${T.S(T.Q1.q)}`,r1:`arg ${T.S(T.Q1.q)} ≡ ${T.AS(T.Q1.k)} : rectangle en *A*`,r2:`|${T.S(T.Q1.q)}| = ${T.Q1.m} : *AC* = ${T.Q1.m}*AB*, pas isocèle`},
  {tag:'Copie 2 sur 3',big:`*z*′ = ${T.S(T.Q2.a)}*z* + ${T.cre(T.Q2.b)}`,r1:`ω = ${T.cre(T.Q2.b)} / (1 − ${T.S(T.Q2.a)})`,r2:`ω = ${T.S(T.Q2.om)}`},
  {tag:'Copie 3 sur 3',big:`${fr(T.Q3.r,0)}(cos ${T.piQ(T.Q3.al)} + *i* sin ${T.piQ(T.Q3.al)})`,r1:`une forme trigonométrique exige *r* > 0`,r2:`${-T.Q3.r}(cos ${T.piQ(T.Q3.ok)} + *i* sin ${T.piQ(T.Q3.ok)})`}];
scenesA(ctx,O);
scenesB(ctx,O);
scenesC(ctx,O,PIEGES);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'L’argument',court:'Argument'},{name:'Multiplier',court:'Produit'},{name:'Les puissances',court:'Moivre'},{name:'Retour à l’énigme',court:'Retour'},{name:'Les transformations',court:'Transfos'},{name:'La géométrie par les complexes',court:'Géométrie'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}
];
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
// l'état complet de la scène `plan` : chaque étape repart de zéro, rien n'est hérité de l'étape d'avant
const P0={vue:0,cadre:'',axeI:1,lab:1,z:'z0',zv:0,zl:'',zp:'',geste:'',u:0,rc:'O',rth:'a0',rk:'1',eq:0,mlab:'',seg:0,lv:0,t1:'',t2:'',sub:'',pts:'',pv:0,opts:'',ov:0,arcs:'',ar:0,tri:'',trv:0,eg:0,spir:-1,proj:0,rl:'',rv:0};
const PL=o=>({...P0,...o});
const Z0=T.Z0, W1=T.W1;
const MZ0=`M(${T.S(Z0)})`;                                                // « M(3 + 2i) » dans la scène
const lect=(a,b)=>({t1:`*OM* = ${a}`,t2:`*OM*′ = ${b}`});
const L_ENIGME=lect(T.OM0,T.OMP0);
const FA=T.FA, ROT=T.ROT, CENT=T.CENT, HOMO=T.HOMO, ANG=T.ANG, NAT=T.NAT, ALG=T.ALG, B18=T.BAC18, B19=T.BAC19;
const FA_SUB=`*a* : module ${T.modStr(Q(FA.r2,1),'svg')}, argument ${T.AS(FA.k)}`;
const FA_PL=PL({z:'fa',zv:1,geste:'rot',rc:'O',rth:`a${FA.k}`,rk:'2',u:1,mlab:'M′',seg:1,lv:1,sub:FA_SUB,...lect(T.MODS(W1),T.MODS(FA.az))});

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'ou-va',beat:0,scene:'plan',d:1,set:PL({z:'z0',zv:1,geste:'rot',rc:'O',rth:`a${T.K_W1}`,rk:'r2',u:0,opts:'ouva',ov:1,mlab:'M′',sub:`Multiplier par ${T.S(W1)}`,zp:'b',...L_ENIGME}),sujet:'multiplier par 1 + i',
  text:['Dans la leçon précédente, multiplier par i faisait tourner le point d’un quart de tour autour de O.',`Multiplie maintenant ${Z} = ${h(Z0)} par ${h(W1)}.`,{t:`Où arrive le point M′ d’affixe (${h(W1)})${Z} ?`,fort:true}],
  pari:{...VF([
    [`en A, au point d’affixe ${h(T.IZ0)}`,false,`Tu as fait un quart de tour, comme pour ${I}. Mais le facteur est ${h(W1)}, pas ${I} : le produit se développe.`,`Développe (${h(W1)})(${h(Z0)}) avec ${sup(I,2)} = −1 : quelle partie réelle trouves-tu ?`],
    [`en B, au point d’affixe ${h(T.P0)}`,true,`Oui : (${h(W1)})(${h(Z0)}) = ${cre(Z0)} + ${cim(Z0)}${I} + ${cre(Z0)}${I} + ${cim(Z0)}${sup(I,2)} = ${h(T.P0)}.`],
    [`en C, au point d’affixe ${h(T.T0)}`,false,`Tu as ajouté ${h(W1)} : c’est la translation de la leçon précédente. Ici, on multiplie.`,`${Z} + (${h(W1)}) ou (${h(W1)}) × ${Z} : lequel cherche-t-on ?`]]),
    reveal:[{p:{u:1,seg:1,lv:1},d:1800}],
    apres:{html:`Le point a tourné autour de O, et il s’est éloigné : OM′ = ${T.modStr(T.RET.mod,'html')} × OM. Ni quart de tour, ni translation. La spirale montre le résultat du calcul, rien de plus.`}}},
{cle:'wessel',beat:0,scene:'plan',d:1,tag:'1797',set:PL({z:'z0',zv:1,zl:MZ0,geste:'rot',rc:'O',rth:`a${T.K_W1}`,rk:'r2',u:1,mlab:'M′',seg:1,lv:1,pts:'w1',pv:1,arcs:'wessel',ar:0,sub:'Une règle sur les directions',...L_ENIGME}),sujet:'la règle de Wessel sur les angles',
  text:['En 1797, l’arpenteur norvégien Caspar Wessel, au service du Danemark, manie des segments qui ont une longueur et une direction.','Pour leur produit, il pose une règle de directions.',`Le cas que tu connais : ${I} fait l’angle ${AH(KI)} avec l’axe des réels, et ${I}${Z} est ${Z} tourné de ${AH(KI)}.`,{t:`D’après la figure, la direction de ${NW(`(${h(W1)})${Z}`)} s’obtient…`,fort:true}],
  pari:{...VF([
    [`en multipliant l’angle de ${Z} par celui de ${NW(h(W1))}`,false,`Le cas de ${I} le réfute : multiplier l’angle de ${Z} par ${AH(KI)} ne donne pas ${Z} tourné de ${AH(KI)}. Sur la figure, l’écart entre les deux arcs est celui de ${h(W1)}.`,`Pour ${I}, l’angle de ${I}${Z} est celui de ${Z} plus ${AH(KI)} : multiplier les angles redonne-t-il ce résultat ?`],
    [`en ajoutant à l’angle de ${Z} celui de ${NW(h(W1))}`,true,`Oui : l’arc de ${Z} à (${h(W1)})${Z} vaut l’arc de l’axe à ${h(W1)}, soit ${AH(T.K_W1)}.`],
    [`en retranchant à l’angle de ${Z} celui de ${NW(h(W1))}`,false,`Tu as retranché l’angle de ${h(W1)} : sur la figure, OM′ est plus écarté de l’axe des réels que OM, de l’arc de ${h(W1)}. Cet arc s’ajoute à l’angle de ${Z}.`,`Sur la figure, OM′ est-il plus ou moins écarté de l’axe des réels que OM ?`]]),
    reveal:[{p:{ar:1},d:1500}],
    apres:{html:`Wessel pose que la direction du produit s’écarte de celle d’un facteur autant que l’autre facteur s’écarte de l’axe : les angles depuis l’axe s’ajoutent. Et les longueurs se multiplient : ${T.OM0H} × ${modStr(T.RET.mod,'html')} = ${T.OMP0H}. <b>Multiplier, c’est tourner et agrandir.</b> Deux questions restent ouvertes : cette règle vaut-elle pour tous les nombres, et pourquoi ? Comment lire, sur un nombre, l’angle dont il fait tourner et le facteur dont il agrandit ?`}}},
/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'savoir',set:{q:1,qr:0,r1:0,r2:0,r3:0},ctl:'saut',sujet:'la mesure principale d’un angle',
  text:['Avant de répondre, un test sur les angles orientés. Réussi du premier coup, il te permet de passer le rappel.',{t:`Quelle est la mesure principale de ${AH(T.SAV.k)}, dans ${M('\\left]-\\pi\\,;\\,\\pi\\right]',']−π ; π]')} ?`,fort:true}],
  verifie:{...VF([
    [M(T.angStr(T.SAV.ok,'tex'),AH(T.SAV.ok)),true,`Oui : ${AH(T.SAV.k)} − 2π = ${AH(T.SAV.ok)}. Un tour complet vaut 2π, on le retranche.`],
    [MA(T.SAV.moinsPi),false,`Tu as retranché π. Pour tomber dans ]−π ; π], on retranche un tour complet, c’est-à-dire 2π.`,'Quelle est la valeur d’un tour complet ? Retranche-la à l’angle de départ.'],
    [MA(T.SAV.inverse),false,`Tu as calculé 2π − ${AH(T.SAV.k)} : la soustraction est à l’envers. On retranche le tour à l’angle : ${AH(T.SAV.k)} − 2π.`,`Quel est le plus grand, ${AH(T.SAV.k)} ou 2π ? Quel est donc le signe de ${AH(T.SAV.k)} − 2π ?`]]),reveal:[{p:{qr:1},d:700}]}},
{cle:'sav-rappel',beat:1,scene:'savoir',set:{q:0,qr:0},seq:[{p:{r1:1},d:700,w:200},{p:{r2:1},d:700,w:600},{p:{r3:1},d:700,w:600}],
  text:['Trois faits serviront dans toute la leçon.',{t:'Les valeurs remarquables du cosinus et du sinus.',a:0},{t:'Le module est la distance de O au point.',a:1},{t:`Multiplier par ${I}, c’est tourner d’un quart de tour.`,a:2}]},

/* ===== 2. l'argument ===== */
{cle:'argument',beat:2,scene:'plan',d:1,set:PL({z:'z0',zv:1,zl:MZ0,arcs:'argz',ar:1,rv:1,sub:'L’argument d’un complexe'}),sujet:'l’argument',
  text:[`Pour ${Z} ≠ 0 d’image M, un [[argument|argument]] de ${Z} est une mesure de l’angle orienté ${M('(\\vec{u},\\overrightarrow{OM})','(u⃗, OM⃗)')}.`,`Il est défini à 2π près : ${M('\\arg(z)\\equiv\\theta\\ [2\\pi]','arg(z) ≡ θ [2π]')}.`,`Ainsi arg(${h(W1)}) ≡ ${AH(T.K_W1)} [2π].`,'Le nombre 0 n’a pas d’argument.']},
{cle:'trigo',beat:2,scene:'plan',d:1,set:PL({z:'z0',zv:1,zl:MZ0,arcs:'trigo',ar:1,proj:1,rv:1,rl:'*r*',sub:'Lire un module et un argument'}),sujet:'la forme trigonométrique',
  text:[`M est à la distance <i>r</i> = |${Z}| de O, dans la direction θ.`,`Donc ${NW('<i>a</i> = <i>r</i> cos θ')} et ${NW('<i>b</i> = <i>r</i> sin θ')}, et ${Z} = ${NW(`<i>r</i>(cos θ + ${I} sin θ)`)} : la [[trigo|forme trigonométrique]], avec <i>r</i> &gt; 0.`]},
{cle:'arg-calc',beat:2,scene:'plan',d:1,set:PL({z:'argc',zv:0,zp:'g',arcs:'argc',ar:0,sub:'Un argument'}),sujet:'un argument avec les deux signes',
  text:[`${Z} = ${h(T.ARGC.z)}, et |${Z}| = ${ent(T.ARGC.r)}.`,{t:`Un argument de ${Z} ?`,fort:true}],
  pari:{...VF([
    [MA(T.ARGC.k),true,`Oui : ici cos θ = ${CS(T.ARGC.k).c} et sin θ = ${CS(T.ARGC.k).s} placent M en bas à gauche, à ${AH(-T.ARGC.k)} sous l’axe : θ = ${AH(T.ARGC.k)}.`],
    [MA(T.ARGC.arccos),false,`Tu as lu le cosinus seul : arccos(${CS(T.ARGC.k).c}) = ${AH(T.ARGC.arccos)} place M en haut. Avec sin θ &lt; 0, M est en bas.`,`Tu as lu le seul cosinus. Que dit le signe de sin θ : dans quelle moitié du plan est M ?`],
    [MA(T.ARGC.arctan),false,`Tu as calculé arctan(b/a) = ${AH(T.ARGC.arctan)}. La tangente ne voit pas le quadrant : −√3 − ${I} et √3 + ${I} ont la même.`,`tan θ ne voit pas le quadrant. Que disent les signes de cos θ et de sin θ : dans quel quart du plan est M ?`]]),
    reveal:[{p:{zv:1,ar:1,rv:1},d:1400}],
    apres:{html:`cos θ = ${NW(CS(T.ARGC.k).c)} et sin θ = ${NW(CS(T.ARGC.k).s)} : les deux signes placent M en bas à gauche. ${Z} = ${NW(`${T.modStr(Q(T.ARGC.r**2,1))}(cos(${AH(T.ARGC.k)}) + ${I} sin(${AH(T.ARGC.k)}))`)}.`}}},
{cle:'expo',beat:2,scene:'plan',d:1,set:PL({z:'argc',zv:1,zp:'g',arcs:'argc',ar:1,rv:1,sub:'Une écriture plus courte'}),sujet:'la forme exponentielle',
  text:[`On note ${EI('θ')} = cos θ + ${I} sin θ.`,`Alors ${Z} = <i>r</i>${EI('θ')} : la [[forme-expo|forme exponentielle]].`,`Ainsi ${h(T.ARGC.z)} = ${polStr(T.ARGC.mod2,T.ARGC.k,'html')}.`,'La notation se justifie dans la partie suivante.']},
{cle:'vers-alg',beat:2,scene:'plan',d:1,set:PL({z:'valg',zv:0,zp:'g',arcs:'valg',ar:0,sub:'Retour à la forme algébrique'}),sujet:'de la forme exponentielle à la forme algébrique',
  text:[`${Z} = ${polStr(Q(T.VALG.r2,1),T.VALG.k,'html')}.`,{t:`La forme algébrique de ${Z} ?`,fort:true}],
  pari:{...VF([
    [h(T.VALG.z),true,`Oui : ${NW(`${T.VALG.m}(cos ${AH(T.VALG.k)} + ${I} sin ${AH(T.VALG.k)}) = ${T.VALG.m}(${CS(T.VALG.k).c} + ${I}${CS(T.VALG.k).s})`)} = ${NW(h(T.VALG.z))}.`],
    [h(T.VALG.inverse),false,`Tu as pris le sinus pour la partie réelle. Dans ${EI('θ')} = cos θ + ${I} sin θ, le cosinus est la partie réelle.`,`${EI('θ')} = cos θ + ${I} sin θ : lequel des deux donne la partie réelle ?`],
    [h(T.VALG.quadrant),false,`Tu as lu cos ${AH(T.VALG.k)} comme cos ${AH(12-T.VALG.k)} : le signe du quadrant est perdu. ${AH(T.VALG.k)} est en haut à gauche.`,`${AH(T.VALG.k)} est en haut à gauche : quel est le signe de son cosinus ?`]]),
    reveal:[{p:{zv:1,ar:1,rv:1},d:1400}],
    apres:{html:`${NW(`${T.VALG.m}(cos ${AH(T.VALG.k)} + ${I} sin ${AH(T.VALG.k)}) = ${T.VALG.m}(${CS(T.VALG.k).c} + ${I}${CS(T.VALG.k).s})`)} = ${NW(h(T.VALG.z))}. Au bac : « Ecrire a sous forme algébrique » (SExp 2021, Q2a, a = ${EK(2)}).`}}},

/* ===== 3. multiplier ===== */
{cle:'fois-a',beat:3,scene:'plan',d:1,set:PL({z:'fa',zv:1,geste:'rot',rc:'O',rth:`a${FA.k}`,rk:'2',u:0,opts:'foisa',ov:1,arcs:'fois',ar:0,mlab:'M′',sub:FA_SUB,...lect(T.MODS(W1),T.MODS(FA.az))}),sujet:'multiplier par un nombre de module et d’argument donnés',
  text:[`Le module de <i>a</i> est ${T.modStr(Q(FA.r2,1))}, son argument ${AH(FA.k)}, et ${Z} = ${h(W1)}.`,{t:`Où arrive le point d’affixe <i>a</i>${Z} ?`,fort:true}],
  pari:{...VF([
    ['en C',true,`Oui : C est tourné de ${AH(FA.k)} et ${T.modStr(Q(FA.r2,1))} fois plus loin de O. Le module ${T.modStr(Q(FA.r2,1))} agrandit, l’argument ${AH(FA.k)} fait tourner.`],
    ['en A',false,`A est tourné de ${AH(FA.k)} mais à la même distance de O : tu as oublié le module ${T.modStr(Q(FA.r2,1))}.`,`Le module de <i>a</i> est ${T.modStr(Q(FA.r2,1))} : de combien le point s’éloigne-t-il de O ?`],
    ['en B',false,`B est deux fois plus loin de O, sans tourner : tu as oublié l’argument ${AH(FA.k)}.`,`L’argument de <i>a</i> est ${AH(FA.k)} : le point tourne-t-il ?`]]),
    reveal:[{p:{u:1,ar:1,seg:1,lv:1},d:1800}],
    apres:{html:`<i>a</i>${Z} = (${h(FA.a)})(${h(W1)}) = ${h(FA.az)}.`}}},
{cle:'fois-a-curseur',beat:3,scene:'plan',d:1,set:{...FA_PL,ov:0},ctl:'a',need:()=>!!(S.aOk||S.aMontre),needLabel:'Fais glisser le module et l’argument d’abord',sujet:'le module règle la distance, l’argument l’angle',
  text:[`Fais glisser le module de <i>a</i>, puis son argument.`,{t:`Regarde où va le point <i>a</i>${Z}.`,fort:true}]},
{cle:'produit',beat:3,scene:'plan',d:1,set:{...FA_PL,sub:'Multiplier par a'},sujet:'le produit sous forme trigonométrique',
  text:[`Prends deux nombres non nuls ${Z} et ${ZP} sous forme trigonométrique, et calcule ${Z}${ZP}.`],
  deriv:[{tex:"zz'=rr'(\\cos\\theta+i\\sin\\theta)(\\cos\\theta'+i\\sin\\theta')",alt:`${Z}${ZP} = <i>rr</i>′(cos θ + ${I} sin θ)(cos θ′ + ${I} sin θ′)`,r:`${Z} = <i>r</i>(cos θ + ${I} sin θ), ${ZP} = <i>r</i>′(cos θ′ + ${I} sin θ′) : on regroupe les modules.`},
    {tex:"\\begin{aligned}=\\;&rr'\\bigl[(\\cos\\theta\\cos\\theta'-\\sin\\theta\\sin\\theta')\\\\&+i(\\sin\\theta\\cos\\theta'+\\cos\\theta\\sin\\theta')\\bigr]\\end{aligned}",alt:`= <i>rr</i>′[(cos θ cos θ′ − sin θ sin θ′) + ${I}(sin θ cos θ′ + cos θ sin θ′)]`,r:`On développe, avec ${sup(I,2)} = −1.`}],
  pari:{label:`La ligne suivante${NNB}?`,
    apres:{tex:[["|zz'|=|z|\\times|z'|",`|${Z}${ZP}| = |${Z}| × |${ZP}|`],["\\arg(zz')\\equiv\\arg z+\\arg z'\\ [2\\pi]",`arg(${Z}${ZP}) ≡ arg ${Z} + arg ${ZP} [2π]`],["re^{i\\theta}\\times r'e^{i\\theta'}=rr'e^{i(\\theta+\\theta')}",`<i>r</i>${EI('θ')} × <i>r</i>′${EI('θ′')} = <i>rr</i>′${sup('<i>e</i>',`<i>i</i>(θ + θ′)`)}`]],html:`C’est pour cela qu’on écrit ${EI('θ')} : les exposants s’ajoutent, comme pour une exponentielle. <b>Les modules se multiplient, les arguments s’ajoutent.</b>`},
    ...VF([
    [M("rr'[\\cos(\\theta-\\theta')+i\\sin(\\theta-\\theta')]","<i>rr</i>′[cos(θ − θ′) + <i>i</i> sin(θ − θ′)]"),false,`Tu as pris les deux formules de différence. Avec un signe moins entre les produits de cosinus, c’est cos(<i>a</i> + <i>b</i>) ; avec un signe plus entre les produits mixtes, c’est sin(<i>a</i> + <i>b</i>).`,`cos θ cos θ′ − sin θ sin θ′ : quelle formule de trigonométrie reconnais-tu ?`],
    [M("rr'[\\cos(\\theta+\\theta')+i\\sin(\\theta+\\theta')]","<i>rr</i>′[cos(θ + θ′) + <i>i</i> sin(θ + θ′)]"),true,`Oui : ce sont les formules d’addition. Le module de ${Z}${ZP} est <i>rr</i>′, et θ + θ′ en est un argument.`],
    [M("rr'[\\cos(\\theta-\\theta')+i\\sin(\\theta+\\theta')]","<i>rr</i>′[cos(θ − θ′) + <i>i</i> sin(θ + θ′)]"),false,`Tu as pris la formule de cos(<i>a</i> − <i>b</i>). Avec un signe moins entre les deux produits, c’est cos(<i>a</i> + <i>b</i>).`,`cos(<i>a</i> + <i>b</i>) = cos <i>a</i> cos <i>b</i> … sin <i>a</i> sin <i>b</i> : quel signe ?`]])}},
{cle:'quotient',beat:3,scene:'plan',d:1,set:{...FA_PL,sub:'Un quotient'},sujet:'le quotient de deux complexes',
  text:[`${Z} et ${ZP} non nuls. Écris ${Z} = (${Z}/${ZP}) × ${ZP} et applique la règle du produit.`,{t:`|${Z}/${ZP}| et arg(${Z}/${ZP}) ?`,fort:true}],
  pari:{...VF([
    [`|${Z}|/|${ZP}| et arg ${Z} − arg ${ZP}`,true,`Oui : |${Z}| = |${Z}/${ZP}| × |${ZP}| donne le quotient des modules, et arg ${Z} ≡ arg(${Z}/${ZP}) + arg ${ZP} donne la différence des arguments.`],
    [`|${Z}|/|${ZP}| et arg ${ZP} − arg ${Z}`,false,`Tu as renversé la différence des arguments : arg ${Z} ≡ arg(${Z}/${ZP}) + arg ${ZP}, donc arg(${Z}/${ZP}) = arg ${Z} − arg ${ZP}.`,`Dans arg ${Z} ≡ arg(${Z}/${ZP}) + arg ${ZP}, qui est seul d’un côté ?`],
    [`|${Z}| − |${ZP}| et arg ${ZP} − arg ${Z}`,false,`Les modules se divisent, ils ne se retranchent pas, et la différence des arguments est à l’envers : |${Z}| = |${Z}/${ZP}| × |${ZP}| et arg ${Z} ≡ arg(${Z}/${ZP}) + arg ${ZP}.`,`Le produit multiplie les modules : que fait le quotient ?`]]),
    apres:{tex:[["|z/z'|=\\dfrac{|z|}{|z'|}",`|${Z}/${ZP}| = |${Z}|/|${ZP}|`],["\\arg\\dfrac{z}{z'}\\equiv\\arg z-\\arg z'\\ [2\\pi]",`arg(${Z}/${ZP}) ≡ arg ${Z} − arg ${ZP} [2π]`],["\\dfrac{1}{z}=\\dfrac{1}{r}e^{-i\\theta}",`1/${Z} = (1/<i>r</i>)${sup('<i>e</i>',`−<i>i</i>θ`)}`]]}}},
{cle:'somme-arg',beat:3,scene:'plan',d:1,set:PL({z:'sg',zv:0,pts:'sg0',pv:1,arcs:'sg',ar:0,zp:'u',sub:`L’argument de ${T.S(T.SG.z)}`}),sujet:'l’argument d’une somme',
  text:[`arg(${h(T.ZS.sg1)}) ≡ ${AH(T.argK(T.ZS.sg1))} et arg(${I}) ≡ ${AH(KI)} [2π].`,{t:`Un argument de ${h(T.SG.z)} ?`,fort:true}],
  pari:{...VF([
    [AH(T.SG.k),true,`Oui : |${h(T.SG.z)}| = ${T.MOD(T.SG.z)}, cos θ = ${CS(T.SG.k).c} et sin θ = ${CS(T.SG.k).s} donnent θ = ${AH(T.SG.k)}.`],
    [AH(T.SG.somme),false,`Tu as additionné les arguments, ${AH(T.argK(T.ZS.sg1))} + ${AH(KI)}. Cette règle vaut pour un produit, pas pour une somme.`,`La règle des arguments s’applique à quelle opération : un produit ou une somme ?`],
    [AH(T.SG.inverse),false,`Tu as pris le sinus pour la partie réelle : cos θ = ${CS(T.SG.k).c} et sin θ = ${CS(T.SG.k).s} donnent ${AH(T.SG.k)}, pas ${AH(T.SG.inverse)}.`,`Dans ${Z} = <i>r</i>(cos θ + ${I} sin θ), la partie réelle est <i>r</i> cos θ. Laquelle des deux parties vaut √3 ?`]]),
    reveal:[{p:{zv:1,ar:1,rv:1},d:1300}],
    apres:{html:'La règle vaut pour un produit, pas pour une somme.'}}},
{cle:'conj-arg',beat:3,scene:'plan',d:1,set:PL({z:'z0',zv:1,zl:MZ0,geste:'conjdemi',u:0,mlab:`${T.S(T.CONJ.zb)}|${T.S(T.CONJ.nzb)}`,arcs:'conj',ar:0,sub:'Miroir et demi-tour'}),sujet:'l’argument du conjugué et de l’opposé',
  text:[`<span class="ov">${Z}</span> est le miroir de ${Z} par rapport à l’axe des réels, −${Z} le demi-tour autour de O.`,{t:`arg ${Z} ≡ θ. Un argument de −<span class="ov">${Z}</span> ?`,fort:true}],
  pari:{...VF([
    [M('\\pi-\\theta','π − θ'),true,`Oui : <span class="ov">${Z}</span> a pour argument −θ, et −<span class="ov">${Z}</span> s’obtient par un demi-tour : −θ + π = π − θ.`],
    [M('\\theta+\\pi','θ + π'),false,`Tu as fait le demi-tour de −${Z}, sans le miroir : arg(−${Z}) ≡ θ + π, mais −<span class="ov">${Z}</span> est l’opposé du conjugué.`,`Passer de ${Z} à −<span class="ov">${Z}</span> demande deux gestes. Combien en as-tu appliqués ?`],
    [M('-\\theta','−θ'),false,`Tu as pris le miroir seul : arg <span class="ov">${Z}</span> ≡ −θ. Il reste le signe moins de −<span class="ov">${Z}</span>, un demi-tour : +π.`,`Passer de ${Z} à −<span class="ov">${Z}</span> : le conjugué, puis le signe moins. Lequel as-tu oublié ?`]]),
    reveal:[{p:{u:0.5},d:900},{p:{u:1,ar:1},d:1300}],
    apres:{tex:[["\\arg\\bar z\\equiv-\\arg z\\ [2\\pi]",`arg <span class="ov">${Z}</span> ≡ −arg ${Z} [2π]`],["\\arg(-z)\\equiv\\arg z+\\pi\\ [2\\pi]",`arg(−${Z}) ≡ arg ${Z} + π [2π]`]],html:`Pour un réel λ non nul : arg(λ${Z}) ≡ arg ${Z} si ${NW('λ &gt; 0')}, et arg(λ${Z}) ≡ arg ${Z} + π si ${NW('λ &lt; 0')}.`}}},

/* ===== 4. les puissances ===== */
{cle:'moivre',beat:4,scene:'plan',d:1,set:PL({zv:0,pts:'moiv',pv:1,spir:-1,sub:`${T.MOIVRE.mot[0].toUpperCase()+T.MOIVRE.mot.slice(1)} multiplications`}),sujet:'la puissance d’un complexe',
  text:[`${h(W1)} = ${polStr(T.RET.mod,T.K_W1,'html')}.`,`Multiplie 1 par ${h(W1)}, ${T.MOIVRE.mot} fois de suite.`,{t:`${sup(`(${h(W1)})`,T.MOIVRE.n)} = ?`,fort:true}],
  pari:{...VF([
    [h(T.MOIVRE.ok),true,`Oui : ${sup(`(${modStr(T.RET.mod,'html')})`,T.MOIVRE.n)} = ${h(T.MOIVRE.ok)}, et ${T.MOIVRE.n} × ${AH(T.K_W1)} = ${T.MOIVRE.tour} ramène sur l’axe des réels.`],
    [T.modStr(T.MOIVRE.fauxR2),false,`Tu as multiplié le module par ${T.MOIVRE.n}. Multiplier ${T.MOIVRE.mot} fois par ${modStr(T.RET.mod,'html')} donne ${sup(`(${modStr(T.RET.mod,'html')})`,T.MOIVRE.n)} = ${h(T.MOIVRE.ok)}, pas ${T.modStr(T.MOIVRE.fauxR2)}.`,`À chaque multiplication, le module est multiplié par ${modStr(T.RET.mod,'html')} : après ${T.MOIVRE.mot} fois, est-ce un produit par ${T.MOIVRE.n} ou une puissance ?`],
    [polStr(T.MOIVRE.fauxR2,T.K_W1,'html'),false,`Tu as multiplié le module par ${T.MOIVRE.n} et laissé l’argument à ${AH(T.K_W1)}. Le module est élevé à la puissance ${T.MOIVRE.n}, l’argument est multiplié par ${T.MOIVRE.n}.`,`Après ${T.MOIVRE.mot} multiplications, que devient le module, que devient l’argument ?`]]),
    reveal:[{p:{vue:1,pv:0,spir:1},d:900},{p:{spir:8},d:2200}],
    apres:{tex:[["(re^{i\\theta})^n=r^ne^{in\\theta}",`(<i>r</i>${EI('θ')})<sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup>${sup('<i>e</i>',`<i>in</i>θ`)}`],["(\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta)",`(cos θ + ${I} sin θ)<sup><i>n</i></sup> = cos(<i>n</i>θ) + ${I} sin(<i>n</i>θ)`]],html:`C’est la [[moivre|formule de Moivre]]. <b>Puissance <i>n</i> : le module à la puissance <i>n</i>, l’argument fois <i>n</i>.</b>`}}},
{cle:'rappel',beat:4,scene:'plan',d:1,set:PL({z:'rap',zv:0,arcs:'rap',ar:0,sub:'Un argument'}),sujet:'un argument avec les deux signes',
  text:['Mi-parcours : une pause, puis un rappel.',{t:`${Z} = ${h(T.RAPP.z)}. Un argument de ${Z} ?`,fort:true}],
  verifie:{...VF([
    [MA(T.RAPP.k),true,`Oui : ici cos θ = ${CS(T.RAPP.k).c} et sin θ = ${CS(T.RAPP.k).s} placent M en bas à droite : θ = ${AH(T.RAPP.k)}.`],
    [MA(T.RAPP.arccos),false,`Tu as lu le cosinus seul : arccos(${CS(T.RAPP.k).c}) = ${AH(T.RAPP.arccos)} place M en haut. Avec sin θ &lt; 0, M est en bas.`,`cos θ = ${CS(T.RAPP.k).c} ne suffit pas. Quel est le signe de sin θ, donc dans quelle moitié du plan est M ?`],
    [MA(T.RAPP.pi),false,`Tu as ajouté π à ${AH(T.RAPP.k)} : ${AH(T.RAPP.pi)} est la direction opposée, en haut à gauche. M est en bas à droite.`,'Où est M : en haut ou en bas, à gauche ou à droite ?']]),
    reveal:[{p:{zv:1,ar:1,rv:1},d:1400}],
    apres:{html:`|${Z}| = ${T.MOD(T.RAPP.z)} ; cos θ = ${CS(T.RAPP.k).c} et sin θ = ${CS(T.RAPP.k).s} : M est en bas à droite.`}}},

/* ===== 5. retour à l'énigme ===== */
{cle:'retour',beat:5,scene:'plan',d:1,set:PL({z:'z0',zv:1,zl:MZ0,geste:'rot',rc:'O',rth:`a${T.K_W1}`,rk:'r2',u:1,mlab:'M′',seg:1,lv:1,pts:'ret',pv:0,sub:'Retour à l’énigme',...L_ENIGME}),sujet:'tourner sans agrandir',
  text:[`Dans l’énigme, multiplier par ${h(W1)} faisait tourner M de ${AH(T.K_W1)} autour de O, et l’éloignait.`,{t:`Par quel nombre multiplier ${Z} pour tourner de ${AH(T.K_W1)} sans agrandir ?`,fort:true}],
  pari:{...VF([
    [M(`\\dfrac{${tx(W1)}}{\\sqrt{${T.RET.mod[0]}}}`,`(${h(W1)})/${modStr(T.RET.mod)}`),true,`Oui : ${h(W1)} = ${polStr(T.RET.mod,T.K_W1,'html')}, donc (${h(W1)})/${modStr(T.RET.mod)} = ${EK(T.K_W1)}, de module 1 : il tourne de ${AH(T.K_W1)} sans agrandir.`],
    [M(`\\dfrac{${tx(cconj(W1))}}{\\sqrt{${T.RET.mod[0]}}}`,`(${h(cconj(W1))})/${modStr(T.RET.mod)}`),false,`Tu as divisé le conjugué ${h(cconj(W1))} par ${modStr(T.RET.mod)} : le module vaut bien 1, mais l’argument est ${AH(-T.K_W1)}, et le point tournerait dans le sens indirect.`,`Quel est l’argument de (${h(cconj(W1))})/${modStr(T.RET.mod)} : ${AH(T.K_W1)} ou ${AH(-T.K_W1)} ?`],
    [M(`\\dfrac{${tx(W1)}}{${T.RET.mod[0]}}`,`(${h(W1)})/${T.RET.mod[0]}`),false,`Tu as divisé par ${T.RET.mod[0]} au lieu de |${h(W1)}| = ${modStr(T.RET.mod)}. Le module de (${h(W1)})/${T.RET.mod[0]} est ${modStr(Q(1,2))}, pas 1.`,`Pour obtenir un module 1, par quoi divise-t-on ${h(W1)} : par son module, ou par son carré ?`]]),
    reveal:[{p:{pv:1},d:1100}],
    apres:{html:`${h(W1)} = ${polStr(T.RET.mod,T.K_W1,'html')} : le ${modStr(T.RET.mod)} agrandit, le ${AH(T.K_W1)} fait tourner. ${NW(`(${h(W1)})/${modStr(T.RET.mod)} = ${EK(T.K_W1)}`)}, de module 1 : multiplier par ${EI('θ')}, c’est tourner de θ autour de O, sans agrandir. C’est la forme des rotations des sujets : ${ZP} = ½(${h(R24)})${Z} (2024).`}}},

/* ===== 6. les transformations ===== */
{cle:'rotation',beat:6,scene:'plan',d:1,set:PL({z:'z0',zv:1,zl:MZ0,geste:'rot',rc:'1',rth:`a${ROT.k}`,rk:'1',u:0,pts:'om1',pv:1,mlab:`M′(${T.S(ROT.ok)})`,sub:'Tourner autour de Ω'}),sujet:'la rotation de centre quelconque',
  text:[`Tu viens de le trouver : autour de O, tourner de θ, c’est multiplier par ${EI('θ')}.`,`Pour tourner autour d’un autre point Ω, d’affixe ω, fais tourner le vecteur ${vec('ΩM')}.`,{t:`Ω(${h(ROT.om)}), θ = ${AH(ROT.k)} et M(${h(Z0)}). ${ZP} = ?`,fort:true}],
  deriv:[{tex:'\\overrightarrow{\\Omega M}\\ \\text{a pour affixe}\\ z-\\omega',alt:`${vec('ΩM')} a pour affixe ${Z} − ω`,r:`L’[[affixe-vecteur|affixe d’un vecteur]] : celle de l’extrémité moins celle de l’origine, comme dans AB = |<i>b</i> − <i>a</i>|.`},
    {tex:"z'-\\omega=e^{i\\theta}(z-\\omega)",alt:`${ZP} − ω = ${EI('θ')}(${Z} − ω)`,r:`${vec('ΩM′')} est ${vec('ΩM')} tourné de θ : on multiplie par ${EI('θ')}.`}],
  pari:{label:`La ligne suivante${NNB}?`,
    ...VF([
    [h(ROT.sansOm),false,`Tu as calculé ${ZP} − ω, pas ${ZP} : il reste à ajouter ω = ${h(ROT.om)}.`,`La ligne 2 donne ${ZP} − ω. Que vaut ${ZP} ?`],
    [h(ROT.ok),true,`Oui : ${EK(ROT.k)} = ${I}, ${ZP} − ${h(ROT.om)} = ${I}(${h(ROT.v)}) = ${h(ROT.sansOm)}, donc ${ZP} = ${h(ROT.ok)}.`],
    [h(ROT.sens),false,`Tu as tourné dans le sens des aiguilles d’une montre, avec −${I}. Un angle de ${AH(ROT.k)} se compte dans le sens direct : ${EK(ROT.k)} = ${I}.`,`cos(${AH(ROT.k)}) + ${I} sin(${AH(ROT.k)}) = ?`]]),
    reveal:[{p:{u:1,seg:1,eq:1},d:1600}],
    apres:{tex:[["z'-\\omega=e^{i\\theta}(z-\\omega)",`${ZP} − ω = ${EI('θ')}(${Z} − ω)`]],html:`Vérifie : ΩM = |${h(ROT.v)}| = ${T.MOD(ROT.v)} = |${h(csub(ROT.ok,ROT.om))}| = ΩM′.`}}},
{cle:'transfos',beat:6,scene:'plan',d:1,set:PL({sub:'Homothétie et translation'}),sujet:'l’homothétie et la translation',
  text:['L’homothétie de centre Ω et de rapport <i>k</i>, un réel non nul, s’écrit comme la rotation, avec <i>k</i> à la place de '+EI('θ')+'.','La translation de vecteur d’affixe <i>b</i> ajoute <i>b</i>.',{t:`Avec la rotation, ces trois écritures ont la forme ${ZP} = <i>az</i> + <i>b</i>.`,a:0}],
  tex:[["z'-\\omega=k(z-\\omega)",`${ZP} − ω = <i>k</i>(${Z} − ω)`],["z'=z+b",`${ZP} = ${Z} + <i>b</i>`]]},
{cle:'reconnaitre',beat:6,scene:'plan',d:1,set:PL({sub:'Reconnaître'}),sujet:'reconnaître une rotation à son coefficient',
  text:[M(`z'=${T.RECO.tex}z`,`${ZP} = ${T.RECO.ecrit}${Z}.`),{t:'Cette transformation, c’est…',fort:true}],
  pari:{...VF([
    [`une rotation de centre O, d’angle ${MA(T.RECO.k)}`,true,`Oui : ${T.RECO.ecrit} = cos(${AH(T.RECO.k)}) + ${I} sin(${AH(T.RECO.k)}) = ${EK(T.RECO.k)}, de module 1 : c’est une rotation.`],
    [`une rotation de centre O, d’angle ${MA(-T.RECO.k)}`,false,`Tu as perdu le signe de sin θ : la partie imaginaire ${CS(T.RECO.k).s} est négative, donc l’angle est ${AH(T.RECO.k)}.`,`cos θ = ${CS(T.RECO.k).c} et sin θ = ${CS(T.RECO.k).s} : quel est le signe de θ ?`],
    [`une homothétie de centre O, de rapport ${M(T.RECO.invT,T.RECO.invH)}`,false,`Tu as lu ${T.RECO.invH} comme un rapport. Le module de ${T.RECO.ecrit} est 1 : le coefficient porte un angle, il ne change pas les distances.`,`Calcule le module de ${T.RECO.ecrit} : vaut-il ${T.RECO.invH} ?`]]),
    apres:{html:`${T.RECO.ecrit} = cos(${AH(T.RECO.k)}) + ${I} sin(${AH(T.RECO.k)}) = ${EK(T.RECO.k)}, de module 1.`}}},
{cle:'centre',beat:6,scene:'plan',d:1,set:PL({z:'cm',zv:0,zl:`M(${T.S(CENT.m)})`,geste:'rot',rc:'2',rth:'a6',rk:'1',u:0,pts:'om2',pv:0,mlab:`M′(${T.S(CENT.im)})`,sub:'Le centre'}),sujet:'le centre d’une rotation',
  text:[`${ZP} = ${I}${Z} + ${h(CENT.b)} est une rotation d’angle ${AH(T.argK(CENT.a))}.`,`Son centre est le seul point fixe : ω = ${I}ω + ${h(CENT.b)}.`,{t:'ω = ?',fort:true}],
  pari:{...VF([
    [h(CENT.om),true,`Oui : on a ω − ${I}ω = ${h(CENT.b)}, donc ω(1 − ${I}) = ${h(CENT.b)} et ω = ${h(CENT.om)}.`],
    [h(CENT.faux1),false,`Tu as lu le centre sur <i>b</i>. Le centre est le point fixe : il vérifie ω = ${I}ω + <i>b</i>, pas ω = <i>b</i>.`,`Remplace ω par ${h(CENT.faux1)} dans ${I}ω + ${h(CENT.b)} : retrouves-tu ${h(CENT.faux1)} ?`],
    [h(CENT.faux2),false,`Tu as perdu un signe en isolant ω : de ω = ${I}ω + <i>b</i> on tire ω(1 − ${I}) = <i>b</i>, pas ω(${I} − 1) = <i>b</i>.`,`Dans ω = ${I}ω + ${h(CENT.b)}, quel facteur multiplie ω quand on regroupe : 1 − ${I} ou ${I} − 1 ?`]]),
    reveal:[{p:{zv:1,pv:1},d:800},{p:{u:1,seg:1,eq:1},d:1500}],
    apres:{html:`ω(1 − ${I}) = ${h(CENT.b)}, donc ω = ${h(CENT.om)}. En général, ω = <i>b</i>/(1 − <i>a</i>). Si <i>a</i> = 1 et <i>b</i> ≠ 0, aucun point fixe : une translation.`}}},
{cle:'homothetie',beat:6,scene:'plan',d:1,set:PL({z:'hm',zv:0,zl:`M(${T.S(HOMO.m)})`,geste:'homo',rc:'i',rk:'m2',u:0,pts:'omi',pv:0,mlab:`M′(${T.S(HOMO.im)})`,sub:'Une homothétie'}),sujet:'le rapport et le centre d’une homothétie',
  text:[`${ZP} = ${h(HOMO.a)}${Z} + ${h(HOMO.b)} est une homothétie. Son centre est son point fixe.`,{t:'Son rapport et son centre ?',fort:true}],
  pari:{...VF([
    [`rapport ${h(HOMO.a)}, centre le point d’affixe ${h(HOMO.om)}`,true,`Oui : on a ω = ${h(HOMO.b)}/(1 − (${h(HOMO.a)})) = ${h(HOMO.om)}, et ${ZP} − ${h(HOMO.om)} = ${h(HOMO.a)}(${Z} − ${h(HOMO.om)}).`],
    [`rapport ${h(HOMO.a)}, centre le point d’affixe ${h(HOMO.faux1)}`,false,`Tu as lu le centre sur <i>b</i> : le point fixe vérifie ω = ${h(HOMO.a)}ω + ${h(HOMO.b)}, donc ${h(csub(C(1),HOMO.a))}ω = ${h(HOMO.b)}.`,`Un point fixe vérifie ${ZP} = ${Z} : résous ω = ${h(HOMO.a)}ω + ${h(HOMO.b)}.`],
    [`rapport ${h(cneg(HOMO.a))}, centre le point d’affixe ${h(HOMO.faux2)}`,false,`Tu as perdu le signe du rapport, puis cherché le centre avec ${h(cneg(HOMO.a))} : ${h(HOMO.b)}/(1 − ${h(cneg(HOMO.a))}) = ${h(HOMO.faux2)}. Le rapport est le coefficient de ${Z}, signe compris.`,`Quel est le coefficient de ${Z} dans ${ZP} = ${h(HOMO.a)}${Z} + ${h(HOMO.b)}, signe compris ?`]]),
    reveal:[{p:{zv:1,pv:1},d:800},{p:{u:1,seg:1},d:1500}],
    apres:{html:`${ZP} − ${h(HOMO.om)} = ${h(HOMO.a)}(${Z} − ${h(HOMO.om)}) : rapport ${h(HOMO.a)}, centre le point d’affixe ${h(HOMO.om)}. Un rapport négatif envoie M′ de l’autre côté de Ω.`}}},

/* ===== 7. la géométrie par les complexes ===== */
{cle:'angle',beat:7,scene:'plan',d:1,set:PL({tri:'ang',trv:1,arcs:'ang1',ar:0,sub:'Un angle, deux vecteurs'}),sujet:'l’angle de deux vecteurs par un quotient',
  text:[`Prends le triangle ABC, avec les vecteurs ${vec('AB')} et ${vec('AC')}.`,{t:`arg((<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>)) est donc la mesure de…`,fort:true}],
  deriv:[{tex:'b-a\\ \\text{et}\\ c-a\\ \\text{sont les affixes de}\\ \\overrightarrow{AB}\\ \\text{et}\\ \\overrightarrow{AC}',alt:`<i>b</i> − <i>a</i> et <i>c</i> − <i>a</i> sont les affixes de ${vec('AB')} et ${vec('AC')}`,r:`Comme pour la rotation : l’extrémité moins l’origine.`},
    {tex:'\\arg\\dfrac{c-a}{b-a}\\equiv\\arg(c-a)-\\arg(b-a)\\ [2\\pi]',alt:`arg((<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>)) ≡ arg(<i>c</i> − <i>a</i>) − arg(<i>b</i> − <i>a</i>) [2π]`,r:'La règle du quotient.'}],
  pari:{label:`La réponse${NNB}?`,
    ...VF([
    [`l’angle orienté ${M('(\\overrightarrow{AB},\\overrightarrow{AC})','(AB⃗, AC⃗)')}`,true,`Oui : arg(<i>c</i> − <i>a</i>) et arg(<i>b</i> − <i>a</i>) sont les angles de ${vec('AC')} et de ${vec('AB')} avec ${M('\\vec{u}','u⃗')} ; leur différence est l’angle de ${vec('AB')} à ${vec('AC')}.`],
    [`l’angle orienté ${M('(\\vec{u},\\overrightarrow{AC})','(u⃗, AC⃗)')}`,false,`Tu as lu arg(<i>c</i> − <i>a</i>) seul : c’est l’angle de ${M('\\vec{u}','u⃗')} à ${vec('AC')}. Le quotient retranche arg(<i>b</i> − <i>a</i>), l’angle de ${vec('AB')}.`,`Le quotient contient <i>b</i> − <i>a</i> au dénominateur : que devient l’angle de ${vec('AB')} ?`],
    [`l’angle orienté ${M('(\\overrightarrow{OB},\\overrightarrow{OC})','(OB⃗, OC⃗)')}`,false,`Tu as pris les vecteurs depuis O. Le quotient de <i>c</i> − <i>a</i> par <i>b</i> − <i>a</i> mesure l’angle au sommet A.`,`Quelle est l’origine des deux vecteurs d’affixes <i>b</i> − <i>a</i> et <i>c</i> − <i>a</i> ?`]]),
    reveal:[{p:{ar:1},d:1200}],
    apres:{tex:[["(\\overrightarrow{AB},\\overrightarrow{AC})\\equiv\\arg\\dfrac{c-a}{b-a}\\ [2\\pi]",`(AB⃗, AC⃗) ≡ arg((<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>)) [2π]`],["\\dfrac{AC}{AB}=\\left|\\dfrac{c-a}{b-a}\\right|",`AC/AB = |(<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>)|`]]}}},
{cle:'angle-calc',beat:7,scene:'plan',d:1,set:PL({tri:'ang',trv:0,arcs:'ang2',ar:0,sub:'Un angle, deux vecteurs'}),sujet:'calculer un angle par un quotient',
  text:[`arg(<i>c</i> − <i>a</i>) ≡ ${AH(ANG.kv)} et arg(<i>b</i> − <i>a</i>) ≡ ${AH(ANG.ku)} [2π].`,{t:`${M('(\\overrightarrow{AB},\\overrightarrow{AC})','(AB⃗, AC⃗)')} ≡ ?`,fort:true}],
  pari:{...VF([
    [MA(ANG.ok),true,`Oui : on calcule ${AH(ANG.kv)} − ${AH(ANG.ku)} = ${AH(ANG.ok)}. Un quotient retranche l’argument du dénominateur.`],
    [MA(ANG.somme),false,`Tu as ajouté les arguments, ${AH(ANG.kv)} + ${AH(ANG.ku)}. Un quotient retranche : arg(<i>c</i> − <i>a</i>) − arg(<i>b</i> − <i>a</i>).`,`Un quotient ajoute-t-il les arguments ?`],
    [MA(ANG.inverse),false,`Tu as retranché dans l’ordre inverse : arg(<i>b</i> − <i>a</i>) − arg(<i>c</i> − <i>a</i>). Le numérateur est <i>c</i> − <i>a</i>.`,`Dans le quotient (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>), lequel est au numérateur ?`]]),
    reveal:[{p:{trv:1,ar:1},d:1000}]}},
{cle:'nature',beat:7,scene:'plan',d:1,set:PL({tri:'nat',trv:0,eq:0,eg:0,sub:'Le triangle ABC'}),sujet:'la nature d’un triangle par un quotient',
  text:[`Les points A, B et C ont pour affixes <i>a</i> = ${h(NAT.A)}, <i>b</i> = ${h(NAT.B)} et <i>c</i> = ${h(NAT.C)}.`,'Pour trouver la nature du triangle ABC, calcule le quotient.',{t:`(<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) = ?`,fort:true}],
  pari:{...VF([
    [h(NAT.ok),true,`Oui : (${h(NAT.v)})(${h(cconj(NAT.u))}) = ${h(NAT.faux2)}, divisé par |${h(NAT.u)}|² = ${NAT.d} : le quotient vaut ${h(NAT.ok)}.`],
    [h(NAT.faux1),false,`Tu as calculé (<i>b</i> − <i>a</i>)/(<i>c</i> − <i>a</i>) : la fraction est renversée.`,`Quel vecteur est au numérateur : ${vec('AB')} ou ${vec('AC')} ?`],
    [h(NAT.faux2),false,`Tu as multiplié par le conjugué du dénominateur sans diviser par |${h(NAT.u)}|² = ${NAT.d}.`,`Après avoir multiplié par le conjugué, par quoi divise-t-on ?`]]),
    reveal:[{p:{trv:1,eq:1,eg:1},d:900}],
    apres:{html:`|${h(NAT.ok)}| = 1 : AB = AC. arg ${h(NAT.ok)} ≡ ${AH(T.argK(NAT.ok))} : ${M('(\\overrightarrow{AB},\\overrightarrow{AC})','(AB, AC)')} ≡ ${AH(T.argK(NAT.ok))}. ABC est rectangle et isocèle en A.`}}},
{cle:'aligne',beat:7,scene:'plan',d:1,set:PL({sub:'Trois points'}),sujet:'l’alignement par un quotient réel',
  text:['Trois points A, B, C. Cette fois, (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) est un réel non nul.',{t:'Que dire de A, B et C ?',fort:true}],
  pari:{...VF([
    ['A, B et C sont alignés',true,`Oui : un réel non nul a pour argument 0 ou π, donc les vecteurs ${vec('AB')} et ${vec('AC')} sont colinéaires.`],
    ['(AB) et (AC) sont perpendiculaires',false,`Tu as lu un réel comme un imaginaire pur. Un imaginaire pur donne un angle droit, un réel un angle nul ou plat.`,`L’angle ${M('(\\overrightarrow{AB},\\overrightarrow{AC})','(AB⃗, AC⃗)')} est l’argument du quotient : que vaut l’argument d’un réel non nul ?`],
    ['AB = AC',false,`Tu as lu « réel » comme « de module 1 ». Le module du quotient donne AC/AB, qui n’est pas imposé ici.`,`Le module du quotient vaut AC/AB : un réel non nul est-il de module 1 ?`]]),
    reveal:[{p:{tri:'alg',trv:1},d:900}],
    apres:{tex:[["\\dfrac{c-a}{b-a}\\in\\mathbb{R}^*\\iff(\\overrightarrow{AB},\\overrightarrow{AC})\\equiv 0\\ [\\pi]",`(<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) réel non nul ⇔ (AB⃗, AC⃗) ≡ 0 [π]`],["(\\overrightarrow{AB},\\overrightarrow{AC})\\equiv 0\\ [\\pi]\\iff A,B,C\\ \\text{alignés}",`(AB⃗, AC⃗) ≡ 0 [π] ⇔ A, B, C alignés`]],html:`Imaginaire pur non nul : (AB) ⊥ (AC). Ici, ${NW(`(${h(csub(ALG.C,ALG.A))})/(${h(csub(ALG.B,ALG.A))}) = ${h(ALG.ok)}`)}.`}}},

/* ===== 8. au bac ===== */
{cle:'bac',beat:8,scene:'plan',d:1,set:PL({cadre:'bac',z:'a18',zv:1,zl:'A',sub:'Le sujet ne donne pas de figure'}),sujet:'le premier geste d’un exercice de bac',
  text:['Sujet SExp 2018, session normale, exercice 2, questions 2 et 3 (3 points pour l’exercice).','2)a) est une application directe, comme à l’étape « Un argument ». Le premier geste qui demande de choisir est celui de 2)b).',{t:'Pour 2)b), premier geste ?',fort:true}],
  html:()=>enonce18(),
  pari:{...VF([
    [`traduire la rotation R par ${M('b=e^{i\\theta}a','<i>b</i> = <i>e</i><sup><i>i</i>θ</sup><i>a</i>')}`,true,`Oui : R est la rotation de centre O et d’angle ${AH(B18.K)}, donc B = R(A) s’écrit ${M(`b=${expStr(B18.K,'tex')}a`,`b = ${EK(B18.K)}<i>a</i>`)}, et <i>d</i> = ${EK(B18.K)}.`],
    [`développer ${M('d\\,a','<i>d</i><i>a</i>')} pour reconnaître l’affixe <i>b</i>`,false,`Tu pars du résultat à montrer sans connaître <i>b</i>. B est défini par la rotation : il faut d’abord traduire R.`,'Que sait-on de <i>b</i> ? Par quoi est-il défini dans l’énoncé ?'],
    [`comparer ${M('|b|','|<i>b</i>|')} et ${M('|a|','|<i>a</i>|')} pour montrer qu’ils sont égaux`,false,`L’égalité des modules ne place pas B : tous les points du cercle de centre O et de rayon |<i>a</i>| la vérifient. Il faut aussi l’angle ${AH(B18.K)}.`,'|<i>b</i>| = |<i>a</i>| suffit-il à placer B, ou plusieurs points du cercle la vérifient-ils ?']]),
    apres:{html:`<i>b</i> = ${EK(B18.K)}<i>a</i>, avec <i>d</i> = ${EK(B18.K)}.`}}},
{cle:'bac-a',beat:8,scene:'plan',d:1,set:PL({cadre:'bac',z:'a18',zv:1,zl:'A',pts:'bac1',pv:0,sub:'Questions 2 a) et 2 b)'}),sujet:'la forme trigonométrique de d et l’image par la rotation',
  text:['Voici 2)a) et 2)b), commentés.'],
  deriv:[{tex:`|d|=\\sqrt{${fq(B18.re2)}+${fq(B18.im2)}}=${T.MOD(B18.d)}`,alt:`|<i>d</i>| = √(${B18.re2[0]}/${B18.re2[1]} + ${B18.im2[0]}/${B18.im2[1]}) = ${T.MOD(B18.d)}`,r:`Le module de <i>d</i> = ${h(B18.d)}.`},
    {tex:`\\cos\\theta=${T.rStr(B18.d.re,'tex')},\\ \\sin\\theta=${T.rStr(B18.d.im,'tex')}`,alt:`cos θ = ${T.rStr(B18.d.re)} et sin θ = ${T.rStr(B18.d.im)}`,r:'Regarde les deux signes, pas le cosinus seul.'},
    {tex:`d=\\cos${T.angStr(B18.K,'tex')}+i\\sin${T.angStr(B18.K,'tex')}=${expStr(B18.K,'tex')}`,alt:`<i>d</i> = cos ${AH(B18.K)} + ${I} sin ${AH(B18.K)} = ${EK(B18.K)}`,r:'La forme trigonométrique, puis exponentielle.'},
    {tex:`b=${expStr(B18.K,'tex')}a=d\\,a`,alt:`<i>b</i> = ${EK(B18.K)}<i>a</i> = <i>d</i>·<i>a</i>`,r:'B = R(A), rotation de centre O.',p:{pv:1},d:700}]},
{cle:'bac-b',beat:8,scene:'plan',d:1,set:PL({cadre:'bac',z:'a18',zv:1,zl:'A',pts:'bac1',pv:1,sub:'Question 3 a)'}),sujet:'la translation de vecteur OA et c = a(d + 1)',
  text:['Voici 3)a), commenté.'],
  deriv:[{tex:'c=b+a',alt:'<i>c</i> = <i>b</i> + <i>a</i>',r:`La translation de vecteur ${vec('OA')} ajoute <i>a</i>.`,p:{pv:2},d:700},
    {tex:'=da+a=a(d+1)',alt:'= <i>da</i> + <i>a</i> = <i>a</i>(<i>d</i> + 1)',r:'D’après 2)b) : <i>b</i> = <i>da</i>.'},
    {tex:`d+1=${tx(B18.d1)}`,alt:`<i>d</i> + 1 = ${h(B18.d1)}`,r:`Donc <i>c</i> = <i>a</i>(${h(B18.d1)}).`}]},
{cle:'bac-c',beat:8,scene:'plan',d:1,set:PL({cadre:'bac',z:'a18',zv:1,zl:'A',pts:'bac1',pv:0,tri:'bacc',trv:0,eg:0,arcs:'bacc',ar:0,sub:'Question 3 b)'}),sujet:'conclure : un triangle équilatéral',
  text:[`3)b) Déterminer arg(<i>c</i>/<i>a</i>), puis en déduire que le triangle OAC est équilatéral.`,`<i>c</i>/<i>a</i> = ${h(B18.q)}.`,{t:'Donc…',fort:true}],
  pari:{...VF([
    [`OA = OC et ${M(`(\\overrightarrow{OA},\\overrightarrow{OC})\\equiv${T.angStr(B18.kq,'tex')}\\ [2\\pi]`,`(OA⃗, OC⃗) ≡ ${AH(B18.kq)} [2π]`)}`,true,`Oui : |<i>c</i>/<i>a</i>| = 1 donne OC = OA, et arg(<i>c</i>/<i>a</i>) ≡ ${AH(B18.kq)} donne ${M('(\\overrightarrow{OA},\\overrightarrow{OC})','(OA⃗, OC⃗)')} ≡ ${AH(B18.kq)}.`],
    [`OA = OC et ${M(`(\\overrightarrow{OC},\\overrightarrow{OA})\\equiv${T.angStr(B18.kq,'tex')}\\ [2\\pi]`,`(OC⃗, OA⃗) ≡ ${AH(B18.kq)} [2π]`)}`,false,`Tu as pris les vecteurs dans l’ordre inverse : l’angle ${M('(\\overrightarrow{OA},\\overrightarrow{OC})','(OA⃗, OC⃗)')} est l’argument de <i>c</i>/<i>a</i>, pas de <i>a</i>/<i>c</i>. Ici ${M(`(\\overrightarrow{OC},\\overrightarrow{OA})\\equiv${T.angStr(-B18.kq,'tex')}`,`(OC⃗, OA⃗) ≡ ${AH(-B18.kq)}`)}.`,`L’angle de ${vec('OA')} à ${vec('OC')} est l’argument de <i>c</i>/<i>a</i> ou de <i>a</i>/<i>c</i> ?`],
    [`OA = OC et ${M(`(\\overrightarrow{OC},\\overrightarrow{OA})\\equiv${T.angStr(B18.swap,'tex')}\\ [2\\pi]`,`(OC⃗, OA⃗) ≡ ${AH(B18.swap)} [2π]`)}`,false,`Deux erreurs. Les vecteurs sont dans l’ordre inverse, et tu as pris le sinus pour le cosinus : cos θ = ${CS(B18.kq).c} et sin θ = ${CS(B18.kq).s} donnent ${AH(B18.kq)}, pas ${AH(B18.swap)}.`,`cos θ = ${CS(B18.kq).c} et sin θ = ${CS(B18.kq).s} : quel angle, ${AH(B18.kq)} ou ${AH(B18.swap)} ? Et dans quel ordre sont les vecteurs ?`]]),
    reveal:[{p:{pv:2,trv:1,eg:1,ar:1},d:1200}],
    apres:{html:`OA = OC et l’angle en O vaut ${AH(B18.kq)} : les deux autres valent (π − ${AH(B18.kq)})/2 = ${AH((12-B18.kq)/2)}. OAC est équilatéral.`}}},
{cle:'bac-copie',beat:8,scene:'plan',d:1,set:PL({cadre:'bac',z:'a18',zv:1,zl:'A',pts:'bac1',pv:2,tri:'bacc',trv:1,eg:1,arcs:'bacc',ar:1,sub:'Le triangle OAC'}),sujet:'rédiger la fin d’un exercice de bac',
  text:['La rédaction attendue pour les questions 2 et 3, en quatre blocs.','Barème imprimé dans le sujet (Sciences expérimentales, 2018, session normale, exercice 2) : 2)a 0,25 ; 2)b 0,5 ; 3)a 0,75 ; 3)b 0,75. La question 1 (0,75) était l’exemple de la première partie.'],
  html:()=>`<div class="lg-copie">${[
    `<b>2 a)</b> ${NW(`|<i>d</i>| = √(${B18.re2[0]}/${B18.re2[1]} + ${B18.im2[0]}/${B18.im2[1]}) = ${T.MOD(B18.d)}`)}, ${NW(`cos θ = ${T.rStr(B18.d.re)}`)} et ${NW(`sin θ = ${T.rStr(B18.d.im)}`)} : ${NW(`<i>d</i> = cos ${AH(B18.K)} + ${I} sin ${AH(B18.K)} = ${EK(B18.K)}`)}.`,
    `<b>2 b)</b> B est l’image de A par la rotation de centre O et d’angle ${AH(B18.K)} : ${NW(`<i>b</i> = ${EK(B18.K)}<i>a</i> = <i>da</i>`)}.`,
    `<b>3 a)</b> ${NW(`<i>c</i> = <i>b</i> + <i>a</i> = <i>da</i> + <i>a</i> = <i>a</i>(<i>d</i> + 1)`)}, et ${NW(`<i>d</i> + 1 = ${h(B18.d1)}`)}.`,
    `<b>3 b)</b> ${NW(`<i>c</i>/<i>a</i> = ${h(B18.q)} = ${EK(B18.kq)}`)} : OC = OA et ${M(`(\\overrightarrow{OA},\\overrightarrow{OC})\\equiv${T.angStr(B18.kq,'tex')}\\ [2\\pi]`,`(OA, OC) ≡ ${AH(B18.kq)} [2π]`)}. Un triangle isocèle avec un angle de ${AH(B18.kq)} est équilatéral.`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`},
{cle:'bac-2',beat:8,scene:'plan',d:1,set:PL({zv:0,pts:'bac2',pv:1,sub:'Sujet SExp 2019'}),sujet:'écrire l’image par une rotation de centre O',
  text:['Sujet SExp 2019, session normale, exercice 2, questions 3 et 4 (3 points pour l’exercice).','La question 3 demande de vérifier une égalité : tu écris d’abord la ligne qui part de la rotation.',{t:'Première ligne : z′ = ?',fort:true}],
  html:()=>enonce19(),
  pari:{...VF([
    [M(`z'=${expStr(B19.K,'tex')}z`,`${ZP} = ${polStr(Q(1,1),B19.K,'html')}${Z}`),true,`Oui : R est la rotation de centre O et d’angle ${AH(B19.K)}, donc ${ZP} = ${EK(B19.K)}${Z}.`],
    [M(`z'=${expStr(-B19.K,'tex')}z`,`${ZP} = ${polStr(Q(1,1),-B19.K,'html')}${Z}`),false,`Tu as perdu le signe de l’angle : R tourne de ${AH(B19.K)}, dans le sens indirect, donc le coefficient est ${EK(B19.K)}.`,`L’angle de R est ${AH(B19.K)} : quel signe porte l’exposant de ${EI('θ')} ?`],
    [M(`z'=${T.angStr(B19.K,'tex')}z`,`${ZP} = (${AH(B19.K)})${Z}`),false,`Tu as pris l’angle pour le coefficient. Le coefficient d’une rotation de centre O est ${EI('θ')}, un nombre de module 1.`,`Une rotation multiplie par un angle ou par ${EI('θ')} ?`]]),
    apres:{html:`${EK(B19.K)} = ${h(B19.e)} = ${T.BAC19.demiH}(${h(B19.a)}) = ${T.BAC19.demiH}<i>a</i>. Donc ${ZP} = ${T.BAC19.demiH}<i>az</i>.`}}},
{cle:'bac-2-b',beat:8,scene:'plan',d:1,set:PL({zv:0,pts:'bac2',pv:1,sub:'Sujet SExp 2019'}),sujet:'réutiliser la question précédente',
  text:['Question 4 : H est l’image de B par R, <i>h</i> son affixe, et P le point d’affixe <i>p</i> = <i>a</i> − <i>c</i>.',{t:'4)a) Vérifier que <i>h</i> = <i>ip</i>. Première ligne : <i>h</i> = ?',fort:true}],
  pari:{...VF([
    [M(`h=${T.rStr(T.R(...[B19.demi]),'tex')}ab`,`h = ${B19.demiH}ab`),true,`Oui : H = R(B), donc <i>h</i> = ${B19.demiH}<i>ab</i>, d’après la question 3 (${ZP} = ${B19.demiH}<i>az</i>).`],
    [M(`h=${T.rStr(T.R(...[B19.demi]),'tex')}a+b`,`h = ${B19.demiH}a + b`),false,`Tu as additionné : l’image par la rotation est ${B19.demiH}<i>a</i> multiplié par <i>b</i>, pas ajouté.`,`La question 3 donne ${ZP} = ${B19.demiH}<i>az</i> : ${B19.demiH}<i>a</i> et <i>z</i> sont-ils ajoutés ou multipliés ?`],
    [M(`h=${expStr(-B19.K,'tex')}b`,`<i>h</i> = ${polStr(Q(1,1),-B19.K,'html')}<i>b</i>`),false,`Tu as tourné de ${AH(-B19.K)} : R a pour angle ${AH(B19.K)}, donc le coefficient est ${EK(B19.K)}.`,`Quel est le signe de l’angle de R, et celui de l’exposant ?`]]),
    reveal:[{p:{pv:2},d:900}],
    apres:{html:`<div class="lg-copie">${[
      `${NW(`<i>h</i> = ${B19.demiH}<i>ab</i> = ${h(B19.h)}`)} : le calcul de la question 3.`,
      `${NW(`<i>p</i> = <i>a</i> − <i>c</i> = ${h(B19.p)}`)} : l’énoncé.`,
      `${NW(`${I}<i>p</i> = ${h(B19.ip)} = <i>h</i>`)} : ${I}(<i>x</i> + ${I}<i>y</i>) = −<i>y</i> + ${I}<i>x</i>.`,
      `${NW(`<i>h</i>/<i>p</i> = ${h(B19.hp)}`)} : |<i>h</i>/<i>p</i>| = ${T.MOD(B19.hp)}, donc OH = OP.`,
      `${M(`(\\overrightarrow{OP},\\overrightarrow{OH})\\equiv${T.angStr(T.argK(B19.hp),'tex')}\\ [2\\pi]`,`(OP, OH) ≡ ${AH(T.argK(B19.hp))} [2π]`)} : arg(<i>h</i>/<i>p</i>) ≡ ${AH(T.argK(B19.hp))}.`,
      `<b>Donc le triangle OHP est rectangle et isocèle en O.</b>`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`}}},
{cle:'bac-redige',beat:8,scene:'plan',d:1,set:PL({cadre:'bac21',pts:'bac21',pv:1,tri:'bac21',trv:0,eg:0,sub:'Sujet SExp 2021'}),sujet:'rédiger une rotation de centre A, puis un losange',
  text:['Un autre sujet, sans aide : Sciences expérimentales 2021, session normale, exercice 3.',`On a trouvé à la question 2 : ${M('a=\\dfrac{\\sqrt{3}}{2}+\\dfrac{1}{2}i','<i>a</i> = √3/2 + ½<i>i</i>')}.`,'À toi d’écrire la question 4 en entier ; B n’y sert pas.'],
  html:()=>enonce21(),
  redige:{sur:1.25,p:{pv:2,trv:1,eg:1},consigne:'Prends une feuille et rédige les trois questions. Ensuite, on compare.',
    indices:[`Le centre est A, pas O : la rotation multiplie ${Z} − <i>a</i>, l’affixe de ${vec('AM')}. Que vaut ${EI('π/2')} ?`,`Pour le losange, compare les affixes de ${vec('AD')} et de ${vec('OI')}, puis les longueurs de deux côtés qui se suivent.`],
    lignes:[
      {t:`J’ai écrit ${M("z'-a=e^{i\\frac{\\pi}{2}}(z-a)",`${ZP} − <i>a</i> = ${EI('π/2')}(${Z} − <i>a</i>)`)}, soit ${M("z'=i(z-a)+a",`${ZP} = ${I}(${Z} − <i>a</i>) + <i>a</i>`)}.`,p:0.5},
      {t:`J’ai remplacé ${Z} par ${M('\\overline{a}','ā')} : ${M('{\\overline{a}-a=-i}','ā − <i>a</i> = −<i>i</i>')} donc ${M('{d=i\\times(-i)+a}','<i>d</i> = <i>i</i> × (−<i>i</i>) + <i>a</i>')} ${M('{=a+1.}','= <i>a</i> + 1.')}`,p:0.25},
      {t:`${vec('AD')} a pour affixe ${M('d-a=1','<i>d</i> − <i>a</i> = 1')}, comme ${vec('OI')} : j’ai conclu que ADIO est un parallélogramme.`,p:0.25},
      {t:`J’ai comparé deux côtés qui se suivent : ${M('OA=|a|=1','OA = |<i>a</i>| = 1')} et ${M('{OI=1}','OI = 1')}, donc ADIO est un losange.`,p:0.25}],
    note:'Comparer deux autres côtés qui se suivent, comme AD et DI, ou montrer que les quatre mesurent 1 est juste aussi. Le sujet compte 0,5 point pour a), 0,25 pour b) et 0,5 pour c) ; le partage ligne par ligne est le nôtre.'}},

/* ===== 9. bilan ===== */
{cle:'q1',beat:9,scene:'quiz',set:{qi:0,rv:0},sujet:'le sommet d’un triangle rectangle',
  text:[`Une copie : « (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) = ${h(T.Q1.q)}, donc le triangle ABC est rectangle. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    ['il manque le sommet : l’angle droit est en A',true,`Oui : l’argument de (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) est l’angle ${M('(\\overrightarrow{AB},\\overrightarrow{AC})','(AB⃗, AC⃗)')}, de sommet A : ${h(T.Q1.q)} est imaginaire pur, donc rectangle en A.`],
    ['rien ne manque : le mot « rectangle » suffit',false,`Un triangle a trois sommets : « rectangle » sans le sommet ne dit pas où est l’angle droit.`,`Le quotient part du sommet A : dans quel angle l’argument se lit-il ?`],
    [`il manque « isocèle » : |${h(T.Q1.q)}| donne AB = AC`,false,`|${h(T.Q1.q)}| = ${T.Q1.m} : AC = ${T.Q1.m}AB, le triangle n’est pas isocèle. Le module du quotient vaut AC/AB.`,`Que vaut le module de ${h(T.Q1.q)} : 1 ou autre chose ?`]]),
    apres:{html:`|${h(T.Q1.q)}| = ${T.Q1.m} : AC = ${T.Q1.m}AB, il n’est pas isocèle.`}}},
{cle:'q2',beat:9,scene:'quiz',set:{qi:1,rv:0},sujet:'le centre d’une rotation',
  text:[`Une copie : « ${ZP} = ${I}${Z} + ${h(T.Q2.b)} est la rotation de centre O et d’angle ${AH(T.argK(T.Q2.a))}. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`le centre : c’est le point d’affixe ${h(T.Q2.om)}`,true,`Oui : le centre est le point fixe, ω = ${h(T.Q2.b)}/(1 − ${I}) = ${h(T.Q2.om)}.`],
    [`le centre : c’est le point d’affixe ${h(T.Q2.b)}`,false,`Tu as lu le centre sur <i>b</i>. Le point fixe vérifie ω = ${I}ω + <i>b</i>, pas ω = <i>b</i>.`,`Remplace ω par ${h(T.Q2.b)} dans ${I}ω + ${h(T.Q2.b)} : retrouves-tu ${h(T.Q2.b)} ?`],
    [`aucune erreur : ${ZP} = ${I}${Z} + ${h(T.Q2.b)} tourne autour de O`,false,`Une rotation de centre O s’écrit ${ZP} = <i>az</i>, sans terme constant. Ici, le centre est le point fixe, pas O.`,`Le point O est-il fixe ? Calcule ${ZP} pour ${Z} = 0.`]]),
    apres:{html:`ω = ${h(T.Q2.b)}/(1 − ${I}) = ${h(T.Q2.om)}.`}}},
{cle:'q3',beat:9,scene:'quiz',set:{qi:2,rv:0},sujet:'une forme trigonométrique exige r > 0',
  text:[`Une copie : « ${Z} = ${fr(T.Q3.r,0)}(cos ${T.piQ(T.Q3.al)} + ${I} sin ${T.piQ(T.Q3.al)}) : c’est une forme trigonométrique, de module ${fr(T.Q3.r,0)} et d’argument ${T.piQ(T.Q3.al)}. »`,{t:'Que penses-tu de cette copie ?',fort:true}],
  verifie:{label:'Réponds',reveal:[{p:{rv:1},d:900}],...VF([
    [`le module est ${-T.Q3.r}, et un argument est ${M(`${T.piQ(T.Q3.al,'tex')}+\\pi`,`${T.piQ(T.Q3.al)} + π`)}`,true,`Oui : une forme trigonométrique exige <i>r</i> &gt; 0. ${fr(T.Q3.r,0)}(cos α + ${I} sin α) = ${-T.Q3.r}(cos(α + π) + ${I} sin(α + π)).`],
    ['aucune erreur, <i>r</i> peut être négatif',false,`Le module est un réel positif : une forme trigonométrique <i>r</i>(cos θ + ${I} sin θ) exige <i>r</i> &gt; 0.`,'Un module est une distance : peut-elle être négative ?'],
    [`le module est ${-T.Q3.r}, et un argument est ${M(`${T.piQ(T.Q3.neg,'tex')}`,T.piQ(T.Q3.neg))}`,false,`Tu as traité l’opposé comme un conjugué : changer le signe de ${Z} ajoute π à l’argument, il ne le change pas en son opposé.`,`Passer de ${Z} à −${Z}, est-ce un miroir ou un demi-tour ?`]]),
    apres:{html:`Une forme trigonométrique exige <i>r</i> &gt; 0. ${fr(T.Q3.r,0)}(cos(${T.piQ(T.Q3.al)}) + ${I} sin(${T.piQ(T.Q3.al)})) = ${-T.Q3.r}(cos(${T.piQ(T.Q3.ok)}) + ${I} sin(${T.piQ(T.Q3.ok)})) : module ${-T.Q3.r}, un argument ${T.piQ(T.Q3.ok)} ${NW(`(ou ${M(T.piQ(T.Q3.reduit,'tex'),T.piQ(T.Q3.reduit))})`)}.`}}},
{cle:'fin',beat:9,scene:'end',set:{n:0},seq:[{p:{n:5},d:3000,w:300}],
  text:['Fin de la séance « Tourner et agrandir ».'],html:()=>profileHTML()}
];

/* l'énoncé cité du sujet 2018 (questions 2 et 3) et celui du sujet 2019 (question 2, 3 et 4) : mot pour mot */
function enonce18(){
  const a=M('a=-\\dfrac{1}{2}+\\dfrac{3}{2}i','<i>a</i> = −½ + (3/2)<i>i</i>'), d=M('d=-\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i','<i>d</i> = −½ + (√3/2)<i>i</i>');
  const c=M('c=a\\left(\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i\\right)','<i>c</i> = <i>a</i>(½ + (√3/2)<i>i</i>)'), ang=M('\\dfrac{2\\pi}{3}','2π/3'), rep=M('(O,\\vec{u},\\vec{v})','(O, u⃗, v⃗)');
  return `<div class="lg-copie lg-enonce">${[
    `<b>2)</b> Dans le plan complexe rapporté à un repère orthonormé direct ${rep}, on considère la rotation R de centre O et d’angle ${ang}`,
    `<b>a)</b> (0,25) Ecrire sous forme trigonométrique le nombre complexe ${d}`,
    `<b>b)</b> (0,5) On considère le point A d’affixe ${a} et le point B image du point A par la rotation R. Soit <i>b</i> l’affixe du point B, montrer que <i>b</i> = <i>d</i>·<i>a</i>`,
    `<b>3)</b> Soit <i>t</i> la translation de vecteur ${vec('OA')} et C l’image de B par la translation <i>t</i> et <i>c</i> l’affixe de C`,
    `<b>a)</b> (0,75) Vérifier que <i>c</i> = <i>b</i> + <i>a</i> et en déduire que ${c} (on pourra utiliser la question 2)b))`,
    `<b>b)</b> (0,75) Déterminer ${M('\\arg\\left(\\dfrac{c}{a}\\right)','arg(<i>c</i>/<i>a</i>)')} puis en déduire que le triangle OAC est équilatéral.`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`;
}
function enonce21(){
  const rep=M('(O,\\vec{u},\\vec{v})','(O, u⃗, v⃗)');
  return `<div class="lg-copie lg-enonce">${[
    `Dans le plan complexe rapporté à un repère orthonormé direct ${rep}, on considère les points A, B et C d’affixes respectives <i>a</i>, <i>b</i> et ${M('\\overline{a}','ā')}. […]`,
    `<b>4.</b> Soient ${Z} l’affixe d’un point M du plan et ${ZP} l’affixe du point M′ image de M par la rotation R de centre A et d’angle ${M('\\dfrac{\\pi}{2}','π/2')}`,
    `<b>a)</b> (0,5) Ecrire ${ZP} en fonction de ${Z} et <i>a</i>.`,
    `<b>b)</b> (0,25) Soit <i>d</i> l’affixe du point D image de C par la rotation R, montrer que <i>d</i> = <i>a</i> + 1`,
    `<b>c)</b> (0,5) Soit I le point d’affixe le nombre 1, montrer que ADIO est un losange.`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`;
}
function enonce19(){
  const rep=M('(O,\\vec{u},\\vec{v})','(O, u⃗, v⃗)');
  return `<div class="lg-copie lg-enonce">${[
    `<b>2.</b> Dans le plan complexe rapporté à un repère orthonormé direct ${rep}, on considère les points A, B, C et D d’affixes respectives <i>a</i> = ${h(B19.a)}, <i>b</i> = ${h(B19.b)}, <i>c</i> = ${h(B19.c)} et <i>d</i> = −2 + 2√3`,
    `<b>3.</b> (0,5) On considère <i>z</i> l’affixe d’un point M et ${ZP} l’affixe de M′ image de M par la rotation R de centre O et d’angle ${M('\\dfrac{-\\pi}{3}','−π/3')}. Vérifier que ${ZP} = ${M('\\dfrac{1}{2}az','½<i>az</i>')}`,
    `<b>4.</b> Soient H l’image du point B par la rotation R, <i>h</i> son affixe et P le point d’affixe <i>p</i> tel que <i>p</i> = <i>a</i> − <i>c</i>`,
    `<b>a)</b> (0,5) Vérifier que <i>h</i> = <i>ip</i>`,
    `<b>b)</b> (0,5) Montrer que le triangle OHP est rectangle et isocèle en O`].map(l=>`<p>${ctx.ty(l)}</p>`).join('')}</div>`;
}

// une inégalité ne commence jamais une ligne : espace insécable devant < et > (le noyau soude déjà =, ≤, ≥…, mais pas < et >)
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>) (?=\S)/g,'\u00A0$1\u00A0'):s;
const insecT=v=>typeof v==='function'?()=>insecT(v()):Array.isArray(v)?v.map(insecT):v&&typeof v==='object'&&'t' in v?{...v,t:insec(v.t)}:insec(v);
STEPS.forEach(st=>{st.text=insecT(st.text);const P=st.pari||st.verifie;
  if(P)P.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});
  (st.deriv||[]).forEach(x=>{x.r=insec(x.r);});});

/* ---------- les mots ---------- */
const mots={
  argument:{t:'argument',d:'Pour z non nul d’image M, un argument de z est une mesure θ de l’angle orienté des vecteurs u et OM. Il est défini à 2π près : arg(z) ≡ θ [2π]. Le nombre 0 n’a pas d’argument.'},
  trigo:{t:'forme trigonométrique',d:'L’écriture z = r(cos θ + i sin θ), avec r = |z| > 0 et θ un argument de z.'},
  'forme-expo':{t:'forme exponentielle',d:`L’écriture ${Z} = <i>r</i>${EI('θ')}, avec <i>r</i> &gt; 0 : on note ${EI('θ')} le nombre cos θ + ${I} sin θ. Cette notation est due à Euler.`},
  moivre:{t:'formule de Moivre',d:`Pour tout entier <i>n</i> : (cos θ + ${I} sin θ)<sup><i>n</i></sup> = cos(<i>n</i>θ) + ${I} sin(<i>n</i>θ), c’est-à-dire (<i>r</i>${EI('θ')})<sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup>${sup('<i>e</i>','<i>in</i>θ')}.`},
  'affixe-vecteur':{t:'affixe d’un vecteur',d:'L’affixe du vecteur AB est b − a : celle de l’extrémité moins celle de l’origine. Sa longueur est |b − a| = AB.'}
};
Object.values(mots).forEach(m=>{m.d=insec(m.d);});

/* ---------- la fin de séance ---------- */
function profileHTML(){
  const Q3=[['ou-va','multiplier par 1 + i : où va le point'],['fois-a',`multiplier par un nombre de module ${T.modStr(Q(FA.r2,1))} et d’argument ${AH(FA.k)}`],['moivre',`${T.MOIVRE.mot} multiplications par ${T.S(W1)}`]];
  const res=Q3.map(([k])=>ctx.juste(k));
  const {phrase}=ctx.bilan();
  const ligne=`${phrase} Dont tes trois questions de la figure : ${res.filter(x=>x===true).length} sur ${Q3.length}.`;
  const rows=Q3.map(([,t],i)=>`<li class="${res[i]===true?'ok':res[i]===false?'ko':''}">${res[i]===true?'✓':res[i]===false?'✗':'·'} ${t}</li>`).join('')
    +'<li>· un argument, le quadrant, la forme algébrique, <i>r</i> &gt; 0 : exercice 1</li><li>· produit, quotient, puissance : exercice 2</li><li>· écrire une rotation, une homothétie, une translation : exercice 3</li><li>· reconnaître une transformation, son centre : exercice 4</li><li>· le quotient, le sommet, la nature du triangle : exercice 5</li><li>· un sujet complet, de bout en bout : exercice 6</li><li>· conjugué, opposé, somme : exercice 7</li>';
  const suite=['la linéarisation et les formules d’Euler','les ensembles de points définis par un module','en SM : les racines n-ièmes, les composées de transformations, la cocyclicité'];
  return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/complexes-2/exercices">Faire les exercices →</a>`
    +`<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    +`<div class="next"><div class="pari-k">La prochaine séance : nombres complexes, troisième partie</div><ol>${suite.map(x=>`<li>${x}</li>`).join('')}</ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const DEP_M=T.CRAN_RK.indexOf('2'), DEP_A=T.CRAN_K.indexOf(FA.k);                  // les crans de départ des deux curseurs : ils comptent comme une valeur déjà vue
S.aOk=false;S.aMontre=false;S.aEssais=0;S.aMod=[DEP_M];S.aArg=[DEP_A];S.aDispo=false;
const resetS=()=>{S.aOk=false;S.aMontre=false;S.aEssais=0;S.aMod=[DEP_M];S.aArg=[DEP_A];S.aDispo=false;};
// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape();if(!z||!st||st.cle!=='sav-test')return;
  if(ctx.juste('sav-test')===true&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="argument">Passer à la suite →</button>`;}
let minuteur=null;
const CTL={
  saut:{html:()=>'<div id="saut"></div>',init(){majSaut();}},
  // a : le module (trois crans) et l'argument (quatre crans) de a ; z = 1 + i ; « Montre-moi » après deux essais ou vingt secondes
  a:{html:()=>`<div class="ctl"><label class="sl"><span>Module de <i>a</i> : <output id="oam"></output></span><input id="ram" type="range" min="0" max="${T.CRAN_R.length-1}" step="1"></label><label class="sl"><span>Argument de <i>a</i> : <output id="oaa"></output></span><input id="raa" type="range" min="0" max="${T.CRAN_K.length-1}" step="1"></label></div><p class="ctl-note" id="afb"></p><button type="button" class="ctl-btn alt${S.aDispo&&!S.aOk&&!S.aMontre?'':' lg-cache'}" id="montre"${S.aMontre||S.aOk?' disabled hidden':''}>Montre-moi</button>`,
    init(st){const sc=scenes.plan,rm=$('#ram'),ra=$('#raa'),bt=$('#montre');
      const dispo=()=>{if(S.aOk||S.aMontre)return;S.aDispo=true;const b=$('#montre');if(b)b.classList.remove('lg-cache');};
      const sync=()=>{const c=T.curseur(+rm.value,+ra.value);$('#oam').innerHTML=ty(T.modStr(T.CRAN_R.map(q=>Q(q[0]**2,q[1]**2))[+rm.value],'html'));$('#oaa').innerHTML=ty(AH(T.CRAN_K[+ra.value]));
        sc.p.t1=c.ta;sc.p.t2=c.taz;sc.p.lv=1;sc.p.rk=T.CRAN_RK[+rm.value];sc.p.rth=T.CRAN_AK[+ra.value];sc.p.sub=c.ts;sc.render();
        $('#afb').innerHTML=ty(S.aOk||S.aMontre?'Le module de <i>a</i> règle la distance, son argument l’angle.':`Fais glisser le module, puis l’argument. Où va le point <i>a</i>${Z} ?`);};
      const joue=()=>{ctx.stop();sc.p.u=0;sc.p.seg=1;sync();ctx.tween(sc,{u:1},1100);};
      rm.value=DEP_M;ra.value=DEP_A;
      rm.addEventListener('input',joue);ra.addEventListener('input',joue);
      const essai=()=>{if(S.aOk||S.aMontre)return;const m=+rm.value,a=+ra.value;if(!S.aMod.includes(m))S.aMod.push(m);if(!S.aArg.includes(a))S.aArg.push(a);S.aEssais++;if(S.aEssais>=2)dispo();if(S.aMod.length>=2&&S.aArg.length>=2){S.aOk=true;bt.disabled=true;bt.hidden=true;ctx.majNav();sync();}};
      rm.addEventListener('change',essai);ra.addEventListener('change',essai);
      bt.addEventListener('click',()=>{if(S.aOk||S.aMontre)return;S.aMontre=true;bt.disabled=true;bt.hidden=true;ctx.majNav();rm.value=0;ra.value=3;joue();});
      sync();['t1','t2','lv','rk','rth','sub'].forEach(k=>{st.base[k]=sc.p[k];}); // sinon l'entrée glisse vers les étiquettes de l'étape d'avant (OM, OM′)
      clearTimeout(minuteur);minuteur=setTimeout(()=>{const st=ctx.etape();if(st&&st.cle==='fois-a-curseur')dispo();},20000);}},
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
