/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La décroissance radioactive », V4 : la première leçon vitrine (ADR 0054).
 *
 * Neuf parties. L'énigme (Jebel Irhoud : comment sait-on l'âge d'un crâne ?) ; le hasard (choisir un atome, tracer sa
 * courbe, faire passer le temps en tenant le bouton) ; la demi-vie ; où sont passés les atomes (lire un noyau, Soddy, α, β⁻, β⁺,
 * γ, le diagramme) ; la formule ; les grandeurs, calculées par l'élève ; la datation, où l'énigme trouve sa réponse ; au bac
 * (la partie 2 du sujet 2022 question par question, puis une question neuve de 2021, sur papier) ; un métier et le bilan.
 *
 * Les scènes : radioactivite-scenes-foule.js (la grotte, la foule, le tracé, la loi) et -{a,b,c,d}.js ; les gestes : gestes.js ;
 * les données sourcées : radioactivite-outils.js ; le déroulé : noyau.js.
 *
 * LE HASARD. Un générateur à graine (mulberry32) tire la durée de vie de chaque atome au montage : « Retour » rejoue la
 * même foule, un rechargement aussi (la graine est gardée avec la reprise). `?graine=123` fixe la graine (captures).
 * « Recommencer » tire une autre foule. Aucun nombre affiché n'est
 * écrit à la main : il vient du tirage, d'un calcul, ou d'une donnée sourcée.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./radioactivite-autrement";
import { lireNombre, proche } from "./exercices/nombre";
import {
  fr, ent, sig3, sciH, sciF, TN, TS, nucT, outilsScene, mulberry32, foule, compte, moyenne, arrondi, formeTrace,
  NF, TMAX, NA, T14, IRHOUD, IRH_DV, IRH_FRAC, N_C14_1G, AGE30, T_TRITIUM, T_K40, PERTE_C14_10, milliards, RUTH, T_I, LAM_I, T95, M_I, N0_I, A0_SAISIE, A0_I, IRID, T70, PERTE_SOL, ageC14,
} from "./radioactivite-outils";
import { scenesA } from "./radioactivite-scenes-a";
import { scenesB } from "./radioactivite-scenes-b";
import { scenesFoule, atomeEn, place, TR } from "./radioactivite-scenes-foule";
import { tenir, traceur, compteurGeiger } from "./gestes";
import { scenesC } from "./radioactivite-scenes-c";
import { scenesD } from "./radioactivite-scenes-d";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {E,clamp,scenes,hooks,S,wait,RM,defs}=ctx;
const $=ctx.$;
const tx=String.raw;
const O=outilsScene(ctx);

[['rarw','s-dim'],['rarwA','s-a']].forEach(([id,c])=>{const mk=E('marker',{id,viewBox:'0 0 10 10',refX:'8',refY:'5',markerWidth:'7',markerHeight:'7',orient:'auto-start-reverse'},defs);E('path',{d:'M0 0L10 5L0 10z',class:c},mk);});
E('rect',{x:100,y:130,width:800,height:452},E('clipPath',{id:'rclip-expo'},defs));

/* ---------- le hasard ---------- */
let qg=null;try{qg=new URLSearchParams(location.search).get('graine');}catch(e){}
const GRAINE=/^\d{1,9}$/.test(qg||'')?+qg:(Math.random()*2147483647)>>>0;
root.dataset.graine=String(GRAINE);
const D={g:0,vie:null};
const nouvelleFoule=g=>{D.g=g>>>0;D.vie=foule(mulberry32(D.g));};
const auHasard=()=>nouvelleFoule(Math.random()*2147483647);
nouvelleFoule(GRAINE);
const AUTRES=(rng=>Array.from({length:9},()=>foule(rng)))(mulberry32(GRAINE+7));

scenesA(ctx,O);
scenesFoule(ctx,O,D,AUTRES);
scenesB(ctx,O);
scenesC(ctx,O);
scenesD(ctx,O);

/* ---------- gestes ---------- */
// prendre la main : arrêter toute animation du noyau, poser la scène à l'état de l'étape, garder les clés tenues par l'élève
function prendre(sc,keys){ctx.stop();const keep={};keys.forEach(k=>keep[k]=sc.p[k]);Object.assign(sc.p,ctx.etape().pre,keep);}
const geiger=compteurGeiger();
let geste=null; // le geste en cours, à démonter au changement d'étape

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Le hasard',court:'Hasard'},{name:'La demi-vie',court:'Demi-vie'},{name:'Où sont passés les atomes ?',court:'Écrire'},
  {name:'La formule',court:'Formule'},{name:'Les grandeurs',court:'Grandeurs'},{name:'La datation',court:'Datation'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}];
// un pari : neutre à l'écran ; `juste` (3ᵉ case) ne sert qu'au profil de fin
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,juste:!!j,vrai:!!j}))});
// une question : une bonne réponse ; chaque option fausse a son explication et son indice (second essai)
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>({t:x,ok,fb,indice}))});
// Un noyau en HTML, A au-dessus de Z (radioactivite.css) : les options ne repassent pas par KaTeX. Insécable, et balisé de
// séparateurs invisibles pour que la voix lise « C 14 » et non « 146C ».
const IM='\u2063';
const nuc=(A,Z,X)=>`<span class="nw">${IM}<span class="nuc"><span>${A}${IM}</span><span>${String(Z).replace('-','−')}${IM}</span></span>${X}</span>`;
const bm='β<sup>−</sup>',bp='β<sup>+</sup>';
const NI='<i>N</i>',N0='<i>N</i><sub>0</sub>',Th='<i>t</i><sub>1/2</sub>',Nt='<i>N</i>(<i>t</i>)',a0='<i>a</i><sub>0</sub>',ai='<i>a</i>';
const N=t=>compte(D.vie,t);
// la date où il ne reste plus que n atomes de sa foule
const dateReste=n=>[...D.vie].sort((a,b)=>a-b)[NF-n-1];
const quand=t=>ent(arrondi(t));
// la courbe de l'élève, comparée à la loi : où s'en écarte-t-elle, et quelle idée cela trahit
function lireTrace(){
  const v=S.trace,f=v&&formeTrace(v);if(!v)return `Il en reste <b>${N(TMAX)}</b>. La chute est rapide au début, puis de plus en plus lente.`;
  // l'écart se dit en atomes, à la date où il est le plus grand dans le sens annoncé (« lente » : trop d'atomes chez lui)
  const sens=f==='rapide'?-1:1,ecart=t=>sens*(NF*v[Math.round((v.length-1)*t/TMAX)]-moyenne(t));
  const t0=[5000,10000,15000,20000].reduce((a,b)=>ecart(b)>ecart(a)?b:a),chiffre=ecart(t0)<8?'':`À ${ent(t0)} ans, tu en avais laissé ${Math.round(NF*v[Math.round((v.length-1)*t0/TMAX)])} ; il en reste environ ${Math.round(moyenne(t0))}.`;
  const fin='En vrai, ils partent vite au début, quand ils sont nombreux, puis de plus en plus lentement.';
  return {
    juste:'Ta courbe suit presque la vraie : bien vu. Vite au début, puis de plus en plus lentement.',
    droite:`Tu as tracé presque une droite : autant de départs chaque siècle. ${fin}`,
    'droite-rapide':`Tu as tracé une droite : autant de départs chaque siècle, puis plus rien. ${fin}`,
    plateau:`Tu les as fait tenir au début, comme des ampoules qui s’usent plus tard. ${fin}`,
    palier:'Bon début : vite d’abord. Mais ta courbe s’arrête à un palier. En vrai, la chute continue, de plus en plus lente.',
    lente:`La forme est la bonne : vite au début, puis plus lentement. Mais la vraie va plus vite. ${chiffre}`,
    rapide:`Tu les as fait partir plus vite qu’en vrai. ${chiffre}`,
    escalier:'Tu as dessiné des marches : des départs par à-coups. En vrai, il en part à tout moment, et de moins en moins à la fois.',
    aucun:`Tu les as presque tous gardés. ${fin}`,
    remonte:'Ta courbe remonte : un atome parti ne revient pas, le nombre ne peut que baisser.'}[f];}
// un bouton « passer » : seulement si la question d'entrée est réussie du premier coup
const saut=(cle,vers,oui,non)=>({premier:true,get html(){return ctx.juste(cle)?`<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`:`<p class="small">${non}</p>`;}});
const STEPS=[
/* ===== 0. l’énigme ===== */
{cle:'crane',beat:0,scene:'grotte',tag:'1961 · Jebel Irhoud',set:{q:1,a40:0,a300:0,silex:0,flam:0,ch:0,glow:0},
  text:['Au sud-est de Safi, des mineurs ont ouvert une grotte. En 1961, on y tombe par hasard sur un crâne humain, presque entier.','Quel âge lui donnes-tu ?'],
  pari:{sansMarque:'personne ne peut le deviner : la réponse arrive à l’étape suivante, et la leçon entière explique comment on l’a su',reveal:[{p:{a40:1},d:1100}],...BET([
    ['Quelques milliers d’années','Bien plus. On a d’abord pensé : environ 40 000 ans.'],
    ['Quelques dizaines de milliers d’années','C’est aussi ce qu’on a d’abord pensé : environ 40 000 ans.'],
    ['Quelques centaines de milliers d’années','Garde cette idée. On a d’abord pensé bien moins : environ 40 000 ans.']])}},
{cle:'horloge-cachee',beat:0,scene:'grotte',tag:'2017 · Jebel Irhoud',seq:[{p:{a300:1},d:1400,w:500}],
  text:['C’était beaucoup trop peu. En 2017, une nouvelle mesure tombe :',{t:'environ 300 000 ans. Ce sont parmi les plus anciens restes connus de notre espèce.',a:0,fort:true},{t:'Personne n’était là pour compter. Un os ne porte pas de date.',a:0},{t:'Pour connaître son âge, il faut une horloge qui a tourné dans le sol, toute seule, pendant tout ce temps. Tu vas en faire marcher une.',a:0}]},

/* ===== 1. le hasard ===== */
{cle:'ton-atome',beat:1,scene:'foule',set:{t:0,choisi:-1},ctl:'mon',vers:20000,vit:3600,needLabel:()=>S.mon==null?'Choisis un atome':'Tiens le bouton',
  text:['Tout être vivant contient un peu de carbone 14. Ces atomes-là disparaissent, tout seuls. En voici 400.','Lequel partira le premier, à ton avis ? Touche-le. Puis garde le doigt sur le bouton : tant que tu le tiens, les années passent.'],
  note:t=>{const i=S.mon;if(i==null)return '';const v=D.vie[i],r=1+D.vie.filter(x=>x<v).length;
    if(v<=t)return `Ton atome a tenu <b>${quand(Math.max(10,v))} ans</b> : ${r===1?'le tout premier des 400 ! Un coup de chance : recommence, et vois si tu peux le refaire.':`${ent(r-1)} autre${r>2?'s sont partis':' est parti'} avant lui.`} Rien, dans un atome, n’annonce son départ.`;
    return t>=20000?`Après 20 000 ans, le tien est <b>toujours là</b>. Rien, dans un atome, n’annonce son départ.`:'L’anneau rouge entoure le tien. Tiens le bouton : le temps passe.';}},
{cle:'dessine',beat:1,scene:'trace',set:{t:0,main:1,mini:0,autres:0,loi:0,guide:1},ctl:'trace',needLabel:'Trace d’abord',
  text:['Un atome seul est imprévisible. Et la foule ?','Au départ, 400. Trace avec le doigt combien il en restera, au fil des 30 000 ans.']},
{cle:'compare',beat:1,scene:'trace',set:{guide:0,main:1,mini:1,t:0},ctl:'course',vers:30000,vit:4200,needLabel:'Tiens le bouton',
  text:['Voici ta courbe. Fais passer le temps, et regarde où vont tes atomes.'],
  note:t=>t>=30000?lireTrace():t>0?`${quand(t)} ans : il en reste <b>${N(t)}</b>.`:''},
{cle:'foules',beat:1,scene:'trace',set:{t:30000,mini:0,main:0,autres:0,loi:0},seq:[{p:{autres:1},d:1600}],
  text:[{t:'Neuf autres foules de 400 atomes, en gris. Le hasard est différent à chaque fois ; l’allure est la même.',a:0},'Avec des milliards d’atomes par foule, les dix courbes seraient…'],
  pari:{reveal:[{p:{loi:1},d:1600}],...BET([
    ['encore plus écartées : plus d’atomes, plus de hasard','Chaque atome reste imprévisible, mais les écarts se compensent : les courbes se confondent.'],
    ['écartées comme ici','Plus la foule est grande, plus les écarts se compensent : les courbes se confondent.'],
    ['confondues : une seule courbe','Oui : chaque atome reste imprévisible, mais les écarts se compensent.',1]]),
    apres:{html:'<p class="small">Un seul atome : du hasard pur. Une [[population]] immense : une loi exacte. C’est pour cela qu’on peut s’en servir comme horloge.</p>'}}},
{cle:'v-part',beat:1,scene:'tranches',set:{rv:0},sujet:'une part de ce qui reste',
  text:['Un autre élément, plus rapide. Sur 1 000 atomes, 100 partent pendant la première minute.','Plus tard, il n’en reste que 500. Combien partent pendant la minute qui suit ?'],
  verifie:{reveal:[{p:{rv:1},d:900}],...VF([
    ['Environ 50',true,'Oui : chaque atome a 1 chance sur 10 de partir dans la minute. Sur 500, cela fait environ 50.'],
    ['Environ 100',false,'Ce serait vrai s’il en partait toujours autant. Mais chaque atome a 1 chance sur 10 : sur 500, il en part environ 50.','Combien de chances a UN atome de partir dans la minute ? Applique-le à ceux qui restent.'],
    ['Environ 200',false,'Les atomes ne se pressent pas quand ils sont moins nombreux. Chacun garde 1 chance sur 10 : environ 50 départs.','Un atome sait-il combien il en reste autour de lui ?']]),
    jumelle:{text:'Sur 800 atomes, 200 partent pendant la première heure. Plus tard, il en reste 400. Combien partent pendant l’heure qui suit ?',opts:VF([
      ['Environ 100',true,'Un quart de ce qui reste : 400 ÷ 4 = 100.'],['Environ 200',false,'200, c’était un quart de 800. Il n’en reste que 400.'],['Environ 400',false,'Ils ne partent pas tous : chacun a 1 chance sur 4.']]).opts}}},

/* ===== 2. la demi-vie ===== */
{cle:'marche2',beat:2,scene:'loi',set:{curve:1,ans:1,st1:0,st2:0,st3:0,st4:0,stSym:0,stN:0,nom:0,n0:0,pente:0,chif:0,th:0,tan:0},seq:[{p:{st1:1},d:1200,w:300}],
  text:[{t:`De 400 à 200 atomes, il a fallu ${ent(T14)} ans.`,a:0},'Et pour passer de 200 à 100, il faudra…'],
  pari:{reveal:[{p:{st2:1},d:1400}],...BET([
    ['moins longtemps : il y en a moins à perdre','Il y en a moins à perdre, mais il en part aussi moins à la fois. Regarde la deuxième marche : même largeur.'],
    ['exactement autant : c’est encore la moitié','Oui : la deuxième marche a la même largeur. Peu importe combien il en reste, la moitié part dans le même temps.',1],
    ['plus longtemps : les derniers résistent','Les survivants ont eu de la chance, ils ne résistent pas mieux. Regarde la deuxième marche : même largeur.']])}},
{cle:'duel',beat:2,scene:'loi',sujet:'un atome ne s’use pas',
  text:[`Un ami te dit : « Les 200 atomes qui restent ont déjà tenu ${ent(T14)} ans. Ils sont usés : ils vont partir plus vite. »`,'S’il avait raison, la deuxième marche serait…'],
  pari:{reveal:[{p:{usee:1},d:1400}],...VF([
    ['plus étroite que la première',true,`Oui : des atomes usés partiraient plus vite. Or tu l’as vue : même largeur. Après ${ent(T14)} ans, un atome se comporte comme un neuf.`],
    ['plus large que la première',false,'Plus large, ce serait des atomes devenus plus solides. Usés, ils partiraient plus vite : la marche serait plus étroite. Or elle a la même largeur.','S’ils partent plus vite, faut-il plus ou moins de temps pour en perdre la moitié ?'],
    ['de la même largeur',false,'C’est ce que tu as vu, pas ce que ton ami prédit. Usés, ils partiraient plus vite : la marche serait plus étroite. Elle ne l’est pas, donc il se trompe.','Ne dis pas ce que tu as vu : dis ce qu’on verrait s’ils étaient vraiment usés.']]),
    apres:{html:'<p class="small">Un atome n’a pas de mémoire : à chaque instant, le vieux et le neuf ont la même chance de partir.</p>'}}},
{cle:'demivie',beat:2,scene:'loi',set:{usee:0},seq:[{p:{st3:1},d:1100},{p:{st4:1,nom:1},d:1100,w:300}],
  text:[{t:'Encore la moitié : 50, puis 25. Toutes les marches ont la même largeur.',a:1},
    {t:'Ce qui change dans un atome qui part, c’est son centre, le noyau : on dit qu’il se [[desintegration|désintègre]].',a:1},
    {t:`Cette durée est la [[demivie|demi-vie]] ${Th} : la durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés.`,a:1,fort:true},
    {t:'C’est la définition demandée au bac. La courbe, elle, ne touche jamais zéro.',a:1}]},
{cle:'demi-n',beat:2,scene:'loi',set:{st1:0,st2:0,st3:0,st4:0,stSym:1,stN:1},
  text:[`Combien reste-t-il après plusieurs demi-vies ? On note ${N0} le nombre de noyaux au départ, ${Nt} le nombre restant à l’instant <i>t</i>.`],
  deriv:[
    {tex:tx`N(t_{1/2})=\dfrac{N_0}{2}`,alt:'N(t½) = N₀/2',r:'Après une demi-vie, il reste la moitié.',p:{st1:1}},
    {tex:tx`N(2\,t_{1/2})=\dfrac12\times\dfrac{N_0}{2}=\dfrac{N_0}{4}`,alt:'N(2 t½) = ½ × N₀/2 = N₀/4',r:'Pendant la deuxième, la moitié de ce qui restait part à son tour.',p:{st2:1}},
    {tex:tx`N(3\,t_{1/2})=\dfrac12\times\dfrac{N_0}{4}=\dfrac{N_0}{8}`,alt:'N(3 t½) = ½ × N₀/4 = N₀/8',r:'Une division par 2 à chaque demi-vie.',p:{st3:1}},
    {tex:tx`N(n\,t_{1/2})=\dfrac{N_0}{2^{n}}`,alt:'N(n t½) = N₀/2ⁿ',r:`Divisé <i>n</i> fois par 2 : par 2<sup><i>n</i></sup>, pas par <i>n</i>. C’est ce qui <b>reste</b> ; les noyaux désintégrés sont ${N0} − ${N0}/2<sup><i>n</i></sup>.`,p:{st4:1}}]},
{cle:'erreur',beat:2,scene:'loi',set:{st1:0,st2:0,st3:0,st4:0,stSym:0,stN:0},sujet:'la moitié de ce qui reste',
  text:['Un élève date un charbon où il reste 25 % du carbone 14. Il compte en parts du départ :',
    {t:'1. « Il en reste 25 %, donc 75 % sont partis. »<br>2. « La première demi-vie en emporte 50 %. »<br>3. « La deuxième en emporte 50 % aussi. »<br>',fort:true},
    `Il conclut : une demi-vie et demie, ${ent(1.5*T14)} ans. Quelle ligne est fausse ?`],
  pari:{fixe:true,reveal:[{p:{st1:1},d:800},{p:{st2:1},d:800}],...VF([
    ['La ligne 1',false,'25 % restent, 75 % sont partis : cette ligne est juste. C’est la 3 qui est fausse : la deuxième demi-vie emporte la moitié de ce qui <b>reste</b>, soit 25 % du départ.','25 et 75, cela fait bien 100. Cherche plus loin.'],
    ['La ligne 2',false,'Au bout d’une demi-vie, la moitié est partie : cette ligne est juste. C’est la 3 qui est fausse : la deuxième demi-vie emporte la moitié de ce qui <b>reste</b>, soit 25 % du départ.','La première demi-vie part de 100 %. Et la suivante, elle part de combien ?'],
    ['La ligne 3',true,`Oui : la deuxième emporte la moitié de ce qui <b>reste</b>, soit 25 % du départ. De 100 à 50, puis de 50 à 25 : deux demi-vies, ${ent(2*T14)} ans.`]])}},
{cle:'ruther',beat:2,scene:'ruther',tag:'1900 · Montréal',set:{pts:0,rest:0,stairs:0},seq:[{p:{pts:1},d:1000,w:200}],
  text:['Et de vraies mesures ? En 1900, Rutherford suit un gaz [[radioactivite|radioactif]], le thoron.',{t:`Le rayonnement qu’il émet tombe à la moitié en une minute environ : ${fr(RUTH[2][1],2)} à ${RUTH[2][0]} s.`,a:0},'Au bout de combien de temps tombe-t-il au quart ?'],
  pari:{reveal:[{p:{rest:1},d:1400},{p:{stairs:1},d:1600}],...BET([
    ['Vers 1 min 30 s',`Un quart, c’est la moitié de la moitié : deux demi-vies, donc vers 2 min. Sa mesure à ${RUTH[3][0]} s : ${fr(RUTH[3][1],2)}, presque un quart.`],
    ['Vers 2 min',`Oui : la moitié de la moitié, deux demi-vies. Sa mesure à ${RUTH[3][0]} s : ${fr(RUTH[3][1],2)}, presque un quart.`,1],
    ['Vers 4 min',`Quatre minutes, c’est trop : il en resterait bien moins qu’un quart. Le quart, c’est deux demi-vies, vers 2 min. Sa mesure à ${RUTH[3][0]} s : ${fr(RUTH[3][1],2)}.`]])}},
{cle:'v-demivie',beat:2,scene:'loi',set:{st1:0,st2:0,st3:0,st4:0,stSym:1,stN:0,ans:0},sujet:'N₀/2ⁿ après n demi-vies',
  text:['L’iode 131 a une demi-vie de 8 jours.',`Au bout de 32 jours, quelle part des noyaux initiaux ${N0} reste-t-il ?`],
  verifie:{reveal:[{p:{st1:1},d:700},{p:{st2:1},d:700},{p:{st3:1},d:700},{p:{st4:1},d:700}],...VF([
    [`${N0}/16`,true,`Oui : 32 jours = 4 demi-vies, et 2 × 2 × 2 × 2 = 16. Il reste 6,25 % des noyaux.`],
    [`${N0}/4`,false,'On divise par 2 à chaque demi-vie, pas par le nombre de demi-vies.','Divise-t-on par le nombre de demi-vies ?'],
    [`15${N0}/16`,false,'Ce sont les noyaux désintégrés, pas ceux qui restent.','Est-ce ce qui reste, ou ce qui est parti ?'],
    ['0',false,'La courbe ne touche jamais zéro : à chaque demi-vie, il reste la moitié.','La courbe touche-t-elle zéro ?']]),
    jumelle:{text:`Le thoron a une demi-vie d’environ 1 minute. Quelle part de ${N0} reste-t-il au bout de 6 minutes ?`,opts:VF([
      [`${N0}/64`,true,'6 demi-vies : on divise six fois par 2, et 2 × 2 × 2 × 2 × 2 × 2 = 64.'],[`${N0}/6`,false,'On divise par 2 à chaque demi-vie : six fois par 2, pas une fois par 6.'],[`${N0}/12`,false,'On ne multiplie pas 2 par 6 : on divise six fois par 2, donc par 64.']]).opts},
    apres:{html:`<p class="small">Et le crâne ? 300 000 ans, cela fait plus de cinquante demi-vies du carbone 14. Garde ce nombre : on y revient.</p>`}}},

/* ===== 3. écrire la désintégration ===== */
{cle:'sav-test',beat:3,scene:'atome',set:{atom:1,zoom:0,q:1,nota:0,iso:0,emit:0},sujet:'la composition d’un noyau',
  text:()=>[...(ctx.revient()?[]:['Où sont passés les atomes disparus ? Il faut regarder dans le noyau. Tu sais peut-être déjà lire son écriture : juste du premier coup, tu passes la suite.']),`QCM du bac 2022 (rattrapage) : le [[noyau]] ${nuc(14,6,'C')} contient…`],
  verifie:{...VF([
    ['6 protons et 8 neutrons',true,'Oui : 6 protons en bas, 14 nucléons en haut : 8 neutrons.'],
    ['6 protons et 14 neutrons',false,'En haut, 14 compte tous les nucléons : 14 − 6 = 8 neutrons.','Le nombre du haut compte-t-il seulement les neutrons ?'],
    ['14 protons et 6 neutrons',false,'C’est l’inverse : en bas, 6 protons ; en haut, 14 nucléons.','Lequel des deux nombres compte les protons ?'],
    ['8 protons et 6 neutrons',false,'Le nombre du bas, 6, compte les protons ; les neutrons sont 8.','Regarde le nombre du bas : que compte-t-il ?']]),
    jumelle:{text:`Et le noyau ${nuc(18,9,'F')} ?`,opts:VF([
      ['9 protons et 9 neutrons',true,'9 protons en bas ; 18 − 9 = 9 neutrons.'],['9 protons et 18 neutrons',false,'18 compte tous les nucléons : 18 − 9 = 9 neutrons.'],['18 protons et 9 neutrons',false,'Le nombre du bas, 9, compte les protons.']]).opts},
    apres:saut('sav-test','c14','Je sais lire un noyau : continuer','La suite te le montre en images.')}},
{cle:'sav-atome',beat:3,scene:'atome',set:{atom:1,zoom:0,q:0},seq:[{p:{zoom:1},d:1800,w:900}],
  text:['Un [[atome]] : au centre, un noyau minuscule ; autour, des électrons, de charge négative.',
    {t:'Zoom sur le noyau du carbone 14 : des [[proton|protons]], de charge positive, et des [[neutron|neutrons]], sans charge.',a:0},
    {t:'Protons et neutrons sont les [[nucleon|nucléons]] du noyau : ici 6 protons et 8 neutrons, 14 nucléons.',a:0,fort:true}]},
{cle:'sav-notation',beat:3,scene:'atome',set:{zoom:1},seq:[{p:{nota:1},d:1300},{p:{iso:1},d:1200,w:700}],
  text:['Un noyau s’écrit avec le [[symbole]] X de son élément et deux nombres.',
    {t:'En haut, <i>A</i>, le [[nombremasse|nombre de masse]] : les nucléons. En bas, <i>Z</i>, le [[nombrecharge|nombre de charge]] : les protons. Il reste <i>N</i> = <i>A</i> − <i>Z</i> neutrons.',a:0},
    {t:'Le carbone 12 a lui aussi 6 protons, mais 6 neutrons : même <i>Z</i>, <i>A</i> différent. Ce sont deux [[isotope|isotopes]] du carbone.',a:1,fort:true}],
  tex:[[tx`{}^{A}_{Z}\mathrm{X}\qquad ${nucT(14,6,'C')}\qquad ${nucT(12,6,'C')}`,'A Z X ; carbone 14 ; carbone 12']]},
{cle:'c14',beat:3,scene:'transmutation',set:{u:0,cas:0},
  text:['Voici ce qui arrive à un de tes atomes de carbone 14, quand il « disparaît ».',`Un de ses neutrons se change en proton, et une [[betamoins|particule ${bm}]], un électron, est émise. Que devient le noyau ?`],
  pari:{reveal:[{p:{u:1},d:3200}],...BET([
    ['Toujours du carbone 14','Il a maintenant 7 protons : ce n’est plus du carbone. C’est de l’azote 14, un autre élément.'],
    ['De l’azote 14 : 7 protons, 7 neutrons','Oui : un proton de plus, c’est un autre élément ; le nombre de nucléons, 14, ne change pas.',1],
    ['Du carbone 13 : il a perdu un nucléon','Aucun nucléon ne part : un neutron devient un proton. 14 nucléons, dont 7 protons : de l’azote 14.']]),
    apres:{html:'<p class="small">Sur le diagramme (<i>N</i> neutrons en abscisse, <i>Z</i> protons en ordonnée), le point du noyau saute d’une case. Noyau père → noyau fils + particule : c’est une [[desintegration|désintégration]], [[aleatoire|aléatoire]]. Ce phénomène est la [[radioactivite|radioactivité]].</p><p class="small">Chaque carbone 14 disparu a laissé un azote 14 : noyaux formés = <i>N</i><sub>0</sub> − <i>N</i>.</p>'}}},
{cle:'spontanee',beat:3,scene:'four',set:{rv:0},sujet:'comparer à un témoin',
  text:['Ton ami insiste : « En chauffant, on accélère la désintégration. » Tu as des échantillons et un four.','Quelle expérience tranche ?'],
  pari:{reveal:[{p:{rv:.5},d:1500}],...VF([
    ['Deux échantillons identiques : j’en chauffe un, je compare',true,'Oui : une seule chose change, la température. L’autre échantillon est le témoin.'],
    ['Un seul échantillon : je le chauffe et je regarde s’il décroît',false,'Il décroît aussi sans être chauffé : on ne saurait pas si la chaleur y est pour quelque chose. Il faut un témoin, identique et non chauffé.','Décroît-il aussi quand on ne le chauffe pas ? Comment ferais-tu la différence ?'],
    ['Deux éléments différents : je chauffe les deux, je compare',false,'S’ils n’ont pas le même rythme, est-ce la chaleur ou l’élément ? On ne change qu’une chose à la fois : deux échantillons identiques, un seul chauffé.','Si les deux rythmes diffèrent, qu’est-ce qui en est la cause ?']])}},
{cle:'chauffe',beat:3,scene:'four',set:{rv:.5},sujet:'une désintégration spontanée',
  text:['L’expérience est prête : un échantillon au four, son témoin à côté.','La chaleur accélère une réaction chimique. Ici, l’activité de l’échantillon chauffé va baisser…'],
  pari:{reveal:[{p:{rv:1},d:1600}],...BET([
    ['plus vite que celle du témoin','C’est ce qui arriverait pour une réaction chimique. Ici, les deux courbes se confondent : la chaleur ne change rien.'],
    ['comme celle du témoin','Oui : les deux courbes se confondent. La chaleur ne change rien.',1],
    ['plus lentement que celle du témoin','Les deux courbes se confondent : la chaleur ne freine rien, n’accélère rien.']]),
    apres:{html:'<p class="small">Une réaction chimique touche les électrons ; ici, c’est le noyau qui change, tout seul, sans cause extérieure. Température, pression : rien n’y fait. On dit la désintégration [[desintegration|spontanée]].</p>'}}},
{cle:'soddy',beat:3,scene:'desint',set:{ty:0,rv:1},
  text:['Reviens à ton carbone 14. Écris sa désintégration comme au bac : noyau père → noyau fils + particule. Puis compte, avant et après la flèche.'],
  deriv:[
    {tex:tx`${nucT(14,6,'C')}\longrightarrow ${nucT(14,7,'N')}+${nucT(0,-1,'e')}`,alt:'carbone 14 donne azote 14 plus un électron',r:'L’électron s’écrit avec <i>A</i> = 0 (aucun nucléon) et <i>Z</i> = −1 (sa charge).'},
    {tex:tx`A\,:\ 14=14+0\qquad Z\,:\ 6=7+(-1)`,alt:'A : 14 = 14 + 0 ; Z : 6 = 7 + (−1)',r:'Le nombre de nucléons et la charge sont les mêmes des deux côtés de la flèche.'},
    {tex:tx`{}^{A}_{Z}\mathrm{X}\longrightarrow{}^{A'}_{Z'}\mathrm{Y}+{}^{a}_{z}\mathrm{P}`,alt:'X donne Y plus P',r:'En général : un noyau père X, un noyau fils Y, une particule P.'},
    {tex:tx`A=A'+a\qquad Z=Z'+z`,alt:'A = A′ + a ; Z = Z′ + z',r:'Ce sont les deux [[soddy|lois de conservation]], dites de Soddy : elles valent pour toute réaction nucléaire.'}]},
{cle:'alpha',beat:3,scene:'desint',set:{ty:1,rv:0},
  text:['L’uranium 238 émet une [[alpha|particule α]] : un noyau d’hélium, 2 protons et 2 neutrons. Que devient le noyau d’uranium ?'],
  pari:{reveal:[{p:{rv:1},d:1100}],...BET([
    ['Il perd 4 nucléons, et garde ses 92 protons','L’erreur classique : « α ne change que <i>A</i> ». α emporte aussi 2 protons : <i>Z</i> passe de 92 à 90. C’est du thorium 234.'],
    ['Il perd 4 nucléons, dont 2 protons','Oui : <i>A</i> = 238 − 4 = 234 et <i>Z</i> = 92 − 2 = 90. Le noyau fils est le thorium 234.',1],
    ['Il perd 2 nucléons, dont 2 protons','α compte 4 nucléons : <i>A</i> baisse de 4, <i>Z</i> de 2. Le noyau fils est le thorium 234.']]),
    apres:{tex:[[tx`${nucT(238,92,'U')}\longrightarrow ${nucT(234,90,'Th')}+${nucT(4,2,'He')}`,'uranium 238 donne thorium 234 plus hélium 4']]}}},
{cle:'betaplus',beat:3,scene:'transmutation',set:{u:0,cas:1},
  text:[`Le fluor 18 (imagerie médicale) émet un [[positon]] ${nuc(0,'+1','e')} : comme un électron, mais de charge +<i>e</i> (nombre de charge +1). C’est la radioactivité ${bp}. Que devient <i>Z</i> ?`],
  pari:{reveal:[{p:{u:1},d:3200}],...BET([
    ['<i>Z</i> augmente de 1',`Ce serait vrai en ${bm}. Ici la particule emporte +1 : <i>Z</i> passe de 9 à 8, de l’oxygène 18.`],
    ['<i>Z</i> diminue de 1','Oui : la charge se conserve, 9 = 8 + 1, et <i>A</i> ne change pas. De l’oxygène 18.',1],
    ['<i>Z</i> ne change pas','La particule emporte une charge +1 : pour que la charge se conserve, <i>Z</i> passe de 9 à 8.']]),
    apres:{tex:[[tx`${nucT(18,9,'F')}\longrightarrow ${nucT(18,8,'O')}+${nucT(0,'+1','e')}`,'fluor 18 donne oxygène 18 plus un positon']]}}},
{cle:'gamma',beat:3,scene:'desint',set:{ty:3,rv:0},
  text:[`L’iridium 192 (sujet 2024) est émetteur ${bm} ; son noyau fils, trop énergétique, émet en plus un [[gamma|rayonnement γ]]. Change-t-il <i>A</i> ou <i>Z</i> ?`],
  pari:{reveal:[{p:{rv:1},d:1100}],...BET([
    ['Il diminue <i>Z</i> de 1',`γ n’a pas de charge. C’est ${bm} qui fait passer <i>Z</i> de 77 à 78.`],
    ['Il diminue <i>A</i> de 1','γ n’emporte aucun nucléon : <i>A</i> ne change pas. C’est une onde électromagnétique.'],
    ['Ni <i>A</i> ni <i>Z</i>','Oui : γ n’a ni masse ni charge. Il accompagne α ou β sans changer <i>A</i> ni <i>Z</i>.',1]]),
    apres:{tex:[[tx`${nucT(192,77,'Ir')}\longrightarrow ${nucT(192,78,'Pt')}^{*}+${nucT(0,-1,'e')}`,'iridium 192 donne platine 192 excité plus un électron'],[tx`${nucT(192,78,'Pt')}^{*}\longrightarrow ${nucT(192,78,'Pt')}+\gamma`,'le platine 192 excité se désexcite en émettant un rayonnement gamma']],html:'<p class="small">L’étoile marque un noyau formé avec trop d’énergie : on le dit excité.</p>'}}},
{cle:'nz',beat:3,scene:'nz',set:{pt:1,fl:0,dom:0},sujet:'le diagramme (N, Z)',
  text:['Range les noyaux sur un diagramme : <i>N</i> en abscisse, <i>Z</i> en ordonnée. Les noyaux stables y dessinent une bande, la vallée de stabilité.',
    {t:'Le noyau rouge a trop de neutrons. Pour se rapprocher de la vallée, il émet…',fort:true}],
  pari:{reveal:[{p:{fl:1},d:900},{p:{dom:1},d:700}],apres:{html:`<p class="small">Trois domaines à reconnaître : trop de neutrons, ${bm} ; trop de protons, ${bp} ; noyaux lourds (<i>Z</i> > 82), α.</p>`},...VF([
    [`${bm} : un neutron devient un proton`,true,'Oui : <i>N</i> diminue de 1 et <i>Z</i> augmente de 1. Le point remonte vers la vallée.'],
    [`${bp} : un proton devient un neutron`,false,`${bp} ajoute un neutron : le noyau s’éloignerait encore. C’est la voie des noyaux qui ont trop de protons.`,'Il a trop de neutrons. Quelle émission en fait disparaître un ?'],
    ['α : deux protons et deux neutrons partent',false,`α est la voie des noyaux lourds, au-delà de <i>Z</i> = 82. Ici, un neutron de trop devient un proton : ${bm}.`,'Ce noyau n’est pas un noyau lourd. Quelle émission change un neutron en proton ?']])}},
{cle:'v-isotopes',beat:3,scene:'nz',set:{fl:0,dom:0,iso:0},sujet:'les isotopes',
  text:['Deux [[isotope|isotopes]] ont le même nombre de protons, mais pas le même nombre de neutrons.','Le point rouge est l’étain 132 : 50 protons, 82 neutrons. Où est l’étain 120, un autre isotope ?'],
  verifie:{reveal:[{p:{iso:1},d:900}],...VF([
    ['sur la même ligne horizontale, à gauche',true,'Oui : même <i>Z</i>, donc même hauteur ; 120 − 50 = 70 neutrons, donc plus à gauche. Le QCM de 2025 portait là-dessus.'],
    ['sur la même ligne verticale, plus bas',false,'Plus bas, il aurait moins de protons : ce ne serait plus de l’étain. Même <i>Z</i>, même hauteur.','Plus bas, combien de protons ? Est-ce encore de l’étain ?'],
    ['sur la même diagonale, vers l’origine',false,'En diagonale, <i>N</i> et <i>Z</i> changent tous les deux : ce ne serait plus de l’étain. Même <i>Z</i>, même hauteur.','Lequel des deux nombres ne change pas, entre deux isotopes ?']])}},
{cle:'v-ecrire',beat:3,scene:'desint',set:{ty:4,rv:0},sujet:'écrire une désintégration',
  text:[`Sujet 2021 : le plutonium 238 ${nuc(238,94,'Pu')} subit une désintégration α. Son noyau fils est…`],
  verifie:{...VF([
    [nuc(234,92,'U'),true,'Oui : <i>A</i> = 238 − 4 = 234 et <i>Z</i> = 94 − 2 = 92 : l’uranium 234.'],
    [nuc(238,93,'Np'),false,`Ce serait ${bp} : <i>Z</i> − 1, <i>A</i> inchangé. α emporte 4 nucléons, dont 2 protons.`,'Une particule α emporte-t-elle des nucléons ?'],
    [nuc(234,94,'Pu'),false,'α emporte aussi 2 protons : <i>Z</i> baisse de 2. Ce n’est plus du plutonium.','« α ne change que <i>A</i> » : vraiment ?'],
    [nuc(238,92,'U'),false,'<i>Z</i> est juste, mais <i>A</i> baisse de 4 : 238 − 4 = 234.','Et le nombre de nucléons ?']]),jumelle:{text:`Le tritium ${nuc(3,1,'H')} est émetteur ${bm}. Son noyau fils est…`,opts:VF([
      [nuc(3,2,'He'),true,'<i>A</i> ne change pas, <i>Z</i> augmente de 1 : l’hélium 3.'],[nuc(2,1,'H'),false,`En ${bm}, aucun nucléon ne part : <i>A</i> reste 3.`],[nuc(3,0,'n'),false,`En ${bm}, un neutron devient un proton : <i>Z</i> augmente.`]]).opts},reveal:[{p:{rv:1},d:1000}]}},

/* ===== 4. la formule ===== */
{cle:'rappel',beat:4,scene:'loi',set:{curve:1,ans:1,st1:0,st2:0,st3:0,st4:0,stSym:1,stN:0,nom:0,n0:0,usee:0},sujet:'désintégrés ou restants',
  text:()=>[...(ctx.revient()?[]:['Mi-parcours : c’est le bon moment pour une pause. Avant de repartir, un piège des copies.']),
    {t:`QCM du bac 2023 : au bout de <i>t</i> = 2${Th}, les noyaux désintégrés représentent, du nombre initial…`,fort:true}],
  verifie:{fixe:true,reveal:[{p:{st1:1},d:700},{p:{st2:1},d:700}],opts:[
    {t:'25 %',fb:`25 %, c’est ce qui <b>reste</b> (${N0}/4). Les désintégrés, ce sont tous les autres : 75 %.`,indice:'Est-ce la part qui reste, ou celle qui s’est désintégrée ?'},
    {t:'50 %',fb:`La moitié part pendant la <b>première</b> demi-vie. Après deux, il reste ${N0}/4 : 75 % se sont désintégrés.`,indice:'Combien de demi-vies se sont écoulées ?'},
    {t:'75 %',ok:true,fb:`Oui : il reste ${N0}/4 = 25 %, donc 75 % se sont désintégrés. Le sujet proposait 25 % : c’était une des affirmations fausses.`}]}},
{cle:'deltaN',beat:4,scene:'tranches',set:{rv:1},sujet:'ΔN = −λNΔt',
  text:['Reprends l’élément rapide : chaque atome a environ 1 chance sur 10 de partir dans la minute. Sur 500 atomes, en 1 minute : 0,1 × 500 × 1 = 50 départs.',
    {t:'Ce 0,1 par minute se note λ : la [[constanteradio|constante radioactive]]. C’est la chance qu’a un noyau de partir, par unité de temps.',fort:true},
    `Et sur ${NI} noyaux, combien partent pendant une courte durée Δ<i>t</i> ?`],
  verifie:VF([
    [`λ${NI}Δ<i>t</i>`,true,`Oui, une part de ce qui reste. ${NI} diminue d’autant : sa [[variation]] est Δ${NI} = −λ${NI}Δ<i>t</i>.`],
    [`λ${N0}Δ<i>t</i>`,false,`On compte les ${NI} noyaux qui restent.`,'Les noyaux déjà désintégrés peuvent-ils encore se désintégrer ?'],
    ['λΔ<i>t</i>',false,`C’est la chance d’un seul noyau ; avec ${NI} noyaux, il en part ${NI} fois plus.`,'C’est la chance d’un seul noyau. Et combien y en a-t-il ?']])},
{cle:'dNdt',beat:4,scene:'loi',set:{pente:0,n0:1,st1:0,st2:0,stSym:0},
  text:['Une loi pour toutes les durées : divise par Δ<i>t</i>, puis fais tendre Δ<i>t</i> vers 0.'],
  deriv:[
    {tex:tx`\Delta N=-\lambda\,N\,\Delta t`,alt:'ΔN = −λNΔt',r:`La variation de ${NI} pendant Δ<i>t</i>. Elle est négative : λ${NI}Δ<i>t</i> noyaux sont partis.`},
    {tex:tx`\dfrac{\Delta N}{\Delta t}=-\lambda\,N`,alt:'ΔN/Δt = −λN',r:`On divise par Δ<i>t</i> : la variation de ${NI} par unité de temps.`},
    {tex:tx`\dfrac{dN}{dt}=-\lambda\,N`,alt:'dN/dt = −λN',r:`Quand Δ<i>t</i> tend vers 0, ce taux devient la [[derivee|dérivée]] d${NI}/d<i>t</i>. La pente de la courbe est proportionnelle à ce qui reste.`,p:{pente:1}}]},
{cle:'x-test',beat:4,scene:'loi',set:{pente:1},sujet:'dériver e^(kt)',
  text:()=>[`Il faut une fonction proportionnelle à sa propre dérivée : la [[exponentielle|fonction exponentielle]].${ctx.revient()?'':' Juste du premier coup, tu sautes le rappel.'}`,'La dérivée de <i>t</i> ↦ e<sup>−2<i>t</i></sup> est…'],
  verifie:{...VF([
    ['−2e<sup>−2<i>t</i></sup>',true,'Oui : (e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>, ici avec <i>k</i> = −2.'],
    ['e<sup>−2<i>t</i></sup>',false,'Ici l’exposant est −2<i>t</i> : le −2 descend devant. (e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>.','Que devient le −2 de l’exposant quand on dérive ?'],
    ['−2<i>t</i>e<sup>−2<i>t</i></sup>',false,'On ne multiplie pas par l’exposant entier, seulement par la dérivée de −2<i>t</i>, qui est −2.','Dérive seulement l’exposant −2<i>t</i> : que trouves-tu ?']]),
    apres:saut('x-test','verif','Je la connais : passer le rappel','Le rappel suit, en une étape.')}},
{cle:'expo',beat:4,scene:'expo',set:{ex:0,emx:0,tg:0,ln2:0},seq:[{p:{ex:1},d:1400},{p:{tg:1},d:900,w:500},{p:{emx:1},d:1400,w:500}],
  text:['La [[exponentielle|fonction exponentielle]] <i>x</i> ↦ e<sup><i>x</i></sup> est la fonction égale à sa propre dérivée qui vaut 1 en 0 : (e<sup><i>x</i></sup>)′ = e<sup><i>x</i></sup>, e<sup>0</sup> = 1 ; e ≈ 2,718.',
    {t:'En chaque point, sa pente est égale à sa hauteur.',a:1},
    {t:'Avec un nombre <i>k</i> : (e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>. Si <i>k</i> est négatif, pour <i>t</i> ≥ 0, e<sup><i>kt</i></sup> décroît de 1 vers 0 sans jamais l’atteindre.',a:2,fort:true}]},
{cle:'verif',beat:4,scene:'trace',sujet:'dériver N₀e^(−λt)',set:{t:TMAX,main:1,mini:0,autres:0,loi:0,guide:0,formule:0},
  text:[`Voici tes 400 atomes. Quelle formule les suit ? Essaie la fonction ${Nt} = ${N0}e<sup>−λ<i>t</i></sup> : vérifie-t-elle d${NI}/d<i>t</i> = −λ${NI}, en partant de ${N0} ?`],
  pari:{label:'D’abord, la dérivée : N′(t) = ?',reveal:[{p:{loi:1},d:2200,w:200},{p:{formule:1},d:800}],
    apres:{tex:[[tx`N'(t)=-\lambda\,N_0\,e^{-\lambda t}=-\lambda\,N(t)`,'N′(t) = −λ N₀ e^(−λt) = −λ N(t)'],[tx`N(0)=N_0\,e^{0}=N_0`,'N(0) = N₀ e⁰ = N₀'],[tx`N(t)=N_0\,e^{-\lambda t}`,'N(t) = N₀ e^(−λt)']],
      html:`<p class="small">L’équation est vérifiée, et la fonction part bien de ${N0}. C’est la <b>loi de décroissance radioactive</b> (on admet que c’est la seule solution). ${N0} : le nombre de noyaux à <i>t</i> = 0.</p>`},opts:[
    {t:`−λ ${N0} e<sup>−λ<i>t</i></sup>`,ok:true,fb:'Oui : (e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>, avec <i>k</i> = −λ.'},
    {t:`${N0} e<sup>−λ<i>t</i></sup>`,indice:'(e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>. Ici, que vaut <i>k</i> ?',fb:'Il manque le facteur −λ : (e<sup><i>kt</i></sup>)′ = <i>k</i>e<sup><i>kt</i></sup>, avec <i>k</i> = −λ.'},
    {t:`−λ<i>t</i> ${N0} e<sup>−λ<i>t</i></sup>`,indice:'Le facteur qui descend est le coefficient de <i>t</i>. Lequel est-ce ?',fb:'Seul le coefficient de <i>t</i> descend devant : −λ, pas −λ<i>t</i>.'}]}},

/* ===== 5. les grandeurs ===== */
{cle:'ln',beat:5,scene:'expo',set:{ex:1,tg:0,emx:0,ln2:0},seq:[{p:{ln2:1},d:1200,w:300}],
  text:['Le [[ln|logarithme népérien]], ln, fait le chemin inverse : pour <i>a</i> &gt; 0, e<sup><i>x</i></sup> = <i>a</i> ⇔ <i>x</i> = ln <i>a</i>.',
    {t:'Par exemple, e<sup><i>x</i></sup> = 2 ⇔ <i>x</i> = ln 2 ≈ 0,693.',a:0,fort:true},
    'C’est la touche ln de ta calculatrice. L’exponentielle et ln : tu n’as besoin de rien d’autre pour la suite.']},
{cle:'ln2',beat:5,scene:'loi',sujet:'t_{1/2} = ln 2/λ',set:{th:0,st1:0,n0:1,pente:0},
  text:[`Peut-on calculer la demi-vie à partir de λ ? Écris qu’au bout de ${Th}, il reste la moitié.`],
  deriv:[
    {tex:tx`N_0\,e^{-\lambda t_{1/2}}=\dfrac{N_0}{2}`,alt:'N₀ e^(−λ t½) = N₀/2',r:'La définition de la demi-vie, avec la loi de décroissance.'},
    {tex:tx`e^{-\lambda t_{1/2}}=\dfrac12\iff e^{\lambda t_{1/2}}=2`,alt:'e^(−λ t½) = 1/2 ⇔ e^(λ t½) = 2',r:`On divise par ${N0}, qui n’est pas nul, puis on prend l’inverse.`}],
  pari:{label:'La ligne suivante ?',reveal:[{p:{st1:1,th:1},d:700}],
    apres:{tex:[[tx`t_{1/2}=\dfrac{\ln 2}{\lambda}`,'t½ = ln 2 / λ']],
      html:`<p class="small">${N0} a disparu : la demi-vie ne dépend pas du nombre de noyaux. Pour le carbone 14, λ ≈ ${sciH(Math.LN2/T14)} an<sup>−1</sup> : un noyau a environ 1 chance sur ${ent(Math.round(T14/Math.LN2/100)*100)} de partir dans l’année.</p><p class="small">Au bout de <i>n</i> demi-vies, λ<i>t</i> = <i>n</i> ln 2, et e<sup>−λ<i>t</i></sup> = 1/2<sup><i>n</i></sup> : les marches et la formule, c’est la même loi.</p>`},opts:[
    {t:`λ ${Th} = ln 2`,ok:true,fb:'Oui : e<sup><i>x</i></sup> = 2 ⇔ <i>x</i> = ln 2.'},
    {t:`λ ${Th} = 2`,indice:'Pour enlever une exponentielle, quelle fonction applique-t-on ?',fb:'On enlève l’exponentielle avec le logarithme : e<sup><i>x</i></sup> = 2 ⇔ <i>x</i> = ln 2.'},
    {t:`λ ${Th} = 1`,indice:'Si λ<i>t</i> valait 1, que vaudrait e<sup>λ<i>t</i></sup> ? Est-ce 2 ?',fb:`Ce serait écrire ${Th} = 1/λ : l’erreur classique. e<sup>1</sup> ≈ 2,72, pas 2. Il faut λ ${Th} = ln 2 ≈ 0,69.`}]}},
{cle:'activite',beat:5,scene:'loi',set:{th:0,st1:0,n0:0,pente:0},
  text:['Un détecteur compte des désintégrations, pas des noyaux.','Au début, avec 400 atomes de carbone 14, ils partent au rythme de 48 par millénaire. Quand il n’en reste que 200, le rythme est de…'],
  pari:{reveal:[{p:{pente:1,chif:1},d:1400}],...BET([
    ['48 par millénaire, toujours','Chaque atome garde la même chance de partir : moitié moins d’atomes, moitié moins de départs, 24.'],
    ['24 par millénaire','Oui : moitié moins d’atomes, moitié moins de départs. La pente de la courbe suit.',1],
    ['96 par millénaire','Ce serait le double, avec moitié moins d’atomes. Le rythme baisse avec eux : 24.']]),
    apres:{html:'<p class="small">Compté par seconde, ce rythme est l’[[activite|activité]] <i>a</i>, en [[becquerel|becquerels]] : 1 Bq = 1 désintégration par seconde.</p>'}}},
{cle:'a-lambda',beat:5,scene:'loi',set:{pente:1,chif:1},
  text:['Relie l’activité au nombre de noyaux restants.'],
  deriv:[
    {tex:tx`a(t)=-\dfrac{dN}{dt}`,alt:'a(t) = −dN/dt',r:`Les désintégrations par seconde. ${NI} diminue : d${NI}/d<i>t</i> &lt; 0, d’où le signe −.`},
    {tex:tx`a(t)=\lambda\,N(t)`,alt:'a(t) = λ N(t)',r:`Car d${NI}/d<i>t</i> = −λ${NI}. Plus il reste de noyaux, plus l’activité est grande.`},
    {tex:tx`a(t)=a_0\,e^{-\lambda t}\qquad a_0=\lambda\,N_0`,alt:'a(t) = a₀ e^(−λt), avec a₀ = λ N₀',r:`L’activité suit la même loi que ${NI}, avec la même demi-vie : ${Th} se lit sur une courbe <i>a</i>(<i>t</i>) comme sur ${Nt}.`}]},
{cle:'a-n0',beat:5,scene:'sujet',set:{n:0,ok:0},ctl:'calc',etats:[{p:{ok:1}}],needLabel:'Calcule d’abord',sujet:'N₀ = a₀/λ',
  text:['Sujet 2024 : combien de noyaux dans cette source d’iridium 192 ? On connaît son activité et sa demi-vie.',
    `Un becquerel, c’est une désintégration par <b>seconde</b> : il faut λ en s<sup>−1</sup>. Calcule ${N0}.`]},
{cle:'masse',beat:5,scene:'masse',set:{ok:0},ctl:'calc',etats:[{p:{ok:1}}],needLabel:'Calcule d’abord',sujet:'N₀ = (m/M)·N_A',
  text:[`Autre départ possible : une masse. Dans ${M_I} g d’iode 131, il y a 6,02 × 10<sup>23</sup> noyaux : une mole (${M_I} g·mol<sup>−1</sup>, c’est la [[massemolaire|masse molaire]] <i>M</i> ; 6,02 × 10<sup>23</sup> mol<sup>−1</sup>, le [[avogadro|nombre d’Avogadro]] <i>N</i><sub>A</sub>).`,
    'Tu en as 1,0 µg, un millionième de gramme. Combien de noyaux ?']},
{cle:'tau',beat:5,scene:'loi',set:{pente:0,n0:1,tan:0,th:0,st1:0},
  text:['Une autre durée, la [[tau|constante de temps]] τ = 1/λ, se lit avec la [[tangente]] à l’origine.'],
  deriv:[
    {tex:tx`\tau=\dfrac1\lambda`,alt:'τ = 1/λ',r:'λ<i>t</i> est un exposant, sans unité : λ est en s<sup>−1</sup> et τ en secondes. C’est l’[[dimensions|équation aux dimensions]].'},
    {tex:tx`y=N_0-\lambda N_0\,t=N_0\,(1-\lambda t)`,alt:'y = N₀ − λN₀t = N₀(1 − λt)',r:`La tangente en <i>t</i> = 0 : elle part de ${N0}, avec la pente <i>N</i>′(0) = −λ${N0}.`},
    {tex:tx`y=0\iff t=\dfrac1\lambda=\tau`,alt:'y = 0 ⇔ t = 1/λ = τ',r:'Elle coupe l’axe des temps en τ : c’est ainsi qu’on lit τ sur une courbe.',p:{tan:1}},
    {tex:tx`N(\tau)=N_0\,e^{-1}\approx 0{,}37\,N_0`,alt:'N(τ) = N₀ e⁻¹ ≈ 0,37 N₀',r:`À <i>t</i> = τ, il reste environ 37 % des noyaux ; à <i>t</i> = ${Th}, 50 %.`}]},
{cle:'v-tau',beat:5,scene:'loi',set:{tan:1},sujet:'τ et t½',
  text:['À <i>t</i> = τ, quelle part des noyaux initiaux s’est déjà désintégrée ?'],
  verifie:{fixe:true,...VF([
    ['37 %',false,'37 %, c’est ce qui reste à <i>t</i> = τ : e<sup>−1</sup> ≈ 0,37. Désintégrés : 100 % − 37 % = 63 %.','Est-ce la part qui reste, ou celle qui est partie ?'],
    ['50 %',false,`Ça, c’est à <i>t</i> = ${Th}. Or τ est plus long que ${Th} (${Th} ≈ 0,69 τ) : plus de la moitié est partie.`,'À quel instant la moitié exactement est-elle partie ?'],
    ['63 %',true,'Oui : il reste e<sup>−1</sup> ≈ 37 %, donc 63 % se sont désintégrés. Sur la courbe, on lit les 37 % qui restent.']])}},

/* ===== 6. la datation ===== */
{cle:'horloge',beat:6,scene:'horloge',set:{curve:0,st:0,r:30,line:0,age:0,xmax:40000,irh:0},seq:[{p:{curve:1},d:1800},{p:{st:1},d:900}],
  text:['Tu as maintenant tout pour dater. Un être vivant échange sans cesse du carbone avec l’air ; la part de carbone 14 dans son corps reste constante.',{t:'À sa mort, les échanges cessent : le carbone 14 n’est plus renouvelé, son activité décroît.',a:0},{t:`L’horloge démarre. Demi-vie du carbone 14 : ${ent(T14)} ans (la valeur est donnée dans l’énoncé).`,a:1,fort:true}]},
{cle:'pari30',beat:6,scene:'horloge',
  text:['Un charbon de bois trouvé dans un ancien foyer a une activité égale à 30 % de celle d’un bois vivant de même masse.','Sans calcul, son âge est…'],
  pari:{reveal:[{p:{line:1},d:1200}],...BET([
    [`Moins de ${ent(T14)} ans`,'Moins d’une demi-vie, il resterait plus de 50 %. Or 30 % est entre 50 % (une demi-vie) et 25 % (deux).'],
    [`Entre ${ent(T14)} et ${ent(2*T14)} ans`,'Oui : 30 % est entre 50 % et 25 %, donc entre une et deux demi-vies.',1],
    [`Plus de ${ent(3*T14)} ans`,'Après trois demi-vies, il ne resterait que 12,5 %. 30 % est entre 50 % et 25 % : entre une et deux demi-vies.']])}},
{cle:'lecture',beat:6,scene:'foule',set:{t:0,choisi:-1},ctl:'temps',vers:()=>dateReste(120),vit:2600,needLabel:'Tiens le bouton',
  text:['Reviens au charbon qui a gardé 30 % de son carbone 14. Ta foule peut déjà le dater.','30 % de 400, cela fait 120 atomes. Fais passer le temps jusqu’à ce qu’il en reste 120.'],
  note:t=>t>=dateReste(120)?`Il en reste 120 : <b>${quand(t)} ans</b> ont passé. Tu viens de dater un charbon, sans formule. Avec si peu d’atomes, le hasard peut t’éloigner de mille ans : le calcul fera mieux.`:t>0?`Il en reste <b>${N(t)}</b>. Continue.`:''},
{cle:'litteral',beat:6,scene:'horloge',set:{line:1,age:0,r:30},sujet:'isoler l’exponentielle',
  text:['Maintenant le calcul, comme le correcteur l’attend : l’expression littérale d’abord.'],
  deriv:[
    {tex:tx`a_1=a_0\,e^{-\lambda t_1}`,alt:'a₁ = a₀ e^(−λ t₁)',r:`La loi, écrite pour l’activité. ${a0} : celle d’un bois vivant de même masse ; <i>a</i><sub>1</sub> : celle du charbon.`}],
  pari:{label:'La ligne suivante ?',...VF([
    ['<i>a</i><sub>0</sub>/<i>a</i><sub>1</sub> = e<sup>λ<i>t</i><sub>1</sub></sup>',true,'Oui : on divise par <i>a</i><sub>0</sub>, puis on prend l’inverse des deux côtés. Le signe − disparaît.'],
    ['<i>a</i><sub>1</sub>/<i>a</i><sub>0</sub> = e<sup>λ<i>t</i><sub>1</sub></sup>',false,'<i>a</i><sub>1</sub>/<i>a</i><sub>0</sub> est plus petit que 1, et e<sup>λ<i>t</i><sub>1</sub></sup> plus grand que 1. Il faut prendre l’inverse : <i>a</i><sub>0</sub>/<i>a</i><sub>1</sub> = e<sup>λ<i>t</i><sub>1</sub></sup>.','Le charbon est moins actif que le bois vivant. Ton rapport est-il plus petit ou plus grand que 1 ? Et l’exponentielle ?'],
    ['<i>a</i><sub>1</sub>/<i>a</i><sub>0</sub> = −λ<i>t</i><sub>1</sub>',false,'L’exponentielle ne s’efface pas toute seule : c’est ln qui l’enlève. D’abord, on l’isole : <i>a</i><sub>0</sub>/<i>a</i><sub>1</sub> = e<sup>λ<i>t</i><sub>1</sub></sup>.','Où est passée l’exponentielle ? Quelle fonction l’enlève ?']]),
    apres:{tex:[[tx`\lambda\,t_1=\ln\dfrac{a_0}{a_1}`,'λ t₁ = ln(a₀/a₁)'],[tx`t_1=\dfrac{t_{1/2}}{\ln 2}\,\ln\dfrac{a_0}{a_1}`,'t₁ = (t½ / ln 2) ln(a₀/a₁)']],
      html:`<p class="small">ln, puis λ remplacé par ln 2 / ${Th} : la forme des énoncés. « On donnera les expressions littérales avant de passer aux applications numériques » : c’est la consigne des sujets.</p>`}}},
{cle:'an',beat:6,scene:'horloge',set:{line:1,age:0,r:30},ctl:'calc',etats:[{p:{age:1}}],needLabel:'Calcule d’abord',sujet:'t₁ = (t½/ln 2) ln(a₀/a₁)',
  text:[`Puis l’application numérique. Le charbon a gardé 30 % : <i>a</i><sub>1</sub>/<i>a</i><sub>0</sub> = 0,30, et ${Th} = ${ent(T14)} ans.`,'Calcule <i>t</i><sub>1</sub>, en années.'],
  tex:[[tx`t_1=\dfrac{t_{1/2}}{\ln 2}\,\ln\dfrac{a_0}{a_1}`,'t₁ = (t½ / ln 2) ln(a₀/a₁)']]},
{cle:'irhoud',beat:6,scene:'foule',tag:'Retour à Jebel Irhoud',set:{t:0,choisi:-1},
  text:[`Reprends tes 400 atomes, et l’âge du crâne. La mesure dit ${ent(IRHOUD)} ans (300 000, c’était l’arrondi) : ${fr(IRH_DV,0)} demi-vies du carbone 14.`,'Combien d’atomes reste-t-il pour lire l’heure ?'],
  pari:{reveal:[{p:{t:IRHOUD},d:3200}],...BET([
    ['Une dizaine : c’est peu, mais mesurable',`Il n’en reste aucun, et bien avant cela. Même dans un gramme de carbone, qui en contient ${sciH(N_C14_1G)} au départ, il n’en resterait presque sûrement pas un seul.`],
    ['Aucun : tous sont partis depuis longtemps',`Oui. Même dans un gramme de carbone, qui en contient ${sciH(N_C14_1G)} au départ, il n’en resterait presque sûrement pas un seul.`,1],
    ['La moitié : cela dépend de la chance','Le hasard joue sur quelques atomes, pas sur la moitié d’une foule. Après tant de demi-vies, il n’en reste aucun.']]),
    apres:{tex:[[tx`\dfrac{N}{N_0}=\dfrac{1}{2^{${TN(IRH_DV)}}}\approx ${TS(IRH_FRAC)}`,`N/N₀ = 1/2^${fr(IRH_DV,0)} ≈ ${fr(IRH_FRAC*1e17,1)} × 10^−17`]],
      html:'<p class="small">Au-delà de 50 000 ans environ, cette horloge est arrêtée. Un os plus vieux paraît sans âge, ou bien trop jeune.</p>'}}},
{cle:'v-datation',beat:6,scene:'choix',set:{obj:0,vin:0},sujet:'choisir le radioélément',
  text:['Pour vérifier l’âge d’un vin d’une dizaine d’années, quel radioélément choisir ?'],
  verifie:{...VF([
    [`le tritium (${fr(T_TRITIUM,1)} ans)`,true,'Oui : sa demi-vie est à l’échelle de 10 ans. En 10 ans, il en disparaît près de la moitié : la différence se mesure bien.'],
    [`le carbone 14 (${ent(T14)} ans)`,false,`En 10 ans, le carbone 14 ne perd que ${fr(PERTE_C14_10,2)} % : la différence serait trop petite pour être mesurée.`,'En 10 ans, quelle part du carbone 14 a disparu ?'],
    [`le potassium 40 (${milliards(T_K40,2)})`,false,'En 10 ans, il ne perd que quelques milliardièmes : rien de mesurable.','Sa demi-vie est-elle à l’échelle de 10 ans ?']]),reveal:[{p:{vin:1},d:900},{p:{obj:1},d:1600}],
    apres:{html:'<p class="small">On choisit un [[radioelement|radioélément]] dont la demi-vie est du même ordre que l’âge à mesurer. Trop courte, il n’en reste rien ; trop longue, presque rien n’a changé.</p><p class="small">Pour le crâne de Jebel Irhoud, aucun des trois ne convient. Il a fallu une autre idée.</p>'}}},
{cle:'sol',beat:6,scene:'grotte',tag:'2017 · Jebel Irhoud',set:{q:0,a40:0,a300:0,silex:1,flam:0,ch:1,glow:0},seq:[{p:{flam:1},d:900,w:900},{p:{ch:0},d:1600},{p:{flam:0},d:800,w:300}],sujet:'une demi-vie très longue',
  text:['Alors, comment a-t-on su ? Près d’autres restes de ces humains, dans la même couche, il y avait des silex. Un feu les avait vidés de leur énergie.',
    'Depuis, la radioactivité du sol en remet un peu chaque année. Une partie vient du potassium 40 : demi-vie, 1,25 milliard d’années.','En 300 000 ans, ce potassium 40 a-t-il faibli ?'],
  pari:{...VF([
    ['Presque pas : il donne toujours autant',true,`Oui : 300 000 ans, c’est une part minuscule de sa demi-vie. Il a perdu environ ${fr(PERTE_SOL,2)} %.`],
    ['Beaucoup : il en reste à peine la moitié',false,`Il en resterait la moitié après 1,25 milliard d’années. En 300 000 ans, il a perdu environ ${fr(PERTE_SOL,2)} %.`,'Combien de temps faut-il pour qu’il en reste la moitié ?'],
    ['Complètement : il n’en reste plus rien',false,`C’est vrai du carbone 14, pas de lui. Sa demi-vie est de 1,25 milliard d’années : il a perdu environ ${fr(PERTE_SOL,2)} %.`,'Compare 300 000 ans à sa demi-vie : est-ce beaucoup de demi-vies, ou une toute petite part d’une seule ?']]),
    apres:{html:'<p class="small">Le même don d’énergie chaque année : voilà ce qu’il faut pour compter les années.</p>'}}},
{cle:'silex',beat:6,scene:'grotte',tag:'2017 · Jebel Irhoud',set:{q:0,a40:0,a300:0,silex:1,flam:0,ch:0,glow:0},ctl:'silex',etats:[{p:{flam:0,ch:1}},{p:{glow:1,a300:1}}],
  needLabel:()=>S.sil.ch>=1?'Chauffe le silex':'Tiens le bouton',
  text:['Le silex est vide, et on vient de l’enfouir. Fais passer le temps : chaque année, le sol lui donne la même petite dose d’énergie.']},

/* ===== 7. au bac ===== */
{cle:'bac-ecrire',beat:7,scene:'sujet',set:{n:1,ok:0,eq:0},
  text:[`Un vrai sujet, du début à la fin : bac 2022, l’iode 131, radioactif ${bm}. Question 1 : « Écrire l’équation de désintégration de l’iode131 en identifiant le noyau ${nuc('A','Z','X')} produit au cours de cette désintégration. »`],
  redige:{sur:0.5,p:{eq:1},consigne:'Prends une feuille. Écris l’équation complète et nomme le noyau produit. Ensuite, on compare.',
    indices:[`${bm} : quelle particule part ? Écris-la avec son <i>A</i> et son <i>Z</i>.`,'Le total du haut est le même des deux côtés de la flèche. Celui du bas aussi, en comptant −1 pour l’électron.'],
    lignes:[
      {t:`J’ai écrit la particule : ${nuc(0,-1,'e')}.`,p:0.125},
      {t:'Les nucléons se conservent : 131 = 131 + 0.',p:0.125},
      {t:'La charge se conserve : 53 = 54 + (−1), donc <i>Z</i> = 54.',p:0.125},
      {t:`J’ai l’équation complète : ${nuc(131,53,'I')} → ${nuc(131,54,'Xe')} + ${nuc(0,-1,'e')}, et j’ai nommé le xénon 131.`,p:0.125}],
    note:'Une équation juste vaut tout : coche aussi les lignes qu’elle contient sans que tu les aies écrites. Le sujet compte 0,5 point ; le partage ligne par ligne est le nôtre.'}},
{cle:'bac-lire',beat:7,scene:'bac',set:{curve:1,th:0,r5:0,t95:0},sujet:'lire t½ sur une courbe a(t)',
  text:[`Question 3.1 : « Déterminer graphiquement la demi-vie ${Th} de l’iode 131. »`,'À quelle hauteur traces-tu ta ligne horizontale ?'],
  verifie:{reveal:[{p:{th:1},d:1000}],...VF([
    ['à 2,0 × 10<sup>6</sup> Bq',true,`Oui : la moitié de ${a0} = 4,0 × 10<sup>6</sup> Bq. La courbe y passe à <i>t</i> = 8 jours : c’est ${Th}.`],
    ['à 2,5 × 10<sup>6</sup> Bq',false,`C’est la moitié de l’axe, pas la moitié de ${a0}. La courbe part de 4,0 × 10<sup>6</sup> Bq : on lit à 2,0 × 10<sup>6</sup> Bq.`,'D’où part la courbe, à <i>t</i> = 0 ?'],
    ['à 1,5 × 10<sup>6</sup> Bq',false,`C’est environ 37 % de ${a0} : à cette hauteur, on lit τ, pas ${Th}. La moitié de ${a0}, c’est 2,0 × 10<sup>6</sup> Bq.`,`Quelle part de ${a0} reste-t-il après une demi-vie ? La moitié, ou 37 % ?`]])}},
{cle:'bac-n0',beat:7,scene:'bac',set:{th:1},ctl:'calc',etats:[{p:{th:1}}],needLabel:'Calcule d’abord',sujet:'N₀ = a₀/λ, avec λ en s⁻¹',
  text:[`Question 3.2 : « Calculer le nombre ${N0} de noyaux d’iode présents dans la dose à <i>t</i> = 0. »`,`Lis ${a0} sur la figure ; tu connais ${Th}. Cette fois, personne ne te rappelle les unités.`]},
{cle:'bac-geste',beat:7,scene:'bac',set:{th:0},
  text:['Question 3.3 : « En utilisant la loi de décroissance radioactive, déterminer, en jours, l’instant <i>t</i><sub>1</sub> où 95% des noyaux d’iode 131 se sont désintégrés. »','Par quoi commences-tu ?'],
  pari:{reveal:[{p:{r5:1},d:1000}],...BET([
    [`J’écris <i>N</i>(<i>t</i><sub>1</sub>) = 0,05 ${N0}`,'Le bon réflexe : 95 % désintégrés, donc 5 % restent. La loi de décroissance parle de ce qui reste.',1],
    [`J’écris <i>N</i>(<i>t</i><sub>1</sub>) = 0,95 ${N0}`,`Le piège du sujet : 0,95 ${N0}, ce sont les noyaux désintégrés. La loi ${N0}e<sup>−λ<i>t</i></sup> donne ceux qui restent : 5 %, soit 0,05 ${N0}.`],
    ['Je lis <i>t</i><sub>1</sub> sur la courbe','À 5 %, la courbe est presque à plat : la lecture serait imprécise. Et le sujet dit « en utilisant la loi » : on calcule. La courbe sert à lire la demi-vie (question 3.1).']])}},
{cle:'bac-copie',beat:7,scene:'bac',set:{th:1,r5:0,t95:1},
  text:['Voici une rédaction complète : la loi écrite pour ce qui reste, l’expression littérale de <i>t</i><sub>1</sub>, puis la valeur avec son unité.','Tu préfères −λ<i>t</i><sub>1</sub> = ln 0,05 ? C’est la même ligne : ln 0,05 = −ln 20. La question suivante est pour toi.'],
  tex:[[tx`N(t_1)=0{,}05\,N_0`,'N(t₁) = 0,05 N₀'],[tx`N_0\,e^{-\lambda t_1}=0{,}05\,N_0\iff e^{-\lambda t_1}=0{,}05`,'N₀ e^(−λ t₁) = 0,05 N₀ équivaut à e^(−λ t₁) = 0,05'],[tx`\lambda\,t_1=\ln\dfrac{1}{0{,}05}=\ln 20`,'λ t₁ = ln(1/0,05) = ln 20'],[tx`t_1=\dfrac{t_{1/2}}{\ln 2}\,\ln 20`,'t₁ = (t½ / ln 2) ln 20'],[tx`t_1=\dfrac{8}{\ln 2}\times\ln 20\approx ${TN(T95,1)}\ \text{jours}`,`t₁ ≈ ${fr(T95,1)} jours`]]},
{cle:'bac-redige',beat:7,scene:'sujet',set:{n:2,ok:0,eq:0},
  text:['Sujet 2021, une question neuve. Un stimulateur cardiaque marche au plutonium 238.',
    '« On considère que ce stimulateur fonctionne de façon efficace lorsque le nombre de noyaux de plutonium 238 qui se désintègrent ne dépasse pas 30 % du nombre de noyaux présents dans l’échantillon à <i>t</i> = 0. Déterminer, en ans, la durée maximale <i>t</i><sub>max</sub> du fonctionnement efficace du stimulateur cardiaque. »'],
  redige:{sur:0.5,consigne:'Prends une feuille. Écris ta réponse comme au bac : l’expression littérale d’abord, puis la valeur. Ensuite, on compare.',
    indices:[`Au maximum, 30 % sont partis. Écris d’abord ce qui reste, en fonction de ${N0}.`,`Remplace <i>N</i>(<i>t</i><sub>max</sub>) dans ${Nt} = ${N0}e<sup>−λ<i>t</i></sup>, simplifie par ${N0}, puis prends le logarithme.`],
    lignes:[
      {t:`J’ai écrit ce qui reste : <i>N</i>(<i>t</i><sub>max</sub>) = 0,70 ${N0}.`,p:0.125},
      {t:'J’ai utilisé la loi, puis ln : −λ<i>t</i><sub>max</sub> = ln 0,70, ou λ<i>t</i><sub>max</sub> = ln(1/0,70).',p:0.125},
      {t:'J’ai l’expression littérale : <i>t</i><sub>max</sub> = −ln(0,70)/λ, ou ln(1/0,70)/λ.',p:0.125},
      {t:`J’ai la valeur avec son unité : <i>t</i><sub>max</sub> ≈ ${fr(T70,0)} ans.`,p:0.125}],
    note:'Le sujet compte 0,5 point pour cette question. Le partage ligne par ligne est le nôtre.'}},

/* ===== 8. bilan ===== */
{cle:'metier',beat:8,scene:'metiers',set:{n:0},seq:[{p:{n:3},d:2200,w:200}],
  text:['Et après le bac ?','Des gens vivent de cette courbe. Le physicien médical règle la dose d’iode 131 d’un patient : assez pour soigner, pas plus. L’archéologue et le géologue choisissent l’horloge qui convient à leur os ou à leur roche.',{t:'Au Maroc, le CNESTEN, un centre public de recherche nucléaire, a un réacteur de recherche. Ses équipes y ont mis au point de l’iode 131 pour les hôpitaux.',fort:true}],
  html:()=>'<p class="small">Pour le physicien médical, le chemin commence par des études de physique ; pour le géologue, par la géologie : à la faculté des sciences, par exemple. Sur le CNESTEN : Hespress, 15 novembre 2018 ; EcoActu, 9 mai 2019.</p>'},
{cle:'fin',beat:8,scene:'trace',set:{t:0,main:1,mini:0,autres:0,loi:0,guide:0,formule:0},seq:[{p:{loi:1},d:2000,w:700},{p:{formule:1},d:800}],
  text:()=>[(S.first.crane!=null?`Au début, tu donnais au crâne « ${['quelques milliers d’années','quelques dizaines de milliers d’années','quelques centaines de milliers d’années'][S.first.crane]} ». Il`:'Le crâne')+` a environ ${ent(IRHOUD)} ans, et tu as vu quelle horloge l’a dit.`,S.trace?'En pointillé, la courbe que tu as dessinée au début. En trait plein, la loi.':'La courbe du début, et sa loi.'],html:()=>profileHTML()}
];
// les étapes à geste : « Suivant » attend que l'élève l'ait fait. S.t[clé] : la date atteinte
S.t={};S.sil={ch:0,lu:false};
const cible=st=>st.ctl==='mon'?(S.mon==null?Infinity:Math.min(D.vie[S.mon],st.vers)):typeof st.vers==='function'?st.vers():st.vers;
STEPS.forEach(st=>{
  if(st.vers)st.need=()=>(S.t[st.cle]||0)>=cible(st);
  if(st.ctl==='trace')st.need=()=>!!S.trace;
  if(st.ctl==='silex')st.need=()=>S.sil.lu;
  if(st.ctl==='calc')st.need=()=>!!(S.calc[st.cle]&&S.calc[st.cle].ok);});

// « 30 % » : une espace fine insécable avant le signe, partout dans le panneau
// et un nombre ne se sépare pas de son unité en fin de ligne
const pct=s=>typeof s==='string'?s.replace(/(\d) %/g,'$1\u202F%').replace(/(0,\d+) (?=<i>N<\/i>)/g,'$1\u00A0').replace(/(\d) (s|ans|jours|g|µg|Bq|min|noyaux|atomes)(?=[\s.,;:)<]|$)/g,'$1\u00A0$2'):s;
const pctP=p=>typeof p==='string'?pct(p):p&&typeof p==='object'?{...p,t:pct(p.t)}:p;
const pctOpts=P=>{if(!P)return;if(P.opts)P.opts.forEach(o=>{o.t=pct(o.t);o.fb=pct(o.fb);o.indice=pct(o.indice);});if(P.jumelle){P.jumelle.text=pct(P.jumelle.text);pctOpts(P.jumelle);}
  if(P.apres){const d=Object.getOwnPropertyDescriptor(P.apres,'html');if(d&&!d.get&&typeof P.apres.html==='string')P.apres.html=pct(P.apres.html);}};
STEPS.forEach(st=>{
  if(typeof st.text==='function'){const f=st.text;st.text=()=>{const v=f();return (Array.isArray(v)?v:[v]).map(pctP);};}
  else st.text=(Array.isArray(st.text)?st.text:[st.text]).map(pctP);
  if(st.deriv)st.deriv.forEach(x=>{if(typeof x.r==='function'){const f=x.r;Object.defineProperty(x,'r',{get:()=>pct(f()),enumerable:true});}else x.r=pct(x.r);});
  pctOpts(st.pari);pctOpts(st.verifie);
  if(st.redige){st.redige.lignes.forEach(l=>{l.t=pct(l.t);});st.redige.indices=(st.redige.indices||[]).map(pct);}
});

/* ---------- les mots ---------- */
const fig=(h,aria)=>`<svg viewBox="0 0 300 130" role="img" aria-label="${aria}">${h}</svg>`;
const mots={
  noyau:{t:'noyau',d:'Le centre de l’atome. Minuscule, il porte presque toute la masse de l’atome. Il est fait de protons et de neutrons.',
    fig:fig(`${O.noyauHTML(70,62,46,6,8,10.5)}<circle cx="168" cy="42" r="9" class="prot" stroke-width="1.4"/><text x="186" y="48" class="t-lab s-ink">proton</text><circle cx="168" cy="84" r="9" class="neut" stroke-width="1.4"/><text x="186" y="90" class="t-lab s-ink">neutron</text>`,'Un noyau : des protons pleins et des neutrons creux')},
  atome:{t:'atome',d:'La plus petite partie d’un élément chimique : un noyau, et des électrons autour. Un atome est électriquement neutre : autant d’électrons que de protons.'},
  proton:{t:'proton',d:'Une particule du noyau, de charge électrique +<i>e</i>. Leur nombre <i>Z</i> fixe l’élément : 6 protons, c’est du carbone ; 7, de l’azote.'},
  neutron:{t:'neutron',d:'Une particule du noyau, sans charge électrique, de masse presque égale à celle du proton.'},
  nucleon:{t:'nucléon',d:'Une particule du noyau : un proton ou un neutron. Le nombre de nucléons est le nombre de masse <i>A</i>.'},
  symbole:{t:'symbole',d:'Une ou deux lettres qui désignent un élément chimique : C pour le carbone, N pour l’azote, U pour l’uranium, He pour l’hélium.'},
  nombremasse:{t:'nombre de masse',d:'<i>A</i> : le nombre de nucléons du noyau (protons + neutrons). Il est écrit en haut, à gauche du symbole.'},
  nombrecharge:{t:'nombre de charge',d:'<i>Z</i> : le nombre de protons du noyau, aussi appelé numéro atomique. Il est écrit en bas, à gauche du symbole. Le nombre de neutrons est <i>N</i> = <i>A</i> − <i>Z</i>.'},
  isotope:{t:'isotope',d:'Des noyaux qui ont le même nombre de protons <i>Z</i> (le même élément) mais pas le même nombre de neutrons, donc pas le même <i>A</i>. Le carbone 12 et le carbone 14 sont deux isotopes du carbone.',
    fig:fig(`${O.noyauHTML(70,56,40,6,6,9)}${O.noyauHTML(220,56,40,6,8,9)}<text x="70" y="120" text-anchor="middle" class="t-lab s-ink">carbone 12</text><text x="220" y="120" text-anchor="middle" class="t-lab s-ink">carbone 14</text>`,'Carbone 12 : 6 protons et 6 neutrons ; carbone 14 : 6 protons et 8 neutrons')},
  betamoins:{t:'particule β<sup>−</sup>',d:`Un électron émis par un noyau quand un de ses neutrons se change en proton. Il s’écrit ${nuc(0,-1,'e')} : aucun nucléon, une charge −<i>e</i> (nombre de charge −1). C’est une particule, à ne pas confondre avec le rayonnement γ.`},
  desintegration:{t:'désintégration',d:'Un noyau instable, le noyau père, se transforme en un autre noyau, le noyau fils, en émettant une particule : noyau père → noyau fils + particule. On ne peut ni la prévoir ni la provoquer.'},
  radioactivite:{t:'radioactivité',d:'La désintégration spontanée (sans cause extérieure) et aléatoire (imprévisible) d’un noyau instable : noyau père → noyau fils + particule. Le mot est dû à Marie et Pierre Curie.'},
  alpha:{t:'particule α',d:`Un noyau d’hélium ${nuc(4,2,'He')} : 2 protons et 2 neutrons. La radioactivité α concerne surtout les noyaux lourds.`},
  positon:{t:'positon',d:`Une particule de même masse que l’électron, mais de charge +<i>e</i> (nombre de charge +1) : ${nuc(0,'+1','e')}. C’est la particule de la radioactivité β<sup>+</sup>.`},
  gamma:{t:'rayonnement γ',d:'Une onde électromagnétique, comme la lumière, mais bien plus énergétique. Émis par un noyau fils formé avec trop d’énergie.'},
  soddy:{t:'lois de conservation',d:'Dans toute réaction nucléaire, le nombre total de nucléons (<i>A</i>) et la charge totale (<i>Z</i>) sont les mêmes avant et après. On les appelle aussi lois de Soddy.'},
  aleatoire:{t:'aléatoire',d:'Qui dépend du hasard : on ne peut pas savoir à l’avance quand un noyau donné va se désintégrer. On connaît seulement sa chance de le faire.'},
  population:{t:'population',d:'Un grand nombre de noyaux pris ensemble. Chaque noyau est imprévisible ; la population, elle, suit une loi.'},
  demivie:{t:'demi-vie',d:'<i>t</i><sub>1/2</sub> : la durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés. Elle ne dépend que de la sorte de noyau.'},
  variation:{t:'variation',d:'Δ<i>N</i> (« delta <i>N</i> ») : la différence entre la valeur d’après et celle d’avant, <i>N</i><sub>après</sub> − <i>N</i><sub>avant</sub>. Elle est négative quand <i>N</i> diminue.'},
  constanteradio:{t:'constante radioactive',d:'λ (« lambda ») : pendant une très courte durée Δ<i>t</i>, un noyau a la chance λΔ<i>t</i> de se désintégrer. Elle ne dépend que de la sorte de noyau. Plus λ est grande, plus la décroissance est rapide. Unité : s<sup>−1</sup> (ou an<sup>−1</sup>).'},
  derivee:{t:'dérivée',d:'d<i>N</i>/d<i>t</i> : la vitesse à laquelle <i>N</i> change, c’est-à-dire la pente de la courbe de <i>N</i> en fonction du temps. On l’écrit aussi <i>N</i>′(<i>t</i>).'},
  exponentielle:{t:'fonction exponentielle',d:'La fonction <i>x</i> ↦ e<sup><i>x</i></sup> (e ≈ 2,718), égale à sa propre dérivée, qui vaut 1 en 0. Elle change les sommes en produits : e<sup><i>a</i>+<i>b</i></sup> = e<sup><i>a</i></sup> × e<sup><i>b</i></sup>.'},
  ln:{t:'logarithme népérien',d:'La fonction ln, qui défait l’exponentielle : pour <i>a</i> &gt; 0, e<sup><i>x</i></sup> = <i>a</i> ⇔ <i>x</i> = ln <i>a</i>. Elle a sa propre leçon de maths.'},
  tau:{t:'constante de temps',d:'τ = 1/λ (« tau »), une durée. À <i>t</i> = τ, il reste environ 37 % des noyaux : 63 % se sont désintégrés. On la lit avec la tangente à l’origine.'},
  tangente:{t:'tangente',d:'La droite qui touche une courbe en un point en suivant sa direction : sa pente est la dérivée en ce point.'},
  dimensions:{t:'équation aux dimensions',d:'On vérifie les unités d’une formule : un exposant comme λ<i>t</i> n’a pas d’unité, donc [λ] × [<i>t</i>] = 1, et λ a l’unité inverse d’un temps (s<sup>−1</sup>).'},
  activite:{t:'activité',d:'<i>a</i>(<i>t</i>) : le nombre de désintégrations par seconde dans un échantillon, mesuré par un détecteur. <i>a</i> = λ<i>N</i>. Les sujets l’écrivent <i>a</i>, car <i>A</i> est le nombre de masse.'},
  becquerel:{t:'becquerel',d:'L’unité d’activité, notée Bq, nommée d’après Henri Becquerel : 1 Bq = 1 désintégration par seconde.'},
  massemolaire:{t:'masse molaire',d:'<i>M</i> : la masse d’une mole (6,02 × 10<sup>23</sup> entités), en g·mol<sup>−1</sup>. Pour l’iode 131, environ 131 g·mol<sup>−1</sup>.'},
  avogadro:{t:'nombre d’Avogadro',d:'<i>N</i><sub>A</sub> = 6,02 × 10<sup>23</sup> mol<sup>−1</sup> : le nombre d’entités dans une mole. La valeur est donnée dans l’énoncé.'},
  thermoluminescence:{t:'thermoluminescence',d:'Une méthode de datation hors programme : un silex chauffé rend en lumière l’énergie accumulée depuis sa dernière chauffe sous la radioactivité naturelle. On divise cette énergie par celle qu’il reçoit en un an : on obtient l’âge.'},
  radioelement:{t:'radioélément',d:'Un noyau radioactif, ici choisi pour dater : le carbone 14, le potassium 40, le tritium (l’hydrogène 3)…'},
};
Object.values(mots).forEach(m=>{m.d=pct(m.d);});

/* ---------- la fin : une ligne de résultat, les exercices, le détail ---------- */
const bet=k=>{const st=STEPS.find(s=>s.cle===k),j=S.first[k];return (!st||j==null)?null:!!st.pari.opts[j].juste;};
function profileHTML(){
  const {phrase}=ctx.bilan();
  const seul=k=>{const c=S.calc[k];return c&&c.ok?!c.vu&&!c.essais:null;};
  // les trois pièges des copies : réussi du premier coup, manqué, ou pas encore vu ; un piège manqué renvoie à son exercice
  const Q=[[ctx.juste('rappel'),'ce qui reste, ou ce qui est parti','l’exercice 3'],[seul('bac-n0'),'λ en s⁻¹ avant <i>N</i><sub>0</sub> = <i>a</i><sub>0</sub>/λ','les exercices 5 et 6'],[bet('bac-geste'),'« 95 % désintégrés » : écrire 0,05 <i>N</i><sub>0</sub>','l’exercice 7']];
  const ligne=phrase;
  const rows=Q.map(([ok,t,exo])=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${t}${ok===false?` : refais ${exo}`:''}</li>`).join('');
  const bets=[];
  const m=bet('marche2');if(m!=null)bets.push(m?'la marche de même largeur t’a paru évidente':'la marche de même largeur t’a surpris');
  const a=bet('alpha');if(a!=null)bets.push(a?'tu savais que α emporte 2 protons':'« α ne change que A » t’a tenté');
  const b=bet('chauffe');if(b!=null)bets.push(b?'tu savais que chauffer ne change rien':'l’idée que chauffer change le rythme t’a tenté');
  return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/radioactivite/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><div class="pari-k">À retenir</div><ul class="retenir"><li>Un noyau se désintègre au hasard, sans mémoire : il ne vieillit pas.</li><li>Beaucoup de noyaux suivent une loi exacte : la moitié de ce qui reste part à chaque demi-vie.</li><li>Chaque sorte de noyau a sa demi-vie.</li><li>L’activité restante donne un âge, avec la bonne horloge.</li><li>${Nt} = ${N0}e<sup>−λ<i>t</i></sup> et ${Th} = ln 2 / λ.</li><li><i>a</i> = λ${NI}, avec λ en s<sup>−1</sup> ; ${N0} = <i>a</i><sub>0</sub>/λ, ou (<i>m</i>/<i>M</i>)<i>N</i><sub>A</sub>.</li></ul><div class="pari-k">Les trois pièges</div><ul class="prof">${rows}</ul>${bets.length?`<p class="small">Tes paris : ${bets.join(' ; ')}.</p>`:''}${S.calc.masse&&S.calc.masse.vu?'<p class="small">Le calcul de <i>N</i><sub>0</sub> depuis une masse : refais-le dans l’exercice 6.</p>':''}<div class="next"><div class="pari-k">Dans les exercices</div><ol><li>Écrire une désintégration et nommer son type.</li><li>Demi-vie, λ, τ et leurs unités ; ${N0} depuis une masse, puis l’activité.</li><li>Un instant, un âge, le choix du radioélément ; un exercice complet au format du bac.</li></ol></div></details>`;
}

/* ---------- contrôles par étape ---------- */
S.calc={};S.neuve=false;S.mon=null;S.trace=null;
// Les calculs à faire soi-même : la valeur, ce qui s'affiche une fois trouvée, et les erreurs qu'on reconnaît à leur résultat.
const LJ=Math.LN2/T_I;
const CALC={
  'a-n0':{nom:N0,ex:'3,2 × 10^12',val:IRID.a0/IRID.lam,p:{ok:1},
    bon:`λ = ln 2 / ${Th} ≈ ${sciH(IRID.lam,2)} s<sup>−1</sup>, donc ${N0} = <i>a</i><sub>0</sub>/λ ≈ <b>${sciH(IRID.a0/IRID.lam)}</b> noyaux. Si peu actif, et pourtant cent mille noyaux : à chaque seconde, presque aucun ne part.`,
    pieges:[[IRID.a0*IRID.t,`Tu as pris λ = 1/${Th}. Or λ = ln 2 / ${Th} : il manque ln 2.`],[IRID.a0*IRID.lam,`Tu as multiplié par λ. Or <i>a</i><sub>0</sub> = λ${N0}, donc ${N0} = <i>a</i><sub>0</sub>/λ.`],
      [IRID.a0*74/Math.LN2,`Tu as gardé la demi-vie en jours. Un becquerel compte par seconde : prends ${Th} en secondes.`],[IRID.a0/(Math.LN2*IRID.t),`λ = ln 2 / ${Th}, pas ln 2 × ${Th}.`]],
    sinon:`Ce n’est pas la bonne valeur. Calcule d’abord λ = ln 2 / ${Th}, avec ${Th} en secondes ; puis ${N0} = <i>a</i><sub>0</sub>/λ.`},
  masse:{nom:N0,ex:'3,2 × 10^12',val:N0_I,p:{ok:1},
    bon:`${N0} = (<i>m</i>/<i>M</i>) × <i>N</i><sub>A</sub> = (1,0 × 10<sup>−6</sup> / ${M_I}) × 6,02 × 10<sup>23</sup> ≈ <b>${sciH(N0_I)}</b> noyaux. Leur activité : λ${N0} ≈ ${sciH(A0_SAISIE)} Bq.`,
    pieges:[[N0_I*1e6,'Tu as pris <i>m</i> = 1,0 g. Un microgramme, c’est 10<sup>−6</sup> g.'],[N0_I*1e3,'1 µg = 10<sup>−6</sup> g, pas 10<sup>−3</sup> g (ça, c’est le milligramme).'],[N0_I*1e-3,'Tu as converti en kilogrammes ; <i>M</i> est en g·mol<sup>−1</sup>, donc <i>m</i> doit être en grammes.'],
      [1e-6/M_I,'Ça, c’est la part de mole, <i>m</i>/<i>M</i>. Il reste à multiplier par <i>N</i><sub>A</sub>.'],[1e-6*NA,`Une mole pèse ${M_I} g, pas 1 g : divise encore par ${M_I}.`],[1e-6*M_I*NA,'On divise par <i>M</i>, on ne multiplie pas.'],[(M_I/1e-6)*NA,'<i>M</i>/<i>m</i> est l’inverse de ce qu’il faut : c’est <i>m</i>/<i>M</i>.']],
    sinon:`Ce n’est pas la bonne valeur. Quelle part de ${M_I} g représente un millionième de gramme ? Prends la même part de 6,02 × 10<sup>23</sup>.`},
  an:{nom:'<i>t</i><sub>1</sub>',unite:'ans',ex:'3 200',val:AGE30,rel:.015,p:{age:1},
    bon:()=>`<i>t</i><sub>1</sub> = (${ent(T14)} / ln 2) × ln(1/0,30) ≈ <b>${ent(sig3(AGE30))} ans</b>. Entre une et deux demi-vies, comme la courbe le montrait.${S.t.lecture?` Tes 400 atomes disaient ${quand(S.t.lecture)} ans.`:''}`,
    pieges:[[-AGE30,'Un âge négatif : tu as pris ln 0,30. C’est ln(<i>a</i><sub>0</sub>/<i>a</i><sub>1</sub>) = ln(1/0,30).'],[ageC14(70),'Tu as pris 0,70, la part qui est partie. Le charbon a <b>gardé</b> 30 %.'],[T14*Math.log(1/.3),'Il manque la division par ln 2.'],
      [T14*Math.log10(1/.3)/Math.LN2,'Tu as pris la touche log. Il faut la touche ln.'],[T14*Math.log(1/.3)*Math.LN2,'On divise par ln 2, on ne multiplie pas.'],[T14*1.4,'Tu as compté 50 % à chaque demi-vie, toujours la même quantité. Utilise la formule.']],
    sinon:`Ce n’est pas la bonne valeur. Sur ta calculatrice : ${ent(T14)} ÷ ln(2) × ln(1 ÷ 0,30).`},
  'bac-n0':{nom:N0,ex:'3,2 × 10^15',val:A0_I/LAM_I,p:{th:1},
    bon:`${Th} = 8 × 86 400 = ${ent(T_I*86400)} s, λ = ln 2 / ${Th} ≈ ${sciH(LAM_I,2)} s<sup>−1</sup>, donc ${N0} = <i>a</i><sub>0</sub>/λ ≈ <b>${sciH(A0_I/LAM_I)}</b> noyaux. Le sujet compte 0,5 point.`,
    pieges:[[A0_I/LJ,'Tu as gardé λ en jour<sup>−1</sup>. Un becquerel compte par <b>seconde</b> : convertis 8 jours en secondes.'],[A0_I/LJ*24,'Tu as converti en heures. Un becquerel compte par <b>seconde</b> : 1 jour = 86 400 s.'],[A0_I*T_I*86400,`Tu as pris λ = 1/${Th}. Or λ = ln 2 / ${Th} : il manque ln 2.`],[A0_I*LAM_I,`Tu as multiplié par λ. Or <i>a</i><sub>0</sub> = λ${N0}, donc ${N0} = <i>a</i><sub>0</sub>/λ.`],[A0_I,`${a0} compte des désintégrations par seconde, pas des noyaux. ${N0} = <i>a</i><sub>0</sub>/λ.`]],
    sinon:`Ce n’est pas la bonne valeur. Trois pas : ${a0} lu à <i>t</i> = 0, λ = ln 2 / ${Th}, puis ${N0} = <i>a</i><sub>0</sub>/λ.`}};
const FORMES=[['Une droite qui descend',u=>1-.96*u],['Rien, puis une chute',u=>1/(1+Math.exp((u-.6)*16))],['Vite, puis lentement',u=>Math.exp(-3*u)]];
const TIENS='Tiens : le temps passe';
const CTL={
  // le temps passe tant que le bouton est tenu ; un son par départ, si l'élève le veut
  // le bouton tenu ne change jamais de place, et rien ne paraît sous le doigt : au relâchement, il ne clique rien d'autre
  temps:{html:st=>`<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>${TIENS}</span></button><button type="button" class="ctl-btn alt son" id="son" aria-pressed="${geiger.actif}">Son</button><button type="button" class="ctl-btn alt" id="refais" hidden disabled>Recommencer</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st){const sc=scenes[st.scene],b=$('#tenir'),rf=$('#refais'),so=$('#son'),fb=$('#tfb');let der='';
      if((S.t[st.cle]||0)>0){sc.p.t=st.base.t=st.pre.t=S.t[st.cle];sc.render();}else st.base.t=st.pre.t=0;
      const sync=(tout,tenu)=>{const t=S.t[st.cle]||0,att=cible(st)===Infinity,fini=t>=cible(st);
        b.hidden=att;b.disabled=att||(fini&&!tenu);b.firstElementChild.textContent=fini?(tenu?'Relâche':'C’est fait'):TIENS;rf.hidden=rf.disabled=!fini||!!tenu;
        const h=ctx.ty(pct(st.note(t)));if(h!==der&&(tout||fini||!(geste&&geste.actif))){fb.innerHTML=h;der=h;}
        ctx.majNav();};
      geste=tenir(b,{RM,bref:1600,
        debut(){prendre(sc,['t','choisi']);},
        image(dt){const a=sc.p.t,c=cible(st);sc.p.t=Math.min(c,a+st.vit*dt/1000);
          if(geiger.actif&&compte(D.vie,a)>compte(D.vie,sc.p.t))geiger.tic();
          S.t[st.cle]=sc.p.t;sc.render();return sc.p.t<c;},
        fin(){sync(true,true);ctx.memoriser();},
        lache(){sync(true);const n=$('#next');if(b.disabled&&n&&!n.disabled){n.focus({preventScroll:true});ctx.voir(b,fb);}}});
      rf.addEventListener('click',()=>{prendre(sc,['choisi']);
        // une nouvelle foule : d'autres atomes, la même loi
        auHasard();
        S.t={[st.cle]:0};S.mon=null;if(st.ctl==='mon')sc.p.choisi=-1;sc.p.t=0;sc.render();sync(true);if(st.ctl==='mon')$('#hasard').hidden=$('#hasard').disabled=false;else b.focus();ctx.memoriser();});
      so.addEventListener('click',()=>{so.setAttribute('aria-pressed',String(geiger.basculer()));});
      sync(true);return sync;}},
  // choisir un atome, puis faire passer le temps
  mon:{html:st=>CTL.temps.html(st).replace('<div class="ctl-btns tenir">','<div class="ctl-btns tenir"><button type="button" class="ctl-btn alt" id="hasard">Choisis pour moi</button>'),
    init(st){const sc=scenes.foule,h=$('#hasard');
      // une autre foule que celle qu'on vient de regarder : sinon on saurait déjà lesquels partent tôt
      if(!S.neuve){S.neuve=true;nouvelleFoule(qg==null?Math.random()*2147483647:GRAINE+1);}st.base.choisi=st.pre.choisi=sc.p.choisi=S.mon==null?-1:S.mon;sc.render();
      const sync=CTL.temps.init(st);h.hidden=h.disabled=S.mon!=null;
      const pose=i=>{if(i<0||(S.t[st.cle]||0)>0)return;S.mon=i;prendre(sc,['t']);st.base.choisi=st.pre.choisi=sc.p.choisi=i;sc.render();h.hidden=h.disabled=true;sync(true);ctx.memoriser();};
      h.addEventListener('click',()=>{pose(Math.floor(Math.random()*NF));$('#tenir').focus();});
      sc.zone.style.pointerEvents='all';sc.zone.onpointerdown=e=>{const q=ctx.svgPt(e);pose(atomeEn(q.x,q.y));};}},
  course:{html:st=>CTL.temps.html(st),init(st){scenes.trace.vals=S.trace;CTL.temps.init(st);}},
  // le silex : le charger en laissant passer le temps, puis le chauffer pour lire l'heure
  silex:{html:()=>`<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>${TIENS}</span></button><button type="button" class="ctl-btn" id="chauffe" hidden disabled>Chauffe-le au laboratoire</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st){const sc=scenes.grotte,b=$('#tenir'),c=$('#chauffe'),fb=$('#tfb'),L=S.sil;
      const poser=()=>{const e={ch:L.ch,glow:L.lu?1:0,a300:L.lu?1:0};Object.assign(st.pre,e);Object.assign(st.base,e);if(L.ch>0){Object.assign(sc.p,e);sc.render();}};
      const sync=tenu=>{const plein=L.ch>=1;b.disabled=plein&&!tenu;b.firstElementChild.textContent=plein?(tenu?'Relâche':'Il est chargé'):TIENS;
        c.hidden=c.disabled=!plein||!!tenu||L.lu;
        fb.innerHTML=L.lu?ctx.html(pct(`En chauffant, il rend son énergie en lumière : c’est la [[thermoluminescence]]. On mesure aussi l’énergie que le sol lui donne en un an. Une division, et voilà l’âge : <b>${ent(IRHOUD)} ans</b>, à 34 000 ans près. L’horloge de Jebel Irhoud, c’était la radioactivité.`))
          :plein?ctx.html('Le voilà chargé. Combien de temps a-t-il attendu ? Son énergie le dit : il faut la faire sortir.'):'';
        ctx.majNav();};
      poser();sync();
      geste=tenir(b,{RM,bref:1600,debut(){prendre(sc,['ch']);sc.p.flam=0;},
        image(dt){L.ch=Math.min(1,L.ch+dt/4200);sc.p.ch=st.base.ch=st.pre.ch=L.ch;sc.render();return L.ch<1;},
        fin(){sync(true);ctx.memoriser();},lache(){sync();if(!c.disabled){ctx.voir(c,fb);c.focus({preventScroll:true});}}});
      c.addEventListener('click',()=>{if(L.lu)return;L.lu=true;c.disabled=true;prendre(sc,['ch']);sc.p.flam=0;
        Object.assign(st.base,{glow:1,a300:1});Object.assign(st.pre,{glow:1,a300:1});
        ctx.tween(sc,{glow:1},1500).then(()=>{if(ctx.etape()!==st)return;return ctx.tween(sc,{a300:1},800);});
        ctx.memoriser();sync();ctx.voir(fb);const n=$('#next');if(n&&!n.disabled)n.focus({preventScroll:true});});}},
  // tracer sa courbe au doigt ; des formes toutes prêtes pour qui ne trace pas
  trace:{html:()=>`<p class="ctl-note" id="trfb" aria-live="polite">${S.trace?'C’est ta courbe. Tu peux la retracer, ou passer à la suite.':'Ou choisis une forme\u00a0:'}</p><div class="ctl-btns formes">${FORMES.map(([n],i)=>`<button type="button" class="ctl-btn alt" data-f="${i}">${n}</button>`).join('')}<button type="button" class="ctl-btn alt efface" id="efface" hidden disabled>Effacer</button></div>`,
    init(st){const sc=scenes.trace,z=sc.zone,fb=$('#trfb'),ef=$('#efface');
      z.style.pointerEvents='all';
      const T=traceur({zone:z,depart:1,vers:e=>{const q=ctx.svgPt(e);return {u:(q.x-TR.X(0))/(TR.X(TMAX)-TR.X(0)),v:(TR.Y(0)-q.y)/(TR.Y(0)-TR.Y(NF))};},
        surTrace(v,c){ctx.stop();Object.assign(sc.p,st.pre);sc.vals=v;ef.hidden=ef.disabled=c<.05;if(c<.97)S.trace=null;sc.render();},
        surFin(v,c){const der=v.reduce((a,x,i)=>x!=null?i:a,0);
          const deb=v.findIndex((x,i)=>i>0&&x!=null);
          if(deb>v.length*.12){fb.textContent='Pars du point de départ, en haut à gauche. Ou choisis une forme\u00a0:';ctx.majNav();return;}
          if(c>.55&&der>=v.length*.8){for(let i=1;i<deb;i++)v[i]=1+(v[deb]-1)*i/deb;for(let i=0,d=1;i<v.length;i++){if(v[i]==null)v[i]=d;d=v[i];}S.trace=[...v];sc.render();fb.textContent='C’est ta courbe. Tu peux la retracer, ou passer à la suite.';ctx.memoriser();}
          else fb.textContent='Va jusqu’au bout, à droite. Ou choisis une forme\u00a0:';
          ctx.majNav();}});
      if(S.trace){S.trace.forEach((x,i)=>{T.vals[i]=x;});ef.hidden=ef.disabled=false;}sc.vals=T.vals;sc.render();
      ef.addEventListener('click',()=>{T.effacer();S.trace=null;fb.textContent='Ou choisis une forme\u00a0:';ctx.memoriser();ctx.majNav();root.querySelector('[data-f]').focus();});
      root.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{T.poser(FORMES[+b.dataset.f][1]);}));
      geste={stop(){T.demonter();z.style.pointerEvents='';}};}},
  // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
  calc:{html:st=>{const C=CALC[st.cle];return `<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${C.ex}">${C.unite?`<span class="unite">${C.unite}</span>`:''}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`;},
    init(st){const C=CALC[st.cle],c=S.calc[st.cle]||(S.calc[st.cle]={ok:false,vu:false,val:'',essais:0}),inp=$('#cin'),ok=$('#cok'),voir=$('#cvoir'),fb=$('#cfb'),sc=scenes[st.scene];
      const bon=()=>ctx.html(pct(typeof C.bon==='function'?C.bon():C.bon));
      const fini=()=>{inp.disabled=ok.disabled=voir.disabled=ok.hidden=voir.hidden=true;ctx.stop();Object.assign(sc.p,C.p);sc.render();ctx.majNav();};
      if(c.ok){inp.value=c.val;fb.innerHTML=bon();fini();}
      inp.addEventListener('input',()=>{ok.disabled=!inp.value.trim();});
      const tester=()=>{const v=lireNombre(inp.value.replace(/\s*(ans?|années?|noyaux)\.?\s*$/i,'')),rel=C.rel||.03;
        if(!Number.isFinite(v)){fb.innerHTML=`Écris un nombre, par exemple ${C.ex}.`;return;}
        if(proche(v,C.val,{rel})){c.ok=true;c.val=inp.value;ctx.memoriser();fb.innerHTML=`Oui. ${bon()}`;fini();$('#next').focus();}
        else{c.essais++;ctx.memoriser();const p=C.pieges.find(([x])=>proche(v,x,{rel}));fb.innerHTML=ctx.html(pct(`<b>Pas tout à fait.</b> ${p?p[1]:C.sinon}`));}
        ctx.voir(fb);};
      ok.addEventListener('click',tester);
      inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim()){e.preventDefault();tester();}});
      voir.addEventListener('click',()=>{c.ok=c.vu=true;ctx.memoriser();fb.innerHTML=bon();fini();ctx.voir(fb);$('#next').focus();});}}
};

// « Passer » : un bouton du panneau (les deux questions d'entrée) mène à une autre étape
const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);

return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,
  // ce que l'élève a fait de ses mains : gardé avec ses réponses, sur son appareil
  etat:()=>({g:D.g,neuve:S.neuve,mon:S.mon,t:S.t,trace:S.trace&&S.trace.map(x=>Math.round(x*1000)/1000),calc:S.calc,sil:S.sil}),
  retablir(o){if(Number.isFinite(o.g))nouvelleFoule(o.g);
    S.neuve=!!o.neuve;S.mon=Number.isInteger(o.mon)&&o.mon>=0&&o.mon<NF?o.mon:null;S.t=o.t||{};S.trace=Array.isArray(o.trace)&&o.trace.length>9?o.trace:null;scenes.trace.vals=S.trace;
    S.calc=o.calc||{};S.sil=o.sil||{ch:0,lu:false};},
  reset(){S.neuve=false;S.sil={ch:0,lu:false};S.t={};S.mon=null;S.trace=null;scenes.trace.vals=null;S.calc={};},
  plain:s=>s.replace(/\u2063(\d+)\u2063[^\u2063]*\u2063([A-Za-z]+)/g,(m,A,X)=>A==='0'?X:`${X} ${A}`).replace(/λ/g,' lambda ').replace(/τ/g,' tau ').replace(/ ?%/g,' pour cent').replace(/\bln\b/g,'l n').replace(/N₀/g,'N zéro').replace(/β/g,'bêta ').replace(/γ/g,'gamma ').replace(/α/g,'alpha '),
  // on quitte une étape : son geste s'arrête
  quitter(){if(geste){geste.stop();geste=null;}scenes.foule.zone.style.pointerEvents='';},
  demonter(){if(geste)geste.stop();geiger.fermer();root.removeEventListener('click',surSaut);}};
});
}
