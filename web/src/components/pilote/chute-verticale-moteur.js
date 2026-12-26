/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La chute verticale » (/pilote/chute-verticale), leçon vitrine (ADR 0054). Plan d'auteur :
 * docs/refonte/specs/chute-verticale.md (ordre, périmètre, conceptions) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * L'énigme (la goutte de pluie) ; ce qu'il faut savoir ; sans l'air ; dans un fluide (l'élève trace sa courbe puis fait
 * tomber la bille) ; lire la courbe ; pas à pas (Euler) ; au bac (PC 2024 N, 2018 N, 2023 N, puis une réponse écrite
 * sur le PC 2022 N) ; bilan. La SVT s'arrête à la fin de « Sans l'air ».
 *
 * Scènes : chute-verticale-scenes-{a,b}.js ; nombres : chute-verticale-outils.js ; aucun nombre affiché n'est tapé à la main.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./chute-verticale-autrement";
import { outilsMvt } from "./mouvement-plan-outils";
import { tenir, traceur } from "./gestes";
import { scenesA, dessin } from "./chute-verticale-scenes-a";
import { scenesB } from "./chute-verticale-scenes-b";
import {
  G, NUAGE, NUAGE_2, V_GOUTTE, vVide, kmh, V0, T_SOMMET, H_SOMMET, T_VOL, BILLE, VL, TAU, RHO_Q, V_ENTREE, T_COURBE, limite, tau,
  vF, V_A_TAU, EULER, DT, PAS, ecartEuler, BAC24, BAC18, BAC23, BAC22,
} from "./chute-verticale-outils";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {E,scenes,S,RM}=ctx;
const $=ctx.$;
const tx=String.raw;
// la flèche des vecteurs est dessinée (le caractère combinant manque à beaucoup de polices)
const B=outilsMvt(ctx);
const O={...B,
  fx:(p,x,y,s,c,a)=>{const t=B.fx(p,x,y,'',c,a);B.setFx(t,s);return t;},
  titre:(g,t,s,y=92)=>{const T=O.fx(g,500,64,t||'','t-titre s-ink','middle'),S=O.fx(g,500,y,s||'','t-sous','middle');return {set(a,b){B.setFx(T,a||'');B.setFx(S,b||'');}};}};
const D=dessin(ctx,O);

/* ---------- les nombres écrits ---------- */
const n=(v,d=2)=>String(Number(v.toFixed(d))).replace('.',',').replace('-','−');
const sc=(v,d=1)=>{const e=Math.floor(Math.log10(Math.abs(v))),m=v/10**e;return `${m.toFixed(d).replace('.',',')}·10<sup>${String(e).replace('-','−')}</sup>`;};
const u1='m·s<sup>−1</sup>',u2='m·s<sup>−2</sup>';
const vi='<i>v</i>',vz='<i>v<sub>z</sub></i>',vl='<i>v</i><sub>ℓ</sub>',ta='τ',ti='<i>t</i>';

const svt=()=>!!S.svt&&['fleches-pari','vlim-pari','lacher'].every(k=>S.first[k]==null)&&!(S.t&&S.t.lacher);
const FIN_SVT=['Sans air, la masse ne change pas la chute.','Chute libre : seul le poids agit, même en montant.','Les signes suivent l’axe choisi.'];
const FIN=['Chute libre : seul le poids agit.','Dans un fluide, *f* grandit avec la vitesse.','Vitesse limite : *f* et Archimède compensent le poids.','τ = *m*/*k* se lit avec la tangente à l’origine.','La poussée d’Archimède ne change pas τ.','Avec *f* = *k* *v*², la vitesse limite est une racine.','Euler : *v* + *a* Δ*t*, et *a* recalculée.'];
scenesA(ctx,O,D,{pc:FIN,svt:FIN_SVT,estSvt:svt});
scenesB(ctx,O,D);

const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Rappel'},{name:'Sans l’air',court:'Sans air'},{name:'Dans un fluide',court:'Fluide'},
  {name:'Lire la courbe',court:'Courbe'},{name:'Avancer pas à pas',court:'Euler'},{name:'Au bac',court:'Au bac'},{name:'Bilan',court:'Bilan'}];
const BET=t=>({opts:t.map(([x,fb,v])=>({t:x,fb,vrai:!!v}))});
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>({t:x,ok,fb,indice}))});
const J=(text,t)=>({text,opts:VF(t).opts});

// la figure au repos : chaque étape repart de ces valeurs et ne dit que ce qui change
const C=o=>({jeu:'balle',tit:'',sub:'',t:0,u:0,T:0,mid:0,mem:0,gr:0,fP:0,ff:0,fA:0,fv:0,fa:0,ax:0,sens:1,m:BILLE.m,k:BILLE.k,q:0,v0:0,deux:0,ymax:2.5,...o});
const F=o=>C({jeu:'fluide',...o});
const Q=o=>({jeu:'tau',tit:'',sub:'',real:0,pal:0,tan:0,five:0,lect:0,av:0,m:BILLE.m,k:BILLE.k,n:0,dt:DT,ex:0,un:0,demi:0,...o});

const STEPS=[
/* ===== 0. l'énigme ===== */
{cle:'pluie-pari',beat:0,scene:'pluie',set:{h:NUAGE,num:0,u:0},sujet:'ce que devient la vitesse de la pluie',
  text:[`Une goutte de pluie tombe d’un nuage, à ${NUAGE} m. Elle tombe depuis longtemps.`,{t:'Entre 500 m d’altitude et le sol, sa vitesse…',fort:true}],
  pari:{tranche:'vlim-pari',reveal:[{p:{num:1},d:500},{p:{u:1},d:2400}],...BET([
    ['augmente encore','Pari noté. Regarde les deux nombres de la figure, puis garde-les en tête.'],
    ['ne change presque plus','Pari noté. Regarde les deux nombres de la figure, puis garde-les en tête.',1],
    ['diminue','Pari noté. Regarde les deux nombres de la figure, puis garde-les en tête.']]),
    apres:{html:`<p class="small">Avec le seul poids, elle toucherait le sol à ${Math.round(vVide(NUAGE))} ${u1}. Avec l’air, une goutte de 3 mm tombe à environ ${V_GOUTTE} ${u1}, soit ${Math.round(kmh(V_GOUTTE)/10)*10} km/h (modèle numérique). <b>Où est passée l’accélération ?</b></p>`}}},

/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-mruv',beat:1,scene:'note',set:{c:'chariot',n:0},sujet:'v = a t + v₀',
  text:['Avant de répondre, un rappel de 1re année.',`Un chariot roule à 3,0 ${u1}. Il prend une accélération constante de 2,0 ${u2}, dans le sens du mouvement.`,{t:`Au bout de 4,0 s, ${vi} = ?`,fort:true}],
  verifie:{reveal:[{p:{n:1},d:600}],...VF([
    [`11 ${u1}`,true,'Oui : 2,0 × 4,0 + 3,0 = 11.'],
    [`8,0 ${u1}`,false,'Tu as oublié la vitesse de départ : la vitesse gagnée, 8,0, s’ajoute aux 3,0 déjà là.','Le chariot roulait déjà avant d’accélérer. Que devient cette vitesse ?'],
    [`14 ${u1}`,false,'Tu as échangé les rôles : c’est l’accélération, 2,0, qui est multipliée par le temps.','Qu’est-ce qui est multiplié par le temps : la vitesse de départ ou l’accélération ?']]),
    jumelle:J(`Un vélo roule à 5,0 ${u1} et accélère de 1,0 ${u2} pendant 6,0 s. ${vi} = ?`,[[`11 ${u1}`,true,'1,0 × 6,0 + 5,0 = 11.'],[`6,0 ${u1}`,false,'La vitesse de départ s’ajoute.'],[`31 ${u1}`,false,'C’est l’accélération qui est multipliée par la durée.']])}},

/* ===== 2. sans l'air ===== */
{cle:'apollo-pari',beat:2,scene:'chute',tag:'1971 · la Lune',set:C({jeu:'lune',tit:'Sur la Lune, sans air',sub:'lâchés de la même hauteur'}),sujet:'sans air, la masse ne change pas la chute',
  text:['Sur la Lune, il n’y a pas d’air. Un astronaute lâche un marteau et une plume, en même temps, de la même hauteur.',{t:'Le premier au sol est…',fort:true}],
  pari:{reveal:[{p:{u:1},d:2600}],...BET([
    ['le marteau','Regarde : ils touchent le sol ensemble. Un poids plus grand entraîne aussi une masse plus grande.'],
    ['la plume','Regarde : ils touchent le sol ensemble. Sans air, rien ne favorise le plus léger.'],
    ['aucun : ils arrivent ensemble','Oui : ils touchent le sol ensemble.',1]]),
    apres:{html:'<p class="small">L’astronaute David Scott l’a fait, devant une caméra, pendant la mission Apollo 15.</p>'}}},
{cle:'definition',beat:2,scene:'chute',set:C({tit:'Une balle lancée',sub:'on néglige l’air'}),seq:[{p:{t:.3,fv:1},d:900}],sujet:'la définition de la chute libre',
  text:['Un corps est en [[chute|chute libre]] quand seul son poids agit. Une balle quitte la main vers le haut ; on néglige l’air.',{t:'Elle est en chute libre…',fort:true}],
  verifie:{...VF([
    ['en montant et en descendant',true,'Oui : après avoir quitté la main, seul le poids agit, dans les deux sens.'],
    ['seulement en descendant',false,'« Chute » ne veut pas dire « vers le bas » : en montant aussi, seul le poids agit.','Que se passe-t-il pendant la montée : quelle force agit encore sur la balle ?'],
    ['seulement à partir du sommet',false,'La force du lancer ne dure pas : la main n’est plus là. En montant, seul le poids agit.','La main touche-t-elle encore la balle pendant la montée ?']]),
    jumelle:J('Un caillou est lancé vers le bas ; on néglige l’air. Il est en chute libre…',[['dès qu’il quitte la main',true,'Seul le poids agit dès que la main l’a lâché.'],['jamais : on l’a poussé',false,'La poussée a cessé quand la main l’a lâché.'],['quand il va assez vite',false,'La vitesse ne compte pas : seul le bilan des forces compte.']])}},
{cle:'ed-libre',beat:2,scene:'chute',set:C({tit:'Projeter sur (O*z*)',sub:'système {balle}, axe vers le haut',t:.3,fP:1,ax:1}),sujet:'projeter la deuxième loi de Newton',
  text:['Système {balle}, référentiel terrestre supposé galiléen. La deuxième loi de Newton : <i>P⃗</i> = <i>m</i> <i>a⃗</i>.',{t:'En projection sur (O<i>z</i>), dirigé vers le haut…',fort:true}],
  verifie:{...VF([
    ['d<i>v<sub>z</sub></i>/d<i>t</i> = −<i>g</i>',true,'Oui : le poids est dirigé vers le bas, donc sa composante est −<i>m g</i>, et <i>m</i> se simplifie.'],
    ['d<i>v<sub>z</sub></i>/d<i>t</i> = <i>g</i>',false,'Le signe suit l’axe : le poids pointe vers le bas, l’axe vers le haut.','Dans quel sens pointe le poids, et dans quel sens va l’axe ?'],
    ['d<i>v<sub>z</sub></i>/d<i>t</i> = −<i>m g</i>',false,'<i>m g</i> est une force, pas une accélération : la masse de gauche la simplifie.','Vérifie les unités : <i>m g</i> est en newtons. Qu’y a-t-il de l’autre côté de l’égalité ?']]),
    jumelle:J('Une autre balle est lancée vers le bas ; l’axe (O<i>z</i>) reste dirigé vers le haut. En projection…',[['d<i>v<sub>z</sub></i>/d<i>t</i> = −<i>g</i>',true,'Seul le poids agit, à l’opposé de l’axe, quel que soit le sens du lancer.'],['d<i>v<sub>z</sub></i>/d<i>t</i> = <i>g</i>',false,'Le sens du lancer ne change pas celui du poids.'],['d<i>v<sub>z</sub></i>/d<i>t</i> = −<i>m g</i>',false,'La masse se simplifie.']]),
    apres:{html:'<p class="small">La masse s’est simplifiée : c’est le marteau et la plume.</p>'}}},
{cle:'horaires',beat:2,scene:'chute',set:C({tit:'Les équations horaires',sub:'*v*_{z} = −*g t* + *v*_{0}',t:.3,ax:1,gr:1}),sujet:'la primitive de −g t + v₀',
  text:[`On a ${vz} = −<i>g t</i> + <i>v</i><sub>0</sub>, et <i>z</i>(0) = <i>z</i><sub>0</sub>. On cherche la fonction dont la dérivée est ${vz}.`,{t:'<i>z</i>(<i>t</i>) = ?',fort:true}],
  verifie:{...VF([
    ['−½ <i>g t</i><sup>2</sup> + <i>v</i><sub>0</sub> <i>t</i> + <i>z</i><sub>0</sub>',true,'Oui : en dérivant, on retrouve −<i>g t</i> + <i>v</i><sub>0</sub>.'],
    ['−<i>g t</i><sup>2</sup> + <i>v</i><sub>0</sub> <i>t</i> + <i>z</i><sub>0</sub>',false,'La dérivée de −<i>g t</i><sup>2</sup> vaut −2 <i>g t</i> : il manque le ½.','Dérive ta réponse : retrouves-tu −<i>g t</i> ?'],
    ['−½ <i>g t</i><sup>2</sup> + <i>v</i><sub>0</sub> + <i>z</i><sub>0</sub>',false,'<i>v</i><sub>0</sub> est constante : sa primitive est <i>v</i><sub>0</sub> <i>t</i>.','Dérive ta réponse : où est passé <i>v</i><sub>0</sub> ?']]),
    jumelle:J('Si <i>v<sub>z</sub></i> = 10 <i>t</i> − 4 et <i>z</i>(0) = 0, alors <i>z</i>(<i>t</i>) = ?',[['5 <i>t</i><sup>2</sup> − 4 <i>t</i>',true,'La dérivée redonne 10 <i>t</i> − 4.'],['10 <i>t</i><sup>2</sup> − 4 <i>t</i>',false,'Sa dérivée vaut 20 <i>t</i> − 4.'],['5 <i>t</i><sup>2</sup> − 4',false,'La primitive de −4 est −4 <i>t</i>.']]),
    apres:{html:'<p class="small">Une accélération constante : un mouvement rectiligne uniformément varié.</p>'}}},
{cle:'sommet-pari',beat:2,scene:'chute',d:1,set:C({tit:'Au sommet',sub:`lancée à ${n(V0,0)},0 m·s^{−1}`,T:T_SOMMET}),seq:[{p:{u:1},d:1400}],sujet:'l’accélération au sommet',
  text:()=>[`La balle, lancée à ${n(V0,0)},0 ${u1}, est arrêtée à l’image tout en haut : ${vz} = 0.`,{t:'Au sommet, son accélération est…',fort:true}],
  pari:{reveal:[{p:{fa:1},d:900}],...BET([
    ['nulle','La vitesse est nulle un instant, mais le poids agit toujours : l’accélération vaut <i>g</i>, vers le bas.'],
    ['dirigée vers le haut','La main ne touche plus la balle : seul le poids agit, vers le bas.'],
    ['dirigée vers le bas','Oui : seul le poids agit, au sommet comme ailleurs.',1]]),
    apres:{html:'<p class="small">Si l’accélération était nulle au sommet, avec une vitesse nulle, la balle resterait en l’air.</p>'}}},
{cle:'hauteur',beat:2,scene:'chute',set:C({tit:'La hauteur du sommet',sub:'lancée de *z*_{0} = 0',T:T_SOMMET}),sujet:'la hauteur maximale',
  text:['Sans regarder les étapes d’avant : la balle est lancée vers le haut depuis <i>z</i><sub>0</sub> = 0.',`Sa vitesse de départ est ${n(V0,0)},0 ${u1}. <i>g</i> = ${G} ${u2}.`,{t:'Hauteur du sommet :',fort:true}],
  verifie:{reveal:[{p:{u:1},d:1400}],...VF([
    [`${n(H_SOMMET,1)} m`,true,'Oui : <i>v<sub>z</sub></i> = 0 à la date 0,80 s, puis on calcule <i>z</i>.'],
    [`${n(2*H_SOMMET,1)} m`,false,'Il manque le ½ devant <i>g t</i><sup>2</sup>.','Réécris <i>z</i>(<i>t</i>) : quel facteur est devant <i>g t</i><sup>2</sup> ?'],
    [`${n(T_SOMMET,2)}0 m`,false,'0,80 est la date du sommet, en secondes. Il reste à calculer <i>z</i> à cette date.','Ton nombre est-il une date ou une hauteur ? Quelle est son unité ?']]),
    jumelle:J(`Lancée à 6,0 ${u1} depuis <i>z</i><sub>0</sub> = 0, la balle monte jusqu’à…`,[['1,8 m',true,'La date du sommet est 0,60 s ; <i>z</i> vaut alors 1,8 m.'],['3,6 m',false,'Il manque le ½.'],['0,60 m',false,'C’est la date, pas la hauteur.']]),
    apres:{html:`<p class="small">${vz} = 0 donne ${ti} = ${n(T_SOMMET,1)}0 s, puis <i>z</i> = ${n(H_SOMMET,1)} m.</p>`}}},
{cle:'axe-bas',beat:2,scene:'note',set:{c:'copie'},sujet:'les signes suivent l’axe',
  text:['Le même lancer, mais un élève oriente son axe vers le bas. Voici sa copie.',{t:'Quelle est la première ligne fausse ?',fort:true}],
  verifie:{fixe:true,...VF([
    ['La ligne 2',false,'La ligne 2 est juste : le poids et l’axe ont le même sens, donc <i>a<sub>z</sub></i> = +<i>g</i>.','Le poids pointe vers le bas. Et l’axe de l’élève ?'],
    ['La ligne 3',true,'Oui : la balle part vers le haut, à l’opposé de l’axe : <i>v</i><sub>0<i>z</i></sub> = −8.'],
    ['La ligne 4',false,'La ligne 4 reprend l’erreur d’avant : cherche d’où vient le signe de <i>v</i><sub>0<i>z</i></sub>.','La balle part vers le haut : et l’axe ?']]),
    apres:{html:`<p class="small">La bonne copie : ${vz} = <i>g t</i> − <i>v</i><sub>0</sub>. L’axe choisi, chaque signe suit ; la balle, elle, fait la même chose.</p>`}}},
{cle:'diagramme',beat:2,scene:'courbe',set:{jeu:'vz',tit:'Le diagramme des vitesses',sub:'axe vers le haut'},sujet:'lire la droite v_z(t)',
  text:['Axe vers le haut : voici la droite <i>v<sub>z</sub></i>(<i>t</i>) de la balle lancée.',{t:'À la date <i>t</i> = 1,2 s, la balle…',fort:true}],
  verifie:{fixe:true,...VF([
    ['descend',true,'Oui : <i>v<sub>z</sub></i> est négative, à l’opposé de l’axe.'],
    ['monte',false,'La courbe est la vitesse, pas la trajectoire : son signe donne le sens.','Lis la valeur de <i>v<sub>z</sub></i> à 1,2 s : quel est son signe ?'],
    ['est au sommet',false,'Au sommet, <i>v<sub>z</sub></i> = 0 : c’est à 0,80 s.','Au sommet, que vaut la vitesse ? À quelle date est-ce ?']]),
    jumelle:J('Sur la même droite, à <i>t</i> = 0,4 s, la balle…',[['monte',true,'<i>v<sub>z</sub></i> est positive.'],['descend',false,'<i>v<sub>z</sub></i> y est positive.'],['est arrêtée',false,'Elle n’est arrêtée qu’à 0,80 s.']]),
    apres:{html:`<p class="small">La pente de la droite est l’accélération, −${G} ${u2}, avant comme après le sommet. Montée et descente durent ${n(T_SOMMET,1)}0 s chacune.</p>`}}},
{cle:'pente-libre',beat:2,scene:'courbe',tag:'PC 2021 · session normale',set:{jeu:'bac21',tit:'Sujet PC 2021',sub:'phase 1 du saut'},sujet:'ce qui prouve la chute libre',
  text:['« 1.2. Peut-on considérer que le mouvement du parachutiste, durant cette phase, est une chute libre ? Justifier votre réponse. »',{t:'La bonne justification est…',fort:true}],
  verifie:{...VF([
    ['chute libre, car la pente vaut <i>g</i>',true,'Oui : pente 10 m·s<sup>−2</sup>, soit <i>g</i> : l’accélération est celle du poids seul.'],
    ['chute libre, car la droite part de O',false,'Une droite par l’origine dit seulement que le saut part sans vitesse.','Une droite de pente 3 m·s<sup>−2</sup> passerait aussi par l’origine. Serait-ce une chute libre ?'],
    ['pas chute libre, car <i>v</i> augmente',false,'En chute libre aussi la vitesse augmente : c’est sa pente qui compte.','Dans une chute libre, la vitesse reste-t-elle constante ?']])}},
{cle:'bac23-libre',beat:2,scene:'note',tag:'PC 2023 · session normale',set:{c:'pc23'},sujet:'la vitesse au retour',
  text:()=>[...(ctx.revient()?[]:['Une balle lancée de O. Les questions 1-1 et 1-2-1 sont rédigées sur la figure.']),'« la valeur algébrique v<sub>OZ</sub> de la vitesse de G lors de son passage vers le bas par le point O. »',{t:'<i>v</i><sub>OZ</sub> = ?',fort:true}],
  verifie:{...VF([
    [`−${BAC23.v0} ${u1}`,true,'Oui : <i>z</i> = 0 à la date 2,4 s, et <i>v<sub>z</sub></i> vaut −12.'],
    [`+${BAC23.v0} ${u1}`,false,'La balle descend : l’axe est vers le haut, sa vitesse algébrique est négative.','Dans quel sens va la balle quand elle repasse par O ?'],
    [`0 ${u1}`,false,'La vitesse est nulle au sommet, pas au retour en O.','Que vaut <i>z</i> au retour en O ? Et la vitesse à cette date ?']]),
    apres:{html:`<p class="small"><i>z</i> = 0 donne ${ti} = ${n(BAC23.tRetour,1)} s, puis <i>v<sub>z</sub></i>. En SVT : sujet PC, notion à ton programme.</p>`}}},

/* ===== 3. dans un fluide ===== */
{cle:'trace',beat:3,scene:'courbe',set:{jeu:'trace',tit:'Une bille dans l’huile',sub:'on la lâche sans vitesse',real:0},ctl:'trace',needLabel:'Trace d’abord',
  text:['Changeons de monde : la bille tombe dans un [[fluide]]. Voici sa vitesse à la date 0 : nulle.','Trace au doigt comment elle évolue ensuite, à ton avis.'],},
{cle:'fleches-pari',beat:3,scene:'chute',set:F({tit:'La bille et ses flèches',sub:'*f⃗* s’oppose à *v⃗*',gr:0,fP:1,ff:1,fv:0,t:.03}),sujet:'le frottement grandit, l’accélération diminue',
  text:['Une bille lâchée dans un fluide. La force de [[frottement|frottement]] <i>f⃗</i> s’oppose à la vitesse et grandit avec elle.',{t:'Pendant qu’elle prend de la vitesse, son accélération…',fort:true}],
  pari:{reveal:[{p:{fv:1,fa:1,mem:1},d:900},{p:{t:.18},d:2200}],...BET([
    ['augmente aussi','La vitesse augmente, mais <i>f⃗</i> aussi : la somme des forces diminue, donc l’accélération diminue.'],
    ['reste égale à <i>g</i>','Elle vaudrait <i>g</i> sans frottement. Ici <i>f⃗</i> s’oppose au poids et grandit : l’accélération diminue.'],
    ['diminue','Oui : la somme <i>P</i> − <i>f</i> diminue quand <i>f</i> grandit.',1]])}},
{cle:'modeles',beat:3,scene:'note',set:{c:'modele'},sujet:'f = k v ou f = k v²',
  text:['Deux modèles. À faible vitesse, <i>f</i> = <i>k v</i> ; à vitesse plus grande, <i>f</i> = <i>k v</i><sup>2</sup>.',{t:'La vitesse double. Avec <i>f</i> = <i>k v</i><sup>2</sup>, <i>f</i> devient…',fort:true}],
  verifie:{...VF([
    ['quatre fois plus grande',true,'Oui : (2<i>v</i>)<sup>2</sup> = 4<i>v</i><sup>2</sup>.'],
    ['deux fois plus grande',false,'Ce serait le modèle <i>k v</i>. Ici la vitesse est au carré.','Remplace <i>v</i> par 2<i>v</i> dans <i>k v</i><sup>2</sup> : que devient le facteur 2 ?'],
    ['huit fois plus grande',false,'Huit, ce serait le cube. Ici la vitesse est au carré.','Combien vaut 2 au carré ?']]),
    apres:{html:'<p class="small">Au bac, le modèle est donné par l’énoncé. <i>k</i> n’a pas la même unité dans les deux.</p>'}}},
{cle:'lacher',beat:3,scene:'chute',set:F({tit:'Lâche la bille',sub:'*m* = 50 g, *f* = *k v*',gr:1,t:0}),ctl:'lacher',needLabel:'Tiens le bouton',etats:[{p:{t:T_COURBE}}],
  text:['Au tour de la vraie bille. Tiens le bouton : la date avance, la courbe se dessine à côté. Ta courbe est restée là, en couleur.']},
{cle:'vlim-pari',beat:3,scene:'chute',d:1,set:F({tit:'La vitesse ne change plus',sub:'',gr:0,t:T_COURBE,fP:1,ff:0,fv:1,mid:1}),seq:[{p:{u:1},d:3000}],sujet:'à la vitesse limite, f égale P',
  text:['La bille tombe maintenant à vitesse constante. On ne montre que le poids et la vitesse.',{t:'Alors <i>f</i> est…',fort:true}],
  pari:{reveal:[{p:{ff:1},d:900}],...BET([
    ['plus petite que <i>P</i>','Vitesse constante, donc accélération nulle : la somme des forces est nulle, <i>f</i> égale <i>P</i>.'],
    ['égale à <i>P</i>','Oui : vitesse constante, somme des forces nulle.',1],
    ['nulle','Le frottement ne disparaît pas : la bille va vite, donc <i>f</i> est grande. Elle égale <i>P</i>.']]),
    apres:{html:`<p class="small">La somme est nulle, la vitesse ne change plus : on l’appelle la [[vlim|vitesse limite]] ${vl}.</p><p class="small"><b>Le frottement grandit jusqu’à égaler le poids.</b> La goutte de pluie va donc à vitesse presque constante, bien avant 500 m.</p>`}}},
{cle:'ed',beat:3,scene:'chute',d:1,set:F({tit:'L’équation différentielle',sub:'axe vers le bas, *f* = *k v*',t:.4,fP:1,ff:1,ax:1,sens:-1}),sujet:'établir l’équation différentielle',
  text:['Axe vers le bas, <i>f</i> = <i>k v</i>, poussée d’Archimède négligée. La deuxième loi donne : <span style="white-space:nowrap"><i>m g</i> − <i>k v</i> = <i>m</i> d<i>v</i>/d<i>t</i></span>.',{t:'On obtient :',fort:true}],
  verifie:{...VF([
    ['d<i>v</i>/d<i>t</i> + (<i>k</i>/<i>m</i>) <i>v</i> = <i>g</i>',true,'Oui : on divise par <i>m</i>, puis on passe le terme en <i>v</i> à gauche.'],
    ['d<i>v</i>/d<i>t</i> − (<i>k</i>/<i>m</i>) <i>v</i> = <i>g</i>',false,'En passant <i>k v</i>/<i>m</i> de l’autre côté, son signe change.','Que devient un terme quand il change de côté ?'],
    ['d<i>v</i>/d<i>t</i> + (<i>k</i>/<i>m</i>) <i>v</i> = <i>m g</i>',false,'On a divisé par <i>m</i> : <i>m g</i> devient <i>g</i>.','Tu divises toute l’égalité par <i>m</i> : que devient <i>m g</i> ?']]),
    jumelle:J('Avec <i>f</i> = <i>λ v</i>, la même deuxième loi donne…',[['d<i>v</i>/d<i>t</i> + (λ/<i>m</i>) <i>v</i> = <i>g</i>',true,'On divise par <i>m</i>.'],['d<i>v</i>/d<i>t</i> + λ <i>v</i> = <i>g</i>',false,'La masse manque sous λ.'],['d<i>v</i>/d<i>t</i> − (λ/<i>m</i>) <i>v</i> = <i>g</i>',false,'Le signe change en changeant de côté.']])}},
{cle:'vlim',beat:3,scene:'chute',d:1,set:F({tit:'La vitesse limite',sub:'d*v*/d*t* = 0',t:T_COURBE,fP:1,ff:1,fv:1,mid:1}),seq:[{p:{u:1},d:3000}],sujet:'v_ℓ = m g / k',
  text:['Quand la vitesse est constante, d<i>v</i>/d<i>t</i> = 0. Remplace dans l’équation différentielle.',{t:`${vl} = ?`,fort:true}],
  verifie:{...VF([
    ['<i>m g</i>/<i>k</i>',true,'Oui : <i>k v</i><sub>ℓ</sub>/<i>m</i> = <i>g</i>, donc <i>v</i><sub>ℓ</sub> = <i>m g</i>/<i>k</i>.'],
    ['<i>m</i>/<i>k</i>',false,'<i>m</i>/<i>k</i> est une durée, pas une vitesse : il manque <i>g</i>.','Vérifie l’unité de ta réponse : est-ce des m·s<sup>−1</sup> ?'],
    ['<i>k</i>/(<i>m g</i>)',false,'Tu as inversé le rapport : quand <i>m</i> augmente, la vitesse limite doit augmenter.','Quand le frottement <i>k</i> augmente, la bille doit-elle aller plus vite ?']]),
    jumelle:J('Avec <i>f</i> = λ <i>v</i>, on a <i>v</i><sub>ℓ</sub> = ?',[['<i>m g</i>/λ',true,'Même calcul.'],['λ/(<i>m g</i>)',false,'Le rapport est inversé.'],['<i>m</i>/λ',false,'Il manque <i>g</i>.']]),
    apres:{html:`<p class="small">Ici : ${n(BILLE.m,3)} × ${G}/${n(BILLE.k,2)} = ${n(VL,1)},0 ${u1}. Le condensateur obéissait à la même équation.</p>`}}},
{cle:'masse-pari',beat:3,scene:'chute',d:1,set:F({tit:'Deux billes',sub:'même taille, même *k*',deux:1,gr:0,t:0,T:T_COURBE,ymax:5}),sujet:'la masse avec frottement',
  text:['Deux billes de même taille, dans le même fluide, avec le même <i>k</i>. L’une a une masse double.',{t:'La vitesse limite de la lourde est…',fort:true}],
  pari:{reveal:[{p:{gr:1},d:500},{p:{u:1},d:2600}],...BET([
    ['la même','C’est vrai sans air. Avec frottement, <i>v</i><sub>ℓ</sub> = <i>m g</i>/<i>k</i> : la masse compte.'],
    ['deux fois plus grande','Oui : <i>v</i><sub>ℓ</sub> = <i>m g</i>/<i>k</i> est proportionnelle à <i>m</i>.',1],
    ['deux fois plus petite','<i>m</i> est au numérateur de <i>m g</i>/<i>k</i> : la lourde va plus vite.']]),
    apres:{html:'<p class="small">Sans air, la masse ne compte pas ; avec frottement, elle compte. C’est l’air qui sépare la plume du marteau.</p>'}}},
{cle:'rappel',beat:3,scene:'note',set:{c:'modele'},sujet:'calculer une vitesse limite',
  text:()=>[...(ctx.revient()?[]:['Mi-parcours : une pause est permise. Sans la leçon sous les yeux :']),`une bille de <i>m</i> = 20 g, frottement <i>f</i> = <i>k v</i> avec <i>k</i> = 0,10 kg·s<sup>−1</sup>.`,{t:`${vl} = ?`,fort:true}],
  verifie:{...VF([
    [`2,0 ${u1}`,true,'Oui : 0,020 × 10 / 0,10 = 2,0.'],
    [`0,20 ${u1}`,false,'Tu as calculé <i>m</i>/<i>k</i> : il manque <i>g</i>.','Ton résultat a-t-il l’unité d’une vitesse ?'],
    [`2000 ${u1}`,false,'Les grammes sont restés : <i>m</i> = 0,020 kg.','En quelle unité la masse entre-t-elle dans la formule ?']]),
    jumelle:J('<i>m</i> = 50 g et <i>k</i> = 0,20 kg·s<sup>−1</sup> : <i>v</i><sub>ℓ</sub> = ?',[['2,5 m·s<sup>−1</sup>',true,'0,050 × 10 / 0,20.'],['0,25 m·s<sup>−1</sup>',false,'Il manque <i>g</i>.'],['2500 m·s<sup>−1</sup>',false,'La masse s’écrit en kg.']])}},

/* ===== 4. lire la courbe ===== */
{cle:'tau',beat:4,scene:'courbe',set:Q({tit:'Le temps caractéristique',sub:'la tangente à l’origine',pal:1,tan:1}),sujet:'lire τ avec la tangente',
  text:['La courbe <i>v</i>(<i>t</i>), son palier et sa tangente à l’origine.',`Le [[taucar|temps caractéristique]] τ est la date où la tangente coupe le palier.`,{t:'τ = ?',fort:true}],
  verifie:{fixe:true,reveal:[{p:{lect:1},d:600}],...VF([
    [`${n(0.7*TAU,2)} s`,false,'La moitié du palier n’est pas le repère de τ : on suit la tangente jusqu’au palier.','Quelle droite coupe le palier ? Lis la date de ce point.'],
    [`${n(TAU,2)}0 s`,true,'Oui : la tangente coupe le palier à la date 0,20 s.'],
    [`${n(5*TAU,1)},0 s`,false,'C’est la date où la courbe a presque rejoint le palier : environ 5τ.','La tangente à l’origine : à quelle date rencontre-t-elle le palier ?']]),
    jumelle:J('La tangente à l’origine d’une autre courbe coupe le palier à la date 0,30 s. τ = ?',[['0,30 s',true,'C’est la définition.'],['1,5 s',false,'5τ, c’est la fin du régime initial.'],['0,15 s',false,'On ne divise pas par 2.']]),
    apres:{html:`<p class="small">À la date τ, <i>v</i> vaut ${n(100*V_A_TAU/VL,0)} % de ${vl}, quand le départ est sans vitesse.</p>`}}},
{cle:'regimes',beat:4,scene:'courbe',set:Q({tit:'Deux régimes',sub:'un trait à 5τ',pal:1,tan:0,five:1}),sujet:'régime initial, régime permanent',
  text:['La même courbe, coupée en deux par un trait à 5τ.',{t:'Pendant le régime permanent, à droite…',fort:true}],
  verifie:{...VF([
    ['<i>v</i> est constante et <i>a</i> est nulle',true,'Oui : la courbe est plate, sa pente, l’accélération, est nulle.'],
    ['<i>v</i> est nulle et <i>a</i> est constante',false,'La courbe est haute, à la valeur <i>v</i><sub>ℓ</sub> : la bille tombe toujours.','Lis la hauteur de la courbe à droite : la bille est-elle arrêtée ?'],
    ['<i>v</i> augmente et <i>a</i> est constante',false,'La courbe ne monte plus : la vitesse ne change plus.','La courbe monte-t-elle encore à droite du trait ?']]),
    apres:{html:'<p class="small">Avant le trait : le régime initial ; après : le régime permanent.</p>'}}},
{cle:'tau-g',beat:4,scene:'note',set:{c:'taug'},sujet:'relier τ et v_ℓ',
  text:['τ = <i>m</i>/<i>k</i> et <i>v</i><sub>ℓ</sub> = <i>m g</i>/<i>k</i>.',`Une autre bille, poussée d’Archimède négligée : <span style="white-space:nowrap">${vl} = 3,0 ${u1}</span>, <span style="white-space:nowrap"><i>g</i> = ${G} ${u2}</span>.`,{t:'τ = ?',fort:true}],
  deriv:[{tex:tx`\dfrac{v_\ell}{\tau}=\dfrac{mg/k}{m/k}`,alt:'v_ℓ/τ = (m g/k) / (m/k)',r:'On divise les deux formules.'}],
  verifie:{...VF([
    ['0,30 s',true,'Oui : <i>v</i><sub>ℓ</sub>/τ = <i>g</i>, donc τ = 3,0/10.'],
    ['0,20 s',false,'C’est le τ de la première bille : la vitesse limite n’est plus la même.','Quelle relation lie τ, <i>v</i><sub>ℓ</sub> et <i>g</i> ?'],
    ['30 s',false,'Tu as multiplié au lieu de diviser : τ = <i>v</i><sub>ℓ</sub>/<i>g</i>.','<i>v</i><sub>ℓ</sub>/τ = <i>g</i> : isole τ.']]),
    jumelle:J('Si <i>v</i><sub>ℓ</sub> = 1,5 m·s<sup>−1</sup> (Archimède négligée), τ = ?',[['0,15 s',true,'1,5/10.'],['15 s',false,'On divise par <i>g</i>.'],['1,5 s',false,'Il faut diviser par <i>g</i>.']]),
    apres:{html:'<p class="small"><i>v</i><sub>ℓ</sub> = <i>g</i> τ : la tangente à l’origine a pour pente <i>g</i>.</p>'}}},
{cle:'reglages',beat:4,scene:'courbe',set:{jeu:'reglage',tit:'À toi de régler',sub:'masse *m* et coefficient *k*',m:BILLE.m,k:BILLE.k},ctl:'reglages',needLabel:'Relève le défi',etats:[{p:{k:0.125}}],
  text:[`Défi : obtiens <i>v</i><sub>ℓ</sub> = 4,0 ${u1} sans toucher à la masse de 50 g.`]},
{cle:'archimede',beat:4,scene:'courbe',set:{jeu:'arch',tit:'Ajoutons Archimède',sub:'une bille dans un liquide',av:0,pal:0,tan:0,five:0},sujet:'ce que change la poussée d’Archimède',
  text:['Dans un liquide, la [[archimede|poussée d’Archimède]] <i>F⃗</i><sub>A</sub> pousse vers le haut. Elle ne dépend pas de la vitesse.',{t:'On ne la néglige plus. Elle change…',fort:true}],
  verifie:{reveal:[{p:{av:1},d:1600}],...VF([
    ['le palier et la pente au départ',true,'Oui : elle réduit la force qui tire vers le bas, donc le palier et la pente au départ.'],
    ['seulement le temps caractéristique',false,'<i>F</i><sub>A</sub> ne multiplie pas <i>v</i> : elle ne change pas τ = <i>m</i>/<i>k</i>.','<i>F</i><sub>A</sub> dépend-elle de la vitesse ? Dans quel terme de l’équation entre-t-elle ?'],
    ['seulement la pente au départ',false,'À la vitesse limite aussi, <i>F</i><sub>A</sub> aide le frottement : le palier baisse.','À la vitesse limite, quelles forces équilibrent le poids ?']])}},
{cle:'volume',beat:4,scene:'chute',set:F({tit:'Avec Archimède',sub:'*F*_{A} = ρ_{ℓ} *V g*',t:0,fP:1,fA:1,q:RHO_Q,ff:0}),sujet:'l’accélération initiale avec Archimède',
  text:['<i>F</i><sub>A</sub> = ρ<sub>ℓ</sub> <i>V g</i>, avec <i>m</i> = ρ<sub>s</sub> <i>V</i>. La deuxième loi : <span style="white-space:nowrap"><i>m g</i> − <i>F</i><sub>A</sub> − <i>k v</i> = <i>m</i> d<i>v</i>/d<i>t</i></span>.',{t:'Au départ, sans vitesse, d<i>v</i>/d<i>t</i> vaut…',fort:true}],
  verifie:{...VF([
    ['<i>g</i> (1 − ρ<sub>ℓ</sub>/ρ<sub>s</sub>)',true,'Oui : <i>v</i> = 0 annule le frottement ; il reste <i>g</i> − <i>F</i><sub>A</sub>/<i>m</i>.'],
    ['<i>g</i> ρ<sub>ℓ</sub>/ρ<sub>s</sub>',false,'C’est <i>F</i><sub>A</sub>/<i>m</i>, à retrancher de <i>g</i>.','Que vaut <i>m g</i> − <i>F</i><sub>A</sub> divisé par <i>m</i> ?'],
    ['<i>g</i> (1 − ρ<sub>s</sub>/ρ<sub>ℓ</sub>)',false,'Le rapport est inversé : la bille plus dense que le liquide doit descendre.','Pour une bille en acier, ta réponse est-elle positive ?']]),
    apres:{html:'<p class="small">Alors d<i>v</i>/d<i>t</i> + <i>v</i>/τ = <i>g</i> (1 − ρ<sub>ℓ</sub>/ρ<sub>s</sub>), avec τ = <i>m</i>/<i>k</i>, inchangé.</p>'}}},
{cle:'quadratique',beat:4,scene:'note',set:{c:'modele'},sujet:'la vitesse limite avec v²',
  text:['Deuxième modèle : <i>f</i> = <i>k v</i><sup>2</sup>, Archimède négligée. À vitesse constante, le frottement égale le poids : <span style="white-space:nowrap"><i>m g</i> = <i>k v</i><sub>ℓ</sub><sup>2</sup></span>.',{t:`${vl} = ?`,fort:true}],
  verifie:{...VF([
    ['√(<i>m g</i>/<i>k</i>)',true,'Oui : on isole <i>v</i><sub>ℓ</sub><sup>2</sup>, puis on prend la racine.'],
    ['<i>m g</i>/<i>k</i>',false,'Ce serait le modèle <i>k v</i>. Ici c’est <i>v</i><sub>ℓ</sub><sup>2</sup> qu’on isole.','Qu’as-tu isolé : <i>v</i><sub>ℓ</sub> ou <i>v</i><sub>ℓ</sub><sup>2</sup> ?'],
    ['(<i>m g</i>/<i>k</i>)<sup>2</sup>',false,'Pour défaire un carré, on prend la racine, pas le carré.','Si <i>x</i><sup>2</sup> = 9, comment trouves-tu <i>x</i> ?']]),
    jumelle:J('<i>f</i> = <i>k v</i><sup>2</sup> et <i>m g</i>/<i>k</i> = 25 (S.I.) : <i>v</i><sub>ℓ</sub> = ?',[['5,0 m·s<sup>−1</sup>',true,'√25 = 5.'],['25 m·s<sup>−1</sup>',false,'C’est <i>v</i><sub>ℓ</sub><sup>2</sup>.'],['625 m·s<sup>−1</sup>',false,'La racine, pas le carré.']])}},
{cle:'experience',beat:4,scene:'note',set:{c:'experience'},sujet:'choisir l’expérience qui départage deux modèles',
  text:['Ton ami dit que le frottement sur cette bille suit <span style="white-space:nowrap"><i>f</i> = <i>k v</i><sup>2</sup></span> ; toi, <span style="white-space:nowrap"><i>f</i> = <i>k v</i></span>.',{t:'Quelle mesure départage les deux ?',fort:true}],
  verifie:{...VF([
    ['Comparer les <i>v</i><sub>ℓ</sub> de deux billes de même taille, l’une deux fois plus lourde',true,'Oui : même taille, donc même <i>k</i>. Si la masse double, avec <i>k v</i>, <i>v</i><sub>ℓ</sub> double ; avec <i>k v</i><sup>2</sup>, elle est multipliée par √2.'],
    ['Mesurer la <i>v</i><sub>ℓ</sub> d’une seule de ces billes, puis recommencer avec soin',false,'Un seul nombre : chaque modèle trouve un <i>k</i> qui le donne. Il faut deux mesures.','Avec un seul nombre, peux-tu rejeter un des deux modèles ?'],
    ['Comparer les <i>v</i><sub>ℓ</sub> d’une même bille, lâchée de deux hauteurs différentes',false,'La vitesse limite ne dépend pas de la hauteur de départ, quel que soit le modèle.','La hauteur de départ change-t-elle la vitesse limite ?']])}},
{cle:'trop-vite',beat:4,scene:'courbe',set:{jeu:'entree',tit:'Trop vite à l’entrée',sub:`elle entre à ${n(V_ENTREE,1)},0 m·s^{−1}`,real:0,bil:0},sujet:'une vitesse plus grande que v_ℓ',
  text:[`La bille de 50 g entre dans le fluide à ${n(V_ENTREE,1)},0 ${u1} ; sa vitesse limite est ${n(VL,1)},0 ${u1}.`,{t:'À l’entrée, son accélération est dirigée…',fort:true}],
  pari:{reveal:[{p:{bil:1},d:900},{p:{real:1},d:2600}],...BET([
    ['vers le bas','Le frottement est alors plus grand que le poids : la somme pointe vers le haut.'],
    ['vers le haut','Oui : <i>f</i> dépasse <i>P</i>, la somme pointe vers le haut.',1],
    ['nulle part : elle est nulle','Elle est nulle quand <i>v</i> = <i>v</i><sub>ℓ</sub>. Ici <i>v</i> vaut le double.']]),
    apres:{html:`<p class="small">Elle descend toujours, en ralentissant vers ${n(VL,1)},0 ${u1}. C’est le parachute qui s’ouvre.</p>`}}},

/* ===== 5. pas à pas ===== */
{cle:'euler-idee',beat:5,scene:'courbe',tag:'Euler, 1768',set:{jeu:'euler',tit:'Avancer par petits pas',sub:'on connaît *v* à un instant',n:0,dt:DT,ex:0},sujet:'un pas de la méthode d’Euler',
  text:['On connaît <i>v</i> à un instant ; l’équation donne <i>a</i>. Pendant une courte durée Δ<i>t</i>, on fait comme si <i>a</i> ne changeait pas.',{t:'La vitesse à la fin du pas vaut…',fort:true}],
  verifie:{...VF([
    ['<i>v</i> + <i>a</i> Δ<i>t</i>',true,'Oui : la vitesse gagnée pendant Δ<i>t</i> est <i>a</i> Δ<i>t</i>.'],
    ['<i>v</i> + <i>a</i>',false,'<i>a</i> est en m·s<sup>−2</sup> : ce n’est pas une vitesse. Il faut la multiplier par Δ<i>t</i>.','Vérifie les unités : <i>a</i> peut-elle s’ajouter à <i>v</i> ?'],
    ['<i>a</i> Δ<i>t</i>',false,'C’est la vitesse gagnée ; on l’ajoute à celle qu’on avait.','La vitesse repart-elle de zéro à chaque pas ?']]),
    apres:{html:'<p class="small">La méthode porte le nom d’Euler. Dans la leçon sur le condensateur, tu avançais déjà ainsi.</p>'}}},
{cle:'euler-a',beat:5,scene:'note',set:{c:'euler1',n:0},sujet:'recalculer a à chaque ligne',
  text:['Notre bille : d<i>v</i>/d<i>t</i> = 10 − 5<i>v</i>, pas de 0,05 s.',`Ligne 1 : <i>v</i> = ${n(EULER[1].v,2)}0 ${u1}.`,{t:`<i>a</i><sub>1</sub> = ?`,fort:true}],
  verifie:{reveal:[{p:{n:1},d:700}],...VF([
    [`${n(EULER[1].a,1)} ${u2}`,true,'Oui : 10 − 5 × 0,50.'],
    [`${n(EULER[0].a,0)} ${u2}`,false,'Tu as gardé <i>a</i><sub>0</sub> : <i>a</i> se recalcule avec la nouvelle vitesse.','De quoi dépend <i>a</i> dans l’équation ?'],
    [`2,5 ${u2}`,false,'Il manque le terme constant, 10.','Écris l’équation en entier, avec les deux termes.']]),
    jumelle:J(`d<i>v</i>/d<i>t</i> = 8 − 4<i>v</i> et <i>v</i> = 0,50. <i>a</i> = ?`,[[`6 ${u2}`,true,'8 − 2.'],[`8 ${u2}`,false,'On recalcule avec <i>v</i>.'],[`2 ${u2}`,false,'Il manque le 8.']])}},
{cle:'euler-v',beat:5,scene:'note',set:{c:'euler2',n:0},sujet:'calculer v à la ligne suivante',
  text:['Le tableau est rempli jusqu’à <i>a</i><sub>1</sub>.',{t:'<i>v</i><sub>2</sub> = ?',fort:true}],
  verifie:{reveal:[{p:{n:1},d:900}],...VF([
    [`${n(EULER[2].v,2)} ${u1}`,true,'Oui : 0,50 + 7,5 × 0,05.'],
    [`1,00 ${u1}`,false,'Tu as repris <i>a</i><sub>0</sub> : il faut <i>a</i><sub>1</sub>.','Quelle accélération vaut entre 0,05 s et 0,10 s ?'],
    [`8,00 ${u1}`,false,'Il manque Δ<i>t</i> : on ajoute <i>a</i> Δ<i>t</i>.','Que manque-t-il entre <i>a</i> et la vitesse ?']]),
    jumelle:J(`<i>v</i> = 0,40, <i>a</i> = 6,0, Δ<i>t</i> = 0,05 s : la vitesse suivante est…`,[[`0,70 ${u1}`,true,'0,40 + 0,30.'],[`6,40 ${u1}`,false,'Il manque Δ<i>t</i>.'],[`0,30 ${u1}`,false,'On ajoute à la vitesse.']]),
    apres:{html:`<p class="small">Le tableau montre des valeurs arrondies : on calcule avec <i>v</i><sub>2</sub> = 0,875.</p><p class="small">Les lignes 3 et 4 : ${n(EULER[3].v,2)} puis ${n(EULER[4].v,2)} ${u1}.</p>`}}},
{cle:'pas-pari',beat:5,scene:'courbe',set:{jeu:'euler',tit:'Euler et la valeur exacte',sub:'pas de 0,05 s',n:4,dt:DT,ex:0,demi:0},sujet:'Euler donne une valeur approchée',
  text:[`À la date 0,20 s, Euler donne ${n(EULER[4].v,3)} ${u1} ; la valeur exacte est ${n(vF(0.2,BILLE),3)} ${u1}.`,{t:'Avec un pas deux fois plus petit, l’écart…',fort:true}],
  pari:{reveal:[{p:{ex:1},d:1100},{p:{demi:1},d:1400}],...BET([
    ['ne change pas','Le pas compte : plus il est court, moins l’accélération a le temps de changer.'],
    ['diminue de moitié environ','Oui : avec un pas deux fois plus court, les points se rapprochent.',1],
    ['disparaît','Une valeur approchée le reste, quel que soit le pas : l’écart diminue sans s’annuler.']]),
    apres:{html:`<p class="small">Pas de ${PAS.map(p=>n(p,3)).join(' ; ')} s : écarts de ${PAS.map(p=>ecartEuler(p).toFixed(2).replace('.',',')).join(' ; ')} ${u1}. Euler donne toujours une valeur approchée.</p>`}}},

/* ===== 6. au bac ===== */
{cle:'bac24-geste',beat:6,scene:'note',tag:'PC 2024 · session normale',set:{c:'pc24'},sujet:'le premier geste',
  text:['« 1. En appliquant la deuxième loi de Newton, montrer que la vitesse <i>v<sub>z</sub></i>(<i>t</i>) de G obéit à l’équation différentielle : d<i>v<sub>z</sub></i>/d<i>t</i> + (1/τ) <i>v<sub>z</sub></i> = <i>g</i>(1 − ρ<sub>L</sub>/ρ<sub>B</sub>) avec τ le temps caractéristique du mouvement de (S). »',{t:'Ton premier geste ?',fort:true}],
  verifie:{...VF([
    ['système et bilan des forces',true,'Oui : système {bille}, poids, frottement, poussée d’Archimède, puis la deuxième loi.'],
    ['écrire <i>v</i>(<i>t</i>) sous forme d’exponentielle',false,'La solution vient après l’équation ; la question demande d’abord de l’établir.','La question demande-t-elle de résoudre, ou d’établir ?'],
    ['lire <i>v</i><sub>ℓ</sub> et τ sur la courbe de la figure',false,'La lecture sert à la question 2 ; la 1 se fait avec les forces.','La courbe peut-elle prouver une équation ?']]),
    apres:{tex:[[tx`\vec P+\vec f+\vec F=m_B\,\vec a`,'P + f + F = m_B a'],[tx`m_Bg-\mu v_z-\rho_LV_Bg=m_B\dfrac{dv_z}{dt}`,'m_B g − μ v_z − ρ_L V_B g = m_B dv_z/dt'],[tx`\dfrac{dv_z}{dt}+\dfrac{\mu}{m_B}v_z=g\left(1-\dfrac{\rho_L}{\rho_B}\right)`,'dv_z/dt + (μ/m_B) v_z = g (1 − ρ_L/ρ_B)']],
      html:'<p class="small">On projette sur l’axe vers le bas, puis on divise par <i>m</i><sub>B</sub> ; <i>V</i><sub>B</sub>/<i>m</i><sub>B</sub> = 1/ρ<sub>B</sub> ; τ = <i>m</i><sub>B</sub>/μ.</p>'}}},
{cle:'bac24-lire',beat:6,scene:'courbe',tag:'PC 2024 · session normale',set:{jeu:'bac24',tit:'Sujet PC 2024, figure 2',sub:'(T) : la tangente à l’origine'},sujet:'lire l’accélération initiale',
  text:['« 2-3. l’accélération <i>a</i><sub>0</sub> du mouvement de G à l’instant <i>t</i><sub>0</sub> = 0. »',{t:'<i>a</i><sub>0</sub> = ?',fort:true}],
  verifie:{...VF([
    [`${n(BAC24.a0,1)},0 ${u2}`,true,'Oui : c’est la pente de (T) à l’origine.'],
    [`${G},0 ${u2}`,false,'<i>g</i> serait l’accélération sans poussée d’Archimède : ici la pente de (T) est plus petite.','Calcule la pente de (T) : de combien la vitesse monte-t-elle par seconde ?'],
    [`0,070 ${u2}`,false,'Tu as multiplié : une pente est un quotient, variation de <i>v</i> sur durée.','Quelle unité a <i>v</i> × <i>t</i> ? Est-ce une accélération ?']]),
    apres:{html:`<p class="small">On lit aussi <i>v</i><sub>ℓ</sub> = ${n(BAC24.vl,2)}0 ${u1} et τ = ${n(BAC24.tau,2)}0 s. <i>a</i><sub>0</sub> = <i>v</i><sub>ℓ</sub>/τ.</p>`}}},
{cle:'bac24-mu',beat:6,scene:'courbe',tag:'PC 2024 · session normale',set:{jeu:'bac24',tit:'Sujet PC 2024, question 3',sub:`τ = ${n(BAC24.tau,2)}0 s ; *m*_{B} = 5,0 g`},sujet:'μ = m_B/τ',
  text:['« 3. Déduire la valeur de μ et celle de ρ<sub>L</sub>. » D’abord μ.',{t:'μ = ?',fort:true}],
  verifie:{...VF([
    [`${sc(BAC24.mu,1)} kg·s<sup>−1</sup>`,true,'Oui : on isole μ = <i>m</i><sub>B</sub>/τ, la masse en kilogrammes.'],
    ['50 kg·s<sup>−1</sup>',false,'Les grammes sont restés : <i>m</i><sub>B</sub> = 5,0·10<sup>−3</sup> kg.','En quelle unité met-on la masse ?'],
    [`${sc(BAC24.mB*BAC24.tau,1)} kg·s<sup>−1</sup>`,false,'Tu as multiplié : τ = <i>m</i><sub>B</sub>/μ, donc μ = <i>m</i><sub>B</sub>/τ.','Isole μ dans τ = <i>m</i><sub>B</sub>/μ.']])}},
{cle:'bac24-rho',beat:6,scene:'courbe',tag:'PC 2024 · session normale',set:{jeu:'bac24',tit:'Sujet PC 2024, question 3',sub:`*a*_{0} = *g*(1 − ρ_{L}/ρ_{B})`},sujet:'ρ_L avec l’accélération initiale',
  text:[`On utilise <i>a</i><sub>0</sub> = <i>g</i>(1 − ρ<sub>L</sub>/ρ<sub>B</sub>), avec <i>a</i><sub>0</sub> = ${n(BAC24.a0,1)},0 ${u2} et ρ<sub>B</sub> = 5,526·10<sup>3</sup> kg·m<sup>−3</sup>.`,{t:'ρ<sub>L</sub> = ?',fort:true}],
  verifie:{...VF([
    [`${sc(BAC24.rhoL,2)} kg·m<sup>−3</sup>`,true,'Oui : on isole ρ<sub>L</sub> = ρ<sub>B</sub> (1 − <i>a</i><sub>0</sub>/<i>g</i>).'],
    [`${sc(BAC24.rhoB*BAC24.a0/G,2)} kg·m<sup>−3</sup>`,false,'Le « 1 − » a disparu : c’est <i>a</i><sub>0</sub>/<i>g</i> = 1 − ρ<sub>L</sub>/ρ<sub>B</sub>.','Isole ρ<sub>L</sub> sans oublier le 1.'],
    [`${sc(BAC24.rhoB*G/BAC24.a0,2)} kg·m<sup>−3</sup>`,false,'Le rapport est inversé : un liquide moins dense que la bille.','Une bille qui coule a-t-elle un liquide plus dense ?']])}},
{cle:'bac18-a',beat:6,scene:'note',tag:'PC 2018 · session normale',set:{c:'pc18',n:0},sujet:'calculer a₃ dans le tableau',
  text:['« En utilisant la méthode d’Euler et les données du tableau suivant, calculer la valeur approchée de a<sub>3</sub> et celle de v<sub>4</sub>. »',{t:'D’abord : <i>a</i><sub>3</sub> = ?',fort:true}],
  verifie:{reveal:[{p:{n:1},d:700}],...VF([
    [`${n(BAC18.a3,2)} ${u2}`,true,'Oui : 9,26 − 18,52 × 0,126.'],
    [`${n(BAC18.A,2)} ${u2}`,false,'C’est la valeur de <i>a</i> à <i>v</i> = 0 : ici la vitesse vaut 0,126.','De quelle vitesse dépend <i>a</i><sub>3</sub> ?'],
    [`${n(BAC18.B*BAC18.v3,2)} ${u2}`,false,'Il manque le terme constant : <i>a</i> = 9,26 − 18,52 <i>v</i>.','Écris l’équation numérique en entier.']])}},
{cle:'bac18-v',beat:6,scene:'note',tag:'PC 2018 · session normale',set:{c:'pc18b',n:0},sujet:'calculer v₄ avec le pas du tableau',
  text:['Le pas de calcul se lit dans le tableau.',{t:'<i>v</i><sub>4</sub> = ?',fort:true}],
  verifie:{reveal:[{p:{n:1},d:700}],...VF([
    [`${n(BAC18.v4,3)} ${u1}`,true,'Oui : 0,126 + 6,93 × 0,005.'],
    [`${n(BAC18.v3+BAC18.a3,2)} ${u1}`,false,'Il manque Δ<i>t</i>, ici 0,005 s.','Que multiplie-t-on par <i>a</i><sub>3</sub> ?'],
    [`${n(BAC18.a3*BAC18.dt,3)} ${u1}`,false,'C’est la vitesse gagnée : ajoute-la à 0,126.','La vitesse repart-elle de zéro ?']]),
    apres:{html:`<p class="small">Le pas : ${n(BAC18.dt,3)} s. La ligne suivante, ${n(BAC18.v5,3)}, confirme.</p>`}}},
{cle:'bac23-euler',beat:6,scene:'note',tag:'PC 2023 · session normale',set:{c:'pc23e'},sujet:'Euler à l’envers',
  text:[`Balle de 80 g, axe vers le haut. Dès qu’elle repasse par O, un frottement agit : <i>f⃗</i> = −λ<i>v⃗</i>. L’équation : d<i>v<sub>z</sub></i>/d<i>t</i> = −<i>g</i> − <i>v<sub>z</sub></i>/τ, avec τ = <i>m</i>/λ = ${n(BAC23.tau,3)} s.`,`« l’accélération du mouvement à l’instant t<sub>i−1</sub> est a<sub>i−1</sub> = 5 m.s⁻² »`,{t:'<i>v<sub>z</sub></i>(t<sub>i−1</sub>) = ?',fort:true}],
  verifie:{...VF([
    [`−${n(-BAC23.vavant,0)} ${u1}`,true,'Oui : <i>v<sub>z</sub></i> = −(<i>a</i> + <i>g</i>) τ.'],
    [`−${n(BAC23.a*BAC23.tau,1)} ${u1}`,false,'<i>g</i> est resté de côté : <i>a</i> = −<i>g</i> − <i>v<sub>z</sub></i>/τ.','Reporte les deux termes de droite de l’équation.'],
    [`+${n(-BAC23.vavant,0)} ${u1}`,false,'La balle descend : sa vitesse algébrique, axe vers le haut, est négative.','L’axe est vers le haut et la balle descend : quel signe ?']]),
    apres:{html:`<p class="small">Puis <i>v<sub>z</sub></i>(t<sub>i</sub>) = ${n(BAC23.vavant,0)} + ${BAC23.a} × ${n(BAC23.dt,3)} = ${n(BAC23.vapres,2)} ${u1}. La vitesse limite vaut ${n(BAC23.vl,1)} ${u1} : la balle ralentit.</p>`}}},
{cle:'bac-redige',beat:6,scene:'note',tag:'PC 2022 · session normale',set:{c:'pc22'},
  text:['Une question neuve, à rédiger sur ta feuille. Sujet PC 2022.','« Trouver l’expression de la masse volumique ρ<sub>r</sub> de l’huile de ricin en fonction de τ, g, ρ<sub>a</sub> et V<sub>ℓ</sub>. Calculer sa valeur. »'],
  redige:{sur:0.75,consigne:'Prends une feuille. Écris l’expression littérale d’abord, puis la valeur. Ensuite, on compare.',
    indices:['Que vaut d<i>v</i>/d<i>t</i> quand la vitesse ne change plus ? Reporte-le dans l’équation.','Isole ρ<sub>r</sub> : passe le 1 de l’autre côté, puis multiplie par ρ<sub>a</sub>.'],
    lignes:[
      {t:'J’ai écrit qu’en régime permanent d<i>v</i>/d<i>t</i> = 0 : <i>V</i><sub>ℓ</sub>/τ = <i>g</i>(1 − ρ<sub>r</sub>/ρ<sub>a</sub>).',p:0.25},
      {t:'J’ai l’expression littérale : <span style="white-space:nowrap">ρ<sub>r</sub> = ρ<sub>a</sub> (1 − <i>V</i><sub>ℓ</sub>/(<i>g</i> τ))</span>.',p:0.25},
      {t:`J’ai la valeur avec son unité : <span style="white-space:nowrap">ρ<sub>r</sub> ≈ ${n(BAC22.rhoR,0)} kg·m<sup>−3</sup></span> (ou 0,94 g·cm<sup>−3</sup>).`,p:0.25}],
    note:'Le sujet compte 0,75 point ; le partage ligne par ligne est le nôtre. Une autre méthode juste compte aussi.'}},

/* ===== 7. bilan ===== */
{cle:'retour',beat:7,scene:'pluie',set:{h:NUAGE_2,num:0,u:0},sujet:'la goutte à deux altitudes',
  text:['Reviens à la pluie : la même goutte part maintenant de 3000 m au lieu de 1500 m.',{t:'Au sol, sa vitesse est…',fort:true}],
  verifie:{reveal:[{p:{u:1},d:2400}],...VF([
    ['presque la même',true,'Oui : elle a atteint sa vitesse limite bien avant le sol.'],
    ['deux fois plus grande',false,'La vitesse ne croît plus : le frottement équilibre le poids.','Que devient la vitesse de la goutte après un long temps de chute ?'],
    ['1,4 fois plus grande',false,'C’est la formule de la chute libre, sans air. Ici l’air compte.','La formule √(2 <i>g h</i>) suppose quoi sur les forces ?']]),
    apres:{html:'<p class="small"><b>La pluie ne gagne plus de vitesse : son poids est déjà payé par l’air.</b></p>'}}},
{cle:'fin',beat:7,scene:'end',set:{n:0},seq:[{p:{n:7},d:2400,w:200}],
  text:()=>svt()?['Fin de la partie sans air. Trois idées à garder, et tes résultats.','La goutte de pluie : dans l’air, le frottement grandit avec la vitesse jusqu’à équilibrer son poids. Elle tombe alors à vitesse presque constante.']:['Fin de la leçon. Sept idées à garder, et tes résultats.'],html:()=>profileHTML()},
];

/* ---------- les vecteurs du panneau, composés par KaTeX ---------- */
// un nombre et son unité ne se séparent pas en fin de ligne
const insec=s=>s.replace(/(\d) (?=(?:m|s|g|kg|km\/h)(?![\p{L}])|m·)/gu,'$1\u00a0');
// une égalité ne se coupe pas : espaces dans un symbole composé (m g) et autour des opérateurs, barre de fraction, numéro « 1-2-1 »
const souder=s=>s.replace(/<i>([^<]{1,9})<\/i>/g,(m,x)=>`<i>${x.replace(/ /g,'\u00a0')}</i>`).replace(/ ([=+−×]) /g,'\u00a0$1\u00a0')
  .replace(/(<\/(?:i|sub)>|[mgkaτλμρ)])\/(?=<i>|[mgkτλμρ])/g,'$1/\u2060').replace(/(\d)-(?=\d)/g,'$1\u2011');
// le libellé d'une option reste sans gluon : le catalogue des erreurs le compare tel quel
const vec=(s,libelle)=>typeof s==='string'?(libelle===true?insec(s):souder(insec(s))).replace(/<i>([A-Za-z])⃗<\/i>(?:<sub>([^<]*)<\/sub>)?/g,(m,l,ind)=>`<span class="m" data-tex="\\vec{${l}}${ind?`_{${ind}}`:''}">${l}⃗${ind?`<sub>${ind}</sub>`:''}</span>`):s;
const vecP=P=>{if(!P)return;P.opts.forEach(o=>{o.t=vec(o.t,true);o.fb=vec(o.fb);o.indice=vec(o.indice);});if(P.apres&&P.apres.html)P.apres.html=vec(P.apres.html);if(P.jumelle){P.jumelle.text=vec(P.jumelle.text);vecP(P.jumelle);}};
STEPS.forEach(st=>{
  const T=st.text;
  if(typeof T==='function')st.text=()=>[].concat(T()).map(x=>typeof x==='string'?vec(x):{...x,t:vec(x.t)});
  else st.text=[].concat(T).map(x=>typeof x==='string'?vec(x):{...x,t:vec(x.t)});
  vecP(st.pari);vecP(st.verifie);
});

/* ---------- les gestes ---------- */
let geste=null;
S.t={};S.trace=null;S.regle=null;
STEPS.forEach(st=>{
  if(st.ctl==='trace')st.need=()=>!!S.trace;
  if(st.ctl==='lacher')st.need=()=>(S.t.lacher||0)>=T_COURBE-1e-6;
  if(st.ctl==='reglages')st.need=()=>!!(S.regle&&S.regle.ok);
});
const FORMES=[['Une droite qui monte',u=>0.96*u],['Monte de plus en plus vite',u=>0.96*u*u],['Monte, puis se couche',u=>0.8*(1-Math.exp(-6*u))]];
const prendre=st=>{ctx.stop();const sc=scenes[st.scene];Object.assign(sc.p,st.pre);return sc;};
const CTL={
  trace:{html:()=>`<p class="ctl-note" id="trfb" aria-live="polite">${S.trace?'C’est ta courbe. Tu peux la retracer, ou passer à la suite.':'Ou choisis une forme\u00a0:'}</p><div class="ctl-btns formes">${FORMES.map(([nm],i)=>`<button type="button" class="ctl-btn alt" data-f="${i}">${nm}</button>`).join('')}<button type="button" class="ctl-btn alt" id="efface" hidden disabled>Effacer</button></div><p class="small">Programme PC et SM seulement, hors examen SVT (pour aller plus loin). <button type="button" class="cv-saut" data-aller="fin">Série SVT : passer à la fin →</button></p>`,
    init(st){const sc=scenes.courbe,z=sc.zone,fb=$('#trfb'),ef=$('#efface');z.style.pointerEvents='all';
      const T=traceur({zone:z,depart:0,vers:e=>{const q=ctx.svgPt(e);return {u:(q.x-160)/770,v:(590-q.y)/430};},
        surTrace(v,c){ctx.stop();Object.assign(sc.p,st.pre);sc.vals=v;ef.hidden=ef.disabled=c<.05;if(c<.97)S.trace=null;sc.render();},
        surFin(v,c){const der=v.reduce((a,x,i)=>x!=null?i:a,0),deb=v.findIndex((x,i)=>i>0&&x!=null);
          if(c>.55&&der>=v.length*.8&&deb<=v.length*.12){for(let i=1;i<deb;i++)v[i]=v[deb]*i/deb;for(let i=0,d=0;i<v.length;i++){if(v[i]==null)v[i]=d;d=v[i];}S.trace=[...v];fb.textContent='C’est ta courbe. Tu peux la retracer, ou passer à la suite.';ctx.memoriser();}
          else fb.textContent='Pars du point en bas à gauche et va jusqu’au bout, à droite. Ou choisis une forme\u00a0:';
          sc.render();ctx.majNav();}});
      if(S.trace){S.trace.forEach((x,i)=>{T.vals[i]=x;});ef.hidden=ef.disabled=false;}sc.vals=T.vals;sc.render();
      ef.addEventListener('click',()=>{T.effacer();S.trace=null;fb.textContent='Ou choisis une forme\u00a0:';ctx.memoriser();ctx.majNav();root.querySelector('[data-f]').focus();});
      root.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{T.poser(FORMES[+b.dataset.f][1]);}));
      geste={stop(){T.demonter();z.style.pointerEvents='';}};}},
  lacher:{html:()=>`<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>Tiens : la bille tombe</span></button><button type="button" class="ctl-btn alt" id="dun">Voir la chute d’un coup</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st){const sc=scenes.chute,b=$('#tenir'),d=$('#dun'),fb=$('#tfb');sc.vals=S.trace;
      const pose=t=>{S.t.lacher=t;sc.p.t=st.base.t=st.pre.t=t;sc.render();};
      const sync=tenu=>{const t=S.t.lacher||0,fini=t>=T_COURBE-1e-6;b.disabled=fini&&!tenu;b.firstElementChild.textContent=fini?(tenu?'Relâche':'C’est fait'):'Tiens : la bille tombe';d.hidden=d.disabled=fini&&!tenu;
        fb.innerHTML=ctx.ty(fini?'La courbe monte vite, puis se couche : la vitesse ne change presque plus. Compare avec la tienne.':t>0?`Date : ${n(t,2)} s. Tiens encore.`:'');ctx.majNav();};
      pose(S.t.lacher||0);sync();
      geste=tenir(b,{RM,bref:2400,
        debut(){prendre(st);sc.p.t=S.t.lacher||0;},
        image(ms){pose(Math.min(T_COURBE,(S.t.lacher||0)+ms*0.0004));return S.t.lacher<T_COURBE;},
        fin(){sync(true);ctx.memoriser();},
        lache(){sync();const nx=$('#next');if(b.disabled&&nx&&!nx.disabled){nx.focus({preventScroll:true});ctx.voir(b,fb);}}});
      d.addEventListener('click',()=>{prendre(st);pose(T_COURBE);ctx.memoriser();sync();const nx=$('#next');if(nx&&!nx.disabled)nx.focus({preventScroll:true});});}},
  reglages:{html:()=>{const r=S.regle||{m:BILLE.m,k:BILLE.k};return `<div class="ctl cv-cur"><label><span>Masse <i>m</i></span><input id="sl-m" type="range" min="20" max="100" step="5" value="${Math.round(r.m*1000)}"><output id="so-m" for="sl-m"></output></label><label><span>Coefficient <i>k</i></span><input id="sl-k" type="range" min="0.05" max="0.5" step="0.025" value="${r.k}"><output id="so-k" for="sl-k"></output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="rg-voir">Montre-moi la solution</button></div><p class="ctl-note" id="rg-note" aria-live="polite"></p>`;},
    init(st){const sc=scenes.courbe,m=$('#sl-m'),k=$('#sl-k'),note=$('#rg-note');
      const maj=(touche)=>{const vm=+m.value/1000,vk=+k.value,o={m:vm,k:vk},v=limite(o);
        $('#so-m').textContent=`${m.value} g`;$('#so-k').textContent=`${n(vk,3)} kg·s⁻¹`;
        ctx.stop();Object.assign(sc.p,st.pre,{m:vm,k:vk});st.base.m=st.pre.m=vm;st.base.k=st.pre.k=vk;sc.render();
        if(!touche&&!S.regle){note.textContent='';return;}
        const cible=Math.abs(v-4)<0.01,ok=cible&&Math.abs(vm-BILLE.m)<1e-9;S.regle={m:vm,k:vk,ok:ok||!!(S.regle&&S.regle.ok)};
        note.innerHTML=ctx.ty(ok?`Défi réussi : avec 50 g, il faut <i>k</i> = ${n(vk,3)} kg·s<sup>−1</sup>. Regarde τ : il a doublé aussi.`
          :cible?'Tu as 4,0 m·s<sup>−1</sup>, mais la masse a changé. Remets 50 g et cherche avec <i>k</i>.':S.regle.ok?'Le défi est relevé. Continue à essayer si tu veux.':'Cherche la valeur de <i>k</i>.');
        if(touche)ctx.memoriser();ctx.majNav();};
      m.addEventListener('input',()=>maj(true));k.addEventListener('input',()=>maj(true));maj(false);
      $('#rg-voir').addEventListener('click',()=>{m.value=Math.round(BILLE.m*1000);k.value=0.125;maj(true);});}},
};

/* ---------- les mots ---------- */
const mots={
  chute:{t:'chute libre',d:'Le mouvement d’un corps soumis à son seul poids. Il peut monter, descendre, ou être au sommet.'},
  fluide:{t:'fluide',d:'Un liquide ou un gaz : l’eau, l’huile, l’air.'},
  frottement:{t:'frottement fluide',d:'La force qu’un fluide exerce sur un corps qui le traverse : opposée à la vitesse, et d’autant plus grande que la vitesse est grande.'},
  vlim:{t:'vitesse limite',d:'La vitesse constante vers laquelle tend le corps : le frottement (et la poussée d’Archimède) équilibrent alors le poids.'},
  taucar:{t:'temps caractéristique',d:'Une durée τ qui dit à quelle vitesse le régime permanent s’installe. On la lit avec la tangente à l’origine.'},
  archimede:{t:'poussée d’Archimède',d:'Une force verticale vers le haut qu’exerce un fluide sur un corps plongé ; son intensité vaut le poids du fluide déplacé.'},
};

/* ---------- la fin ---------- */
const bet=k=>{const st=STEPS.find(s=>s.cle===k),j=S.first[k];return (!st||j==null)?null:!!st.pari.opts[j].vrai;};
function profileHTML(){
  let {phrase}=ctx.bilan();
  // en SVT, le reste de la leçon n'est pas au programme : on ne le compte pas comme « pas encore fait »
  if(svt())phrase=phrase.replace(/ \(\d+ pas encore faites?\)/,'').replace(/aux \d+ questions de cette leçon/,'aux questions de cette partie');
  const P=svt()?[[ctx.juste('definition'),'la chute libre vaut aussi en montant','les exercices sans air'],[ctx.juste('ed-libre'),'la composante du poids suit l’axe','les exercices sans air'],[ctx.juste('axe-bas'),'les signes suivent l’axe','les exercices sans air']]:[[ctx.juste('rappel'),'une vitesse limite se calcule avec m en kilogrammes','l’exercice 3'],[ctx.juste('euler-a'),'a se recalcule à chaque ligne d’Euler','l’exercice 6'],[ctx.juste('bac24-rho'),'le « 1 − » d’Archimède','l’exercice 5'],[ctx.juste('axe-bas'),'les signes suivent l’axe','l’exercice 4']];
  const rows=P.map(([ok,t,ex])=>`<li class="${ok===true?'ok':ok===false?'ko':''}">${ok===true?'✓':ok===false?'✗':'·'} ${t}${ok===false?` : refais ${ex}`:''}</li>`).join('');
  const bets=[];const a=bet('apollo-pari');if(a!=null)bets.push(a?'tu savais que la masse ne change rien sans air':'sans air, la masse ne change rien, contrairement à ton pari');
  const g=bet('pluie-pari');if(g!=null)bets.push(g?'tu avais vu juste pour la goutte':'la goutte ne gagne plus de vitesse, contrairement à ton pari');
  return `<p class="res">${phrase}</p><a class="lien-exos" href="/pilote/chute-verticale/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="retenir">${rows}</ul>${bets.length?`<p class="small">Tes paris : ${bets.join(' ; ')}.</p>`:''}</details>`;
}

const surSaut=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');if(!b||!root.contains(b))return;S.svt=true;ctx.memoriser();const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0){e.preventDefault();ctx.aller(i);}};
root.addEventListener('click',surSaut);

return {BEATS,STEPS,CTL,mots,autrement:AUTREMENT,profileHTML,
  etat:()=>({svt:S.svt,t:S.t,trace:S.trace&&S.trace.map(x=>Math.round(x*1000)/1000),regle:S.regle}),
  retablir(o){S.svt=!!o.svt;S.t=o.t||{};S.trace=Array.isArray(o.trace)&&o.trace.length>9?o.trace:null;S.regle=o.regle||null;scenes.courbe.vals=S.trace;},
  reset(){S.svt=false;S.t={};S.trace=null;S.regle=null;scenes.courbe.vals=null;},
  plain:s=>s.replace(/τ/g,' tau ').replace(/ρ/g,' rho ').replace(/λ/g,' lambda ').replace(/μ/g,' mu ').replace(/Δ/g,' delta ').replace(/ℓ/g,' limite '),
  quitter(){if(geste){geste.stop();geste=null;}scenes.chute.vals=null;},
  demonter(){if(geste)geste.stop();root.removeEventListener('click',surSaut);}};
});
}
