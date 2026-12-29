/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Lois et groupes » (format v3) : loi interne, neutre, symétrique, groupe, sous-groupe, homomorphisme, et la rédaction
 * d'une preuve. Plan d'auteur : docs/refonte/specs/structures-groupes.md ; règles : docs/refonte/07-regles-du-format.md.
 * Réservée aux filières SM.
 *
 * Dix parties, 48 étapes : l'énigme (un matelas a quatre positions : un geste répété les montre-t-il toutes ?), ce qu'il faut
 * savoir, composer (la table, et la réponse à l'énigme), une loi et ses propriétés, le groupe, le sous-groupe, la même table
 * déguisée (l'horloge, puis l'homomorphisme), au bac (2024 rattrapage, commenté), à toi (2020 normale, puis 2024 normale sur
 * papier), et le bilan.
 *
 * Les scènes vivent dans structures-groupes-scenes-{a,b}.js ; les nombres et les lignes des copies dans
 * structures-groupes-outils.js, qui refait chaque calcul en fractions exactes et refuse de se charger si l'un d'eux est faux.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./structures-groupes-autrement";
import * as T from "./structures-groupes-outils";
import { scenesA } from "./structures-groupes-scenes-a";
import { scenesB } from "./structures-groupes-scenes-b";
import { lireNombre, proche } from "./exercices/nombre";

const { M, avant, tout, qs, LOI, SYM1 } = T;

export function monterPilote(root) {
return monterLecon(root, ctx => {
const {scenes,S:ST}=ctx;
const $=ctx.$;
const O0=T.outilsScene(ctx);
const {ty}=O0;
// un texte de scène : sa taille en clair, et « ~ » pour l'étoile de ℝ* (voir COPIES)
// une lettre italique penche sur ce qui la suit : une espace fine avant un prime ou une espace
const aere=s=>String(s).replace(/\*([^\s*][^*]*)\*(?=[ ′])/g,'*$1*\u200a');
const setFx=(t,s)=>{const a=t.__s;O0.setFx(t,aere(s));if(t.__s!==a)t.querySelectorAll('tspan').forEach(x=>{if(x.textContent.includes('~'))x.textContent=x.textContent.replace(/~/g,'*');});};
const tx=(g,x,y,s,taille,cls,ancre)=>{const t=O0.fx(g,x,y,'',cls,ancre);t.__fs=taille;t.setAttribute('font-size',taille);setFx(t,s);return t;};
const titre=(g,a,b)=>{const A=O0.titre(g,'','');const set=(u,v)=>{setFx(A.T,u||'');setFx(A.S,v||'');};set(a,b);return {...A,set};};
const O={...O0,setFx,tx,titre};

/* ---------- petits morceaux de texte ---------- */
const NW=s=>`<span class="nw">${s}</span>`;
const Mn=(t,a)=>NW(M(t,a));
const X='<i>x</i>', Y='<i>y</i>', Z='<i>z</i>', A='<i>a</i>', B='<i>b</i>', EN='<i>e</i>', K='<i>K</i>', H='<i>H</i>', I='<i>i</i>', GX='<i>X</i>', GY='<i>Y</i>';
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const R3='ℝ − {3}';
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF=t=>({opts:t.map(([x,ok,fb,indice])=>ok?{t:x,ok:true,fb}:{t:x,fb,indice})});
// un pari de prédiction : [texte, retour, vrai ?]
const BET=t=>({opts:t.map(([x,fb,j])=>({t:x,fb,vrai:!!j}))});
// une copie : ses lignes jusqu'à la ligne attendue, puis tout
const CO=(c,n=avant(c))=>({c,n,rv:0});
// l'énoncé et la saisie remplissent le panneau : la scène, plus basse, se cadre sur la copie
const CADRE=c=>[0,40,1000,T.dispo(c).bas-10];
const FINI=c=>[{p:{rv:1},d:700},{p:{n:tout(c)},d:900}];

const QUIZ={tag:'Une copie',big:['« ℕ est stable pour + et contient 0,','donc ℕ est un sous-groupe de (ℤ, +). »'],r:['le symétrique de 1 est −1, et −1 n’est pas dans ℕ','stable et avec un neutre : il manque les symétriques']};
const FIN=[
  ['Une loi interne ne fait jamais sortir.','Une partie est stable si le résultat y reste.'],
  ['Le neutre et le symétrique, des deux côtés.','On les trouve en résolvant une équation.'],
  ['Un groupe : on a le droit de simplifier.','Mais pas d’échanger l’ordre.'],
  ['Un sous-groupe tient en une ligne.','*H* non vide, et *x* * *y*′ dans *H*.'],
  ['Un homomorphisme emporte la structure.','(φ(*A*), T) est un groupe, de neutre φ(*e*).']];
scenesA(ctx,O);
scenesB(ctx,O,QUIZ,FIN);

/* ---------- le script ---------- */
const BEATS=[
  {name:'L’énigme',court:'Énigme'},{name:'Ce qu’il faut savoir',court:'Savoir'},{name:'Composer',court:'Composer'},{name:'Une loi et ses propriétés',court:'Loi'},{name:'Le groupe',court:'Groupe'},{name:'Un groupe dans un groupe',court:'Dedans'},{name:'La même table, déguisée',court:'Image'},{name:'Au bac',court:'Au bac'},{name:'À toi',court:'À toi'},{name:'Bilan',court:'Bilan'}
];
const P1='tourner à plat', P2='basculer sur le côté', P3='basculer de la tête aux pieds';

const STEPS=[

/* ===== 0. l'énigme ===== */
{cle:'matelas',beat:0,scene:'matelas',d:1,set:{suite:'',u:0,mini:1,lo:0,ti:'Un matelas, quatre positions',su:'deux faces, deux bouts'},ctl:'gestes',need:()=>ST.gestes.length>=2,needLabel:'Essaie deux gestes',etats:[{p:{suite:'TT',u:2}},{p:{suite:'C',u:.5}}],sujet:'répéter un geste',
  text:['Pour user un matelas également, on change sa position. Il y en a quatre : deux faces, deux bouts.',{t:'Répète un même geste, deux fois ou plus. Fais-le avec deux gestes.',fort:true}]},
{cle:'matelas-pari',beat:0,scene:'matelas',set:{suite:'TT',u:2,mini:1,lo:0,ti:'Un matelas, quatre positions',su:'deux faces, deux bouts'},sujet:'combien de positions au plus',
  text:['Chacun de ces gestes, répété, ne montre que deux positions.','Invente maintenant un geste : plusieurs de ces trois gestes, enchaînés. Puis répète-le, toujours le même.',{t:'Combien de positions verras-tu, au plus ?',fort:true}],
  pari:{...BET([
    ['deux','Tu paries qu’enchaîner ne change rien. Garde ton pari : une table va le dire.',1],
    ['trois','Tu paries qu’un geste composé fait un peu mieux. Garde ton pari : une table va le dire.'],
    ['quatre','Tu paries qu’un bon enchaînement montre tout. Garde ton pari : une table va le dire.']]),tranche:'enigme',
    apres:{html:'On ne va pas essayer tous les enchaînements : il y en a une infinité. On va <b>calculer</b> avec les gestes.'}}},

/* ===== 1. ce qu'il faut savoir ===== */
{cle:'sav-test',beat:1,scene:'copie',set:CO('test'),ctl:'saut',sujet:'réfuter un « pour tous »',
  text:['D’abord un petit test. Réussi du premier coup, il te permet de passer le rappel qui suit.',`Une affirmation est fausse : « ${NW(`${X} − ${Y} = ${Y} − ${X}`)}, pour tous réels ${X} et ${Y} ».`,{t:'Que faut-il écrire pour le prouver ?',fort:true}],
  verifie:{...VF([
    ['un couple où l’égalité est fausse',true,'Oui : « pour tous » tombe dès qu’un seul couple échoue. On l’appelle un contre-exemple.'],
    ['plusieurs couples où elle est fausse',false,'Un seul couple suffit déjà : l’affirmation parlait de tous les couples.','L’affirmation dit « pour tous ». Combien d’échecs faut-il pour qu’elle soit fausse ?'],
    ['un calcul avec des lettres',false,'Des lettres servent à prouver que c’est vrai pour tous. Pour prouver que c’est faux, un couple de nombres suffit, et c’est plus court.','On veut montrer un échec. Est-ce qu’on le montre avec des lettres ou avec des nombres ?']]),
    reveal:FINI('test')}},
{cle:'sav-rappel',beat:1,scene:'copie',set:CO('savoir',0),seq:[{p:{n:1},d:700,w:200},{p:{n:2},d:700,w:500},{p:{n:3},d:700,w:500}],
  text:['Trois rappels serviront dans la leçon.',{t:'« Pour tous » se prouve avec des lettres, et se réfute avec un seul exemple.',a:0},{t:`Les puissances de 2 : ${NW(`${sup(2,'<i>n</i>')} × ${sup(2,'<i>m</i>')} = ${sup(2,'<i>n</i> + <i>m</i>')}`)}.`,a:1},{t:'Une [[bijection|bijection]] : chaque élément d’arrivée a un seul antécédent.',a:2}]},

/* ===== 2. composer ===== */
{cle:'composer',beat:2,scene:'matelas',d:1,set:{suite:'CP',u:0,mini:0,lg:'C puis P : un seul geste ?',lo:1,ti:'Deux gestes à la suite',su:'d’abord sur le côté, puis à plat'},sujet:'composer deux gestes',
  text:[`Donnons un nom à chaque geste. P : ${P1}. C : ${P2}. T : ${P3}. N : ne rien faire.`,{t:'Tu fais C, puis P. Quel geste seul donne la même position ?',fort:true}],
  pari:{...VF([
    ['C',false,'C change la face, mais pas le bout. P a changé le bout ensuite.','Après C puis P, la face a-t-elle changé ? Et le bout ?'],
    ['T',true,'Oui : la face a changé avec C, le bout a changé avec P. T change les deux d’un coup.'],
    ['P',false,'P change le bout, mais pas la face. C avait déjà changé la face.','Après C puis P, la face a-t-elle changé ? Et le bout ?']]),
    reveal:[{p:{lo:0},d:200},{p:{u:1},d:1300},{p:{u:2},d:1300},{p:{lg:'C puis P = T',lo:1},d:500}],
    apres:{html:'Deux gestes à la suite font encore un geste : on dit qu’on les <b>compose</b>. On note le premier à gauche.'}}},
{cle:'remplir',beat:2,scene:'tables',d:1,set:{a:'M',b:'',bo:0,vide:'13,23,31,32,33',sel:'13',dg:0,cl:0,lg:'P puis T',lo:1,ti:'La table des gestes',su:'le premier geste à gauche, le second en haut'},ctl:'cases',need:()=>ST.cases>=3,needLabel:'Remplis les trois cases',etats:[{p:{vide:'',sel:'',lg:'la table est complète'}}],sujet:'remplir une table',
  text:['Voici tous les enchaînements de deux gestes. Le premier geste se lit à gauche, le second en haut.',{t:'Remplis les cases demandées.',fort:true}]},
{cle:'enigme',beat:2,scene:'tables',d:1,set:{a:'M',b:'',bo:0,vide:'',sel:'',dg:0,cl:0,lg:'',lo:0,ti:'La table des gestes',su:'le premier geste à gauche, le second en haut'},sujet:'un enchaînement de gestes',
  text:['Retour à l’énigme. Prends un enchaînement aussi long que tu veux, par exemple C, P, P, T, C.',{t:'Avec quoi est-il toujours égal ?',fort:true}],
  pari:{...VF([
    ['l’un des quatre gestes N, P, C, T',true,'Oui : la table remplace les deux premiers gestes par un seul, puis on recommence jusqu’à n’en garder qu’un.'],
    ['un geste nouveau, si l’enchaînement est long',false,'Remplace les deux premiers gestes par un seul, grâce à la table. Puis recommence : tu ne sors jamais de N, P, C, T.','Regarde les seize cases. Y vois-tu autre chose que N, P, C, T ?'],
    ['le geste N, si l’enchaînement est long',false,'Un enchaînement long peut finir ailleurs : C, puis P, puis N donne T.','Calcule C, puis P, puis N avec la table.']]),
    reveal:[{p:{dg:1},d:700},{p:{lg:'sur la diagonale : toujours N',lo:1},d:600}],
    apres:{html:'Ton geste inventé est donc N, P, C ou T. Et la diagonale dit qu’en le faisant deux fois, on revient au départ. <b>Deux positions au plus : aucun geste répété ne montre les quatre.</b>'}}},
{cle:'interne',beat:2,scene:'copie',d:1,set:CO('interne'),sujet:'une loi interne',
  text:['Composer deux gestes ne t’a jamais fait sortir de la table. On dit que la loi est [[loi-interne|interne]].','L’addition, elle, dépend de l’ensemble où tu la fais.',{t:'Sur quel ensemble l’addition est-elle interne ?',fort:true}],
  pari:{...VF([
    ['les entiers pairs',true,'Oui : la somme de deux nombres pairs est toujours paire. Les lettres le prouvent.'],
    ['les entiers impairs',false,'1 et 3 sont impairs, mais 1 + 3 = 4 ne l’est pas : on est sorti de l’ensemble.','Ajoute deux nombres impairs. Le résultat est-il impair ?'],
    ['les nombres premiers',false,'2 et 7 sont premiers, mais 2 + 7 = 9 = 3 × 3 ne l’est pas : on est sorti.','Essaie 2 + 7. Le résultat est-il premier ?']]),
    reveal:[{p:{n:4},d:1500}],
    apres:{html:`Une loi * est <b>interne</b> dans un ensemble quand ${NW(`${X} * ${Y}`)} reste dans l’ensemble, pour tous ${X} et ${Y} de cet ensemble.`}}},

/* ===== 3. une loi, ses propriétés ===== */
{cle:'stable',beat:3,scene:'copie',d:1,set:CO('stable'),sujet:'une partie stable',
  text:[`Voici la loi de la leçon : ${NW(`${X} * ${Y} = ${X}${Y} − 3${X} − 3${Y} + 12`)}. Fait-elle sortir de ${NW(R3)} ? Il faudrait que ${NW(`${X} * ${Y}`)} vaille 3.`],
  deriv:[{tex:String.raw`x*y-3=xy-3x-3y+9`,alt:`${X} * ${Y} − 3 = ${X}${Y} − 3${X} − 3${Y} + 9`,r:'On retranche 3 aux deux membres.'},
    {tex:String.raw`x*y-3=(x-3)(y-3)`,alt:`${X} * ${Y} − 3 = (${X} − 3)(${Y} − 3)`,r:'On factorise. Garde cette forme : elle servira.'}],
  pari:{label:'Pourquoi ce produit n’est-il jamais nul ?',...VF([
    [`car ${NW(`${X} ≠ 3`)} et ${NW(`${Y} ≠ 3`)}`,true,`Oui : ${X} et ${Y} sont pris dans ${NW(R3)}, donc aucun des deux facteurs n’est nul.`],
    [`car ${NW(`${X} ≠ 0`)} et ${NW(`${Y} ≠ 0`)}`,false,`0 est dans ${NW(R3)} : rien n’interdit ${NW(`${X} = 0`)}. Ce sont ${NW(`${X} − 3`)} et ${NW(`${Y} − 3`)} qui comptent.`,`Quand le facteur ${NW(`${X} − 3`)} est-il nul ?`],
    [`car ${X} et ${Y} sont différents`,false,`Rien n’interdit de prendre ${NW(`${X} = ${Y}`)}. La condition porte sur chacun des deux.`,`Quand le facteur ${NW(`${X} − 3`)} est-il nul ?`]]),
    reveal:FINI('stable'),
    apres:{html:`On dit que ${NW(R3)} est une [[stable|partie stable]] pour la loi *. Pour le prouver : deux éléments quelconques, le calcul, puis <b>la condition qui définit la partie</b>.`}}},
{cle:'moyenne',beat:3,scene:'copie',d:1,set:CO('moyenne'),sujet:'commutative ou associative',
  text:[`Prends la loi « moyenne » sur ℝ : ${NW(`${X} m ${Y} = (${X} + ${Y})/2`)}.`,`[[commutative|Commutative]] : ${NW(`${X} m ${Y} = ${Y} m ${X}`)}, pour tous ${X} et ${Y}. [[associative|Associative]] : ${NW(`(${X} m ${Y}) m ${Z} = ${X} m (${Y} m ${Z})`)}.`,{t:'Essaie avec 0, 0 et 4. Alors la moyenne est…',fort:true}],
  pari:{...VF([
    ['commutative, mais pas associative',true,'Oui : l’ordre ne compte pas, mais la place des parenthèses compte. On trouve 2 d’un côté, 1 de l’autre.'],
    ['associative, mais pas commutative',false,'Tu as échangé les deux mots. Commutative : échanger les nombres. Associative : déplacer les parenthèses.','Calcule (0 m 0) m 4, puis 0 m (0 m 4). Quel mot parle des parenthèses ?'],
    ['commutative, et aussi associative',false,'L’une n’entraîne pas l’autre : (0 m 0) m 4 = 2, mais 0 m (0 m 4) = 1.','Calcule (0 m 0) m 4, puis 0 m (0 m 4).']]),
    reveal:[{p:{n:4},d:1600}],
    apres:{html:'Deux propriétés différentes, deux vérifications différentes.'}}},
{cle:'quelconque',beat:3,scene:'copie',d:1,set:CO('quelconque',3),sujet:'une preuve avec des lettres',
  text:[`Un élève veut montrer que la loi * de la leçon est associative dans ${NW(R3)}. Il prend 1, 2 et 5. Ses calculs sont justes.`,{t:'Que lui manque-t-il pour une preuve ?',fort:true}],
  pari:{...VF([
    [`le même calcul avec ${X}, ${Y}, ${Z}`,true,'Oui : l’associativité parle de tous les éléments. Trois lettres les représentent tous.'],
    ['le même calcul avec des négatifs',false,'Un exemple de plus reste un exemple : il y a une infinité de cas.','Combien de triplets faudrait-il essayer pour être sûr ?'],
    ['le même calcul avec 2, 1 et 5',false,'Changer l’ordre des nombres teste un autre exemple. Il en reste une infinité.','Combien de triplets faudrait-il essayer pour être sûr ?']]),
    reveal:[{p:{n:5},d:1400}],
    apres:{html:'La forme factorisée rend le calcul court. <b>Un exemple réfute ; il ne prouve pas.</b>'}}},
{cle:'neutre',beat:3,scene:'copie',d:1,set:CO('neutre'),ctl:'calc',etats:[{p:{n:4}}],sujet:'trouver un neutre',
  text:[`Parmi les gestes, N ne change rien : c’est le [[neutre|neutre]]. Pour la loi *, on cherche ${EN} dans ${NW(R3)} tel que ${NW(`${X} * ${EN} = ${EN} * ${X} = ${X}`)}, pour tous les ${X}.`,{t:`Avec ${NW(`${X} * ${Y} = (${X} − 3)(${Y} − 3) + 3`)}, calcule ${EN}.`,fort:true}]},
{cle:'deux-cotes',beat:3,scene:'copie',d:1,set:CO('cotes'),sujet:'un neutre des deux côtés',
  text:[`Sur ℝ, une autre loi : ${NW(`${X} ⊥ ${Y} = ${X} + 2${Y}`)}. Un élève écrit : « ${NW(`${X} ⊥ 0 = ${X}`)} pour tous les ${X}, donc 0 est le neutre. »`,{t:'Que faut-il encore vérifier ?',fort:true}],
  pari:{...VF([
    [`${NW(`0 ⊥ ${X} = ${X}`)}, pour tous les ${X}`,true,`Oui : le neutre doit marcher à gauche aussi. Ici ${NW(`0 ⊥ ${X} = 2${X}`)}, donc 0 n’est pas le neutre.`],
    [`${NW('0 ⊥ 0 = 0')}, le cas de zéro`,false,`Ce cas est déjà dans « pour tous les ${X} » : il ne teste pas l’autre côté.`,`Le neutre se place à droite de ${X}. Où peut-il se placer encore ?`],
    [`${NW(`${X} ⊥ 1 ≠ ${X}`)}, pour tous les ${X}`,false,`Que 1 ne convienne pas ne dit rien sur 0. Il faut regarder 0 de l’autre côté.`,`Le neutre se place à droite de ${X}. Où peut-il se placer encore ?`]]),
    reveal:FINI('cotes'),
    apres:{html:`Si la loi est commutative, un seul côté suffit : <b>dis-le dans ta copie</b>. Sinon, écris les deux.`}}},
{cle:'symetrique',beat:3,scene:'copie',d:1,set:CO('symetrique'),ctl:'calc',etats:[{p:{n:3}}],sujet:'trouver un symétrique',
  text:[`Faire C deux fois ramène à N : C se défait. Le [[symetrique|symétrique]] de ${X}, noté ${X}′, est l’élément qui défait ${X} : ${NW(`${X} * ${X}′ = ${X}′ * ${X} = ${EN}`)}.`,{t:`Pour la loi *, dont le neutre est 4, calcule le symétrique de 5.`,fort:true}]},

/* ===== 4. le groupe ===== */
{cle:'groupe',beat:4,scene:'copie',d:1,set:CO('groupe',4),sujet:'les quatre exigences',
  text:['Une loi interne, associative, un neutre, un symétrique pour chaque élément : c’est un [[groupe|groupe]]. Si la loi est aussi commutative, on dit « groupe commutatif ».',{t:'(ℝ, ×) n’est pas un groupe. Pourquoi ?',fort:true}],
  pari:{...VF([
    ['0 n’a pas de symétrique',true,`Oui : ${NW(`0 × ${Y} = 1`)} est impossible. Une seule exigence qui tombe, et ce n’est plus un groupe.`],
    ['−1 n’a pas de symétrique',false,'−1 en a un : (−1) × (−1) = 1. Il est son propre symétrique.','Par quoi multiplier −1 pour obtenir 1 ? Et 0 ?'],
    ['il n’y a pas de neutre',false,`1 est le neutre : ${NW(`${X} × 1 = 1 × ${X} = ${X}`)} pour tous les réels.`,`Par quoi multiplier ${X} pour retrouver ${X} ?`]]),
    reveal:[{p:{n:5},d:900}],
    apres:{html:'Sans 0, tout va bien : <b>(ℝ*, ×) est un groupe commutatif</b>. (ℝ*<sub>+</sub>, ×), (ℂ*, ×), (ℝ, +), (ℤ, +) et (ℂ, +) aussi. Ce sont des groupes usuels.'}}},
{cle:'simplifier',beat:4,scene:'copie',d:1,set:CO('simplifier'),sujet:'simplifier dans un groupe',
  text:[`Ce qu’on gagne dans un groupe : le droit de simplifier. Montrons que ${NW(`${A} * ${X} = ${A} * ${Y}`)} donne ${NW(`${X} = ${Y}`)}. On compose à gauche par ${A}′.`,{t:'Avec la seule associativité, que devient le membre de gauche ?',fort:true}],
  pari:{...VF([
    [NW(`(${A}′ * ${A}) * ${X}`),true,`Oui : l’associativité déplace les parenthèses, sans changer l’ordre.`],
    [NW(`(${A} * ${A}′) * ${X}`),false,`Tu as échangé ${A}′ et ${A}. Le résultat est vrai, mais ce n’est pas l’associativité : elle garde l’ordre.`,`L’ordre de départ est ${A}′, ${A}, ${X}. L’associativité le garde-t-elle ?`],
    [NW(`(${A}′ * ${X}) * ${A}`),false,`Tu as échangé ${A} et ${X} : c’est permis seulement si la loi est commutative.`,`L’ordre de départ est ${A}′, ${A}, ${X}. L’associativité le garde-t-elle ?`]]),
    reveal:FINI('simplifier'),
    apres:{html:'Retiens-le aussi à l’envers : <b>si on ne peut pas simplifier, ce n’est pas un groupe</b>. Au bac, cela servira.'}}},
{cle:'symetrique-produit',beat:4,scene:'copie',d:1,set:CO('produit'),sujet:'le symétrique d’un composé',
  text:['Le matin, tu mets tes chaussettes, puis tes chaussures. Pense à l’ordre dans lequel tu les enlèves.',{t:`Dans un groupe, quel est le symétrique de ${NW(`${A} * ${B}`)} ?`,fort:true}],
  pari:{...VF([
    [NW(`${B}′ * ${A}′`),true,`Oui : on défait d’abord ce qu’on a fait en dernier.`],
    [NW(`${A}′ * ${B}′`),false,`Dans ${NW(`${A} * ${B} * ${A}′ * ${B}′`)}, ${B} et ${B}′ ne se touchent pas : rien ne se simplifie, sauf si la loi est commutative.`,`Écris ${NW(`${A} * ${B} * …`)} : quel élément placer juste après ${B} pour le défaire ?`],
    [NW(`${B} * ${A}`),false,`L’ordre est bien inversé, mais rien n’est défait : il faut les symétriques.`,`Quel élément, placé juste après ${B}, donne ${EN} ?`]]),
    reveal:[{p:{n:4},d:1600}],
    apres:{html:`${NW(`(${A} * ${B})′ = ${B}′ * ${A}′`)}. Comme pour les chaussures, enlevées avant les chaussettes.`}}},

/* ===== 5. un groupe dans un groupe ===== */
{cle:'sous-groupe',beat:5,scene:'copie',d:1,set:CO('puissances'),sujet:'ce qui manque à un sous-groupe',
  text:[`(ℝ*<sub>+</sub>, ×) est un groupe. Une partie qui est elle-même un groupe, avec la même loi, s’appelle un [[sous-groupe|sous-groupe]].`,{t:`${NW('{1 ; 2 ; 4 ; 8 ; …}')} n’en est pas un. Que lui manque-t-il ?`,fort:true}],
  pari:{...VF([
    ['des symétriques',true,'Oui : le symétrique de 2 est 1/2, et il n’est pas dans la partie.'],
    ['un élément neutre',false,'1 est dans la partie, et c’est le neutre de ×.','Quel est le neutre de × ? Le vois-tu dans la partie ?'],
    ['la stabilité pour ×',false,`${NW(`${sup(2,'<i>n</i>')} × ${sup(2,'<i>m</i>')} = ${sup(2,'<i>n</i> + <i>m</i>')}`)} : le produit reste une puissance de 2 de la partie.`,'Multiplie deux nombres de la partie. En sors-tu ?']]),
    reveal:[{p:{n:3},d:1300}],
    apres:{html:`Pour une partie ${H} d’un groupe, il faut donc trois choses : <b>le neutre, la stabilité, les symétriques</b>.`}}},
{cle:'pourquoi',beat:5,scene:'copie',d:1,set:CO('pourquoi'),sujet:'la propriété caractéristique',
  text:[`${H} est une partie non vide d’un groupe, et tu sais une seule chose : ${NW(`${X} * ${Y}′`)} est dans ${H}, pour tous ${X} et ${Y} de ${H}.`,{t:`Quel choix montre que le neutre est dans ${H} ?`,fort:true}],
  pari:{...VF([
    [NW(`${Y} = ${X}`),true,`Oui : ${H} n’est pas vide, on y prend ${X}. ${NW(`${X} * ${X}′ = ${EN}`)}, donc ${EN} est dans ${H}.`],
    [NW(`${Y} = ${X}′`),false,`Il faudrait déjà savoir que ${X}′ est dans ${H}. Et ${NW(`${X} * (${X}′)′ = ${X} * ${X}`)}, pas ${EN}.`,`On veut que ${NW(`${X} * ${Y}′`)} donne ${EN}. Qui faut-il placer à la place de ${Y} ?`],
    [NW(`${X} = ${EN}`),false,`C’est ce qu’on cherche à prouver : on ne sait pas encore que ${EN} est dans ${H}.`,`Tu ne peux choisir que des éléments dont tu sais qu’ils sont dans ${H}.`]]),
    reveal:FINI('pourquoi'),
    apres:{html:`Une ligne donne donc les trois choses. C’est la <b>propriété caractéristique</b> : ${H} non vide, et ${NW(`${X} * ${Y}′ ∈ ${H}`)} pour tous ${X}, ${Y} de ${H}.`}}},
{cle:'critere',beat:5,scene:'copie',d:1,set:CO('critere'),sujet:'rédiger avec le critère',
  text:[`Une copie entière, maintenant. ${K} est l’ensemble des ${sup(2,'<i>n</i>')}, avec ${NW('<i>n</i> ∈ ℤ')}. Montrons que ${K} est un sous-groupe de (ℝ*<sub>+</sub>, ×).`,{t:'Quelle est la ligne décisive ?',fort:true}],
  pari:{...VF([
    [NW(`${X} × 1/${Y} = ${sup(2,'<i>n</i> − <i>m</i>')}, et <i>n</i> − <i>m</i> ∈ ℤ`),true,`Oui : le calcul, puis l’appartenance. L’exposant est un entier relatif, donc on reste dans ${K}.`],
    [NW(`${X} × ${Y} = ${sup(2,'<i>n</i> + <i>m</i>')}, et <i>n</i> + <i>m</i> ∈ ℤ`),false,`C’est la stabilité seule. Le critère compose ${X} avec le symétrique de ${Y}.`,`Le symétrique de ${Y} pour ×, c’est quoi ?`],
    [NW(`${X} × 1/${Y} = ${sup(2,'<i>n</i> − <i>m</i>')}, et <i>n</i> − <i>m</i> ∈ ℕ`),false,`Avec <i>n</i> = 1 et <i>m</i> = 3, ${NW('<i>n</i> − <i>m</i> = −2')} n’est pas dans ℕ. Il est dans ℤ, et c’est ce qu’il faut.`,'Prends <i>n</i> = 1 et <i>m</i> = 3. Dans quel ensemble est <i>n</i> − <i>m</i> ?']]),
    reveal:FINI('critere'),
    apres:{html:`Quatre lignes : non vide, deux éléments quelconques, ${NW(`${X} * ${Y}′`)} avec sa condition, la conclusion. Montrer séparément le neutre, la stabilité et les symétriques est juste aussi.`}}},
{cle:'heritage',beat:5,scene:'copie',d:1,set:CO('heritage'),sujet:'ce dont un sous-groupe hérite',
  text:[`Dans cette copie, personne n’a vérifié que × est associative dans ${K}.`,{t:'D’où le sait-on ?',fort:true}],
  pari:{...VF([
    [`de ℝ*<sub>+</sub>, qui contient ${K}`,true,`Oui : ce qui est vrai pour tous les éléments du groupe est vrai pour ceux de ${K}.`],
    [`de la stabilité de ${K} pour ×`,false,`La stabilité dit que le produit reste dans ${K}. Elle ne dit rien des parenthèses.`,`L’égalité des parenthèses est déjà vraie dans un ensemble plus grand. Lequel ?`],
    ['de la commutativité de ×',false,'La moyenne était commutative sans être associative : l’une n’entraîne pas l’autre.','L’égalité des parenthèses est déjà vraie dans un ensemble plus grand. Lequel ?']]),
    reveal:[{p:{n:3},d:1200}],
    apres:{html:'De même, <b>un sous-groupe d’un groupe commutatif est commutatif</b>.'}}},
{cle:'rappel',beat:5,scene:'copie',d:1,set:CO('rappel'),sujet:'le neutre d’une loi nouvelle',
  text:[`Sans revenir en arrière. Sur ℝ, la loi ${NW(`${X} * ${Y} = ${X} + ${Y} + 5`)} est commutative.`,{t:'Quel est son neutre ?',fort:true}],
  verifie:{...VF([
    ['0',false,`0 est le neutre de +, pas de cette loi : ${NW(`${X} * 0 = ${X} + 5`)}.`,`Écris ${NW(`${X} * ${EN} = ${X}`)}, puis résous.`],
    ['−5',true,`Oui : ${NW(`${X} + ${EN} + 5 = ${X}`)} donne ${NW(`${EN} = −5`)}.`],
    ['5',false,`${NW(`${X} * 5 = ${X} + 10`)}. Attention au signe en résolvant.`,`Écris ${NW(`${X} * ${EN} = ${X}`)}, puis résous.`]]),
    reveal:[{p:{n:2},d:900}],
    apres:{html:`Le neutre dépend de la loi. On ne le devine pas : on résout ${NW(`${X} * ${EN} = ${X}`)}.`}}},

/* ===== 6. la même table, déguisée ===== */
{cle:'horloge',beat:6,scene:'cadran',d:1,set:{h:3,lg:'',lo:0,ti:'Un cadran à quatre heures',su:'après 3 h, on revient à 0 h'},ctl:'calc',etats:[{p:{h:5,lg:'3 h + 2 h = 1 h',lo:1}}],sujet:'l’addition sur un cadran',
  text:['Un autre groupe, à quatre éléments aussi : les heures de ce cadran, avec l’addition.',{t:'Il est 3 h. Avance de 2 h. Quelle heure est-il ?',fort:true}]},
{cle:'deux-tables',beat:6,scene:'tables',d:1,set:{a:'M',b:'H',bo:1,vide:'',sel:'',dg:0,cl:0,lg:'',lo:0,ti:'Deux tables à quatre éléments',su:'peut-on passer de l’une à l’autre en changeant les noms ?'},sujet:'deux groupes différents',
  text:['Deux groupes, seize cases chacun. Seuls les noms changent, peut-être.','Ajoute 1 h, encore et encore : le cadran montre ses quatre heures.',{t:'Quel geste du matelas pourrait s’appeler 1 h ?',fort:true}],
  pari:{...VF([
    ['P, tourner à plat',false,'P puis P = N : répété, il ne montre que deux positions. 1 h en montre quatre.','Répète P. Combien de positions vois-tu ?'],
    ['C ou T, basculer',false,'C puis C = N, et T puis T = N : deux positions seulement. 1 h en montre quatre.','Répète C, puis T. Combien de positions vois-tu ?'],
    ['aucun des trois gestes',true,'Oui : chacun, répété, revient au départ en deux coups. 1 h en demande quatre.']]),
    reveal:[{p:{cl:1},d:900},{p:{lg:'les teintes ne tombent pas aux mêmes places',lo:1},d:600}],
    apres:{html:'Même nombre d’éléments, mais <b>deux groupes différents</b>. Et l’énigme a sa suite : sur le cadran, un seul geste répété montre tout.'}}},
{cle:'bonne-table',beat:6,scene:'tables',d:1,set:{a:'H',b:'I',bo:0,vide:'',sel:'',dg:0,cl:0,lg:'0 h → 1 ;  1 h → *i* ;  2 h → ? ;  3 h → ?',lo:1,ti:'Renommer les heures',su:'avec les nombres 1, *i*, −1, −*i* et la multiplication'},sujet:'renommer sans changer la table',
  text:[`Les nombres 1, ${I}, −1, −${I}, avec ×, forment un groupe. On veut renommer les heures sans abîmer la table : 0 h devient 1, et 1 h devient ${I}.`,{t:'Alors 2 h devient…',fort:true}],
  pari:{...VF([
    ['−1',true,`Oui : 2 h = 1 h + 1 h, donc son nouveau nom est ${NW(`${I} × ${I} = −1`)}.`],
    [`2${I}`,false,`Tu as gardé l’addition. À l’arrivée, la loi est × : ${NW(`${I} × ${I}`)}, pas ${NW(`${I} + ${I}`)}.`,'2 h = 1 h + 1 h. À l’arrivée, on ne fait plus + : quelle est la loi ?'],
    [`−${I}`,false,`−${I} = ${NW(`${I} × ${I} × ${I}`)} : c’est le nom de 3 h.`,`2 h = 1 h + 1 h. Combien de fois ${I} dans le produit ?`]]),
    reveal:[{p:{lg:'0 h → 1 ;  1 h → *i* ;  2 h → −1 ;  3 h → −*i*'},d:400},{p:{bo:1},d:900},{p:{cl:1},d:900}],
    apres:{html:'Les teintes coïncident : c’est la même table, déguisée. <b>Composer puis renommer, ou renommer puis composer : le résultat est le même.</b>'}}},
{cle:'renommer',beat:6,scene:'axes',d:1,set:{ec:0,pt:'2,4,8',ht:0,lg:'5 * 7 = 11',l1:1,lh:'2 × 4 = 8',l2:0,ti:'Un nouveau nom pour chaque nombre',su:'la loi * cache une multiplication'},sujet:'trouver le bon changement de nom',
  text:[`Reviens à la loi * : ${NW(`${X} * ${Y} − 3 = (${X} − 3)(${Y} − 3)`)}. Elle ressemble à une multiplication.`,{t:`Quel nouveau nom ${GX} donner à ${X} pour que * devienne × ?`,fort:true}],
  pari:{...VF([
    [NW(`${GX} = ${X} − 3`),true,`Oui : l’égalité devient « le nom de ${NW(`${X} * ${Y}`)} est le produit des noms ».`],
    [NW(`${GX} = ${X} + 3`),false,`Avec 5, 7 et 11, on aurait 8 × 10 = 14 : c’est faux.`,`${NW('5 * 7 = 11')}. Calcule les trois nouveaux noms : le produit est-il juste ?`],
    [NW(`${GX} = 3${X}`),false,`Avec 5, 7 et 11, on aurait 15 × 21 = 33 : c’est faux.`,`${NW('5 * 7 = 11')}. Calcule les trois nouveaux noms : le produit est-il juste ?`]]),
    reveal:[{p:{ht:1},d:1400},{p:{l2:1},d:600}],
    apres:{html:`Le trou suit : le nouveau nom de 3 serait 0. Donc ${NW(R3)} devient ℝ*. Le chemin du retour, qui rend l’ancien nom, se note φ : ${NW(`φ(${GX}) = ${GX} + 3`)}.`}}},
{cle:'homomorphisme',beat:6,scene:'copie',d:1,set:CO('homo'),sujet:'montrer qu’une application respecte les lois',
  text:[`Une application φ qui respecte les lois est un [[homomorphisme|homomorphisme]]. Ici : ${NW(`φ(${GX} × ${GY}) = φ(${GX}) * φ(${GY})`)}, pour tous ${GX} et ${GY} de ℝ*.`,{t:`${NW(`φ(${GX}) = ${GX} + 3`)}. Comment commence le calcul de ${NW(`φ(${GX}) * φ(${GY})`)} ?`,fort:true}],
  pari:{...VF([
    [NW(`(${GX} + 3 − 3)(${GY} + 3 − 3) + 3`),true,`Oui : on applique la loi * à ${NW(`${GX} + 3`)} et ${NW(`${GY} + 3`)}. Il reste ${NW(`${GX}${GY} + 3`)}.`],
    [NW(`(${GX} + 3)(${GY} + 3)`),false,`Tu as multiplié. La loi d’arrivée est *, avec sa propre formule.`,`Écris ${NW(`${X} * ${Y} = (${X} − 3)(${Y} − 3) + 3`)}, puis remplace ${X} et ${Y}.`],
    [NW(`(${GX} + 3 + 3)(${GY} + 3 + 3) + 3`),false,`La loi * retranche 3 dans chaque facteur : ${NW(`${X} * ${Y} = (${X} − 3)(${Y} − 3) + 3`)}.`,`Écris ${NW(`${X} * ${Y} = (${X} − 3)(${Y} − 3) + 3`)}, puis remplace ${X} et ${Y}.`],
    [NW(`(${GX} + 3)(${GY} + 3) + 3`),false,`Tu as oublié de retrancher 3 dans chaque facteur de la loi *.`,`Écris ${NW(`${X} * ${Y} = (${X} − 3)(${Y} − 3) + 3`)}, puis remplace ${X} et ${Y}.`]]),
    reveal:FINI('homo'),
    apres:{html:`Le modèle, au bac : pars de ${NW(`φ(${GX}) * φ(${GY})`)}, applique <b>la loi d’arrivée</b>, et retrouve ${NW(`φ(${GX} × ${GY})`)}.`}}},
{cle:'image',beat:6,scene:'copie',d:1,set:CO('image'),sujet:'montrer φ(A) = B',
  text:[`φ(ℝ*) est l’ensemble de toutes les images. Montrons que ${NW(`φ(ℝ*) = ${R3}`)}. Le premier sens est écrit : aucune image ne vaut 3.`,{t:'Quelle ligne prouve l’autre sens ?',fort:true}],
  pari:{...VF([
    [`si ${NW(`${Y} ≠ 3`)}, alors ${NW(`${Y} = φ(${Y} − 3)`)}, et ${NW(`${Y} − 3 ≠ 0`)}`,true,`Oui : chaque ${Y} de ${NW(R3)} a un antécédent, et cet antécédent est bien dans ℝ*.`],
    [`si ${NW(`${Y} ≠ 3`)}, alors ${NW(`${Y} = φ(${Y} + 3)`)}, et ${NW(`${Y} + 3 ≠ 0`)}`,false,`${NW(`φ(${Y} + 3) = ${Y} + 6`)}. Pour l’antécédent, on résout ${NW(`${GX} + 3 = ${Y}`)}.`,`Résous ${NW(`${GX} + 3 = ${Y}`)}.`],
    [`si ${NW(`φ(${GX}) = 3`)}, alors ${NW(`${GX} = 0`)}, et ${NW('0 ∉ ℝ*')}`,false,`C’est encore le premier sens : 3 n’est pas une image. Il reste à montrer que tous les autres en sont une.`,`L’autre sens part d’un ${Y} de ${NW(R3)}, et lui cherche un antécédent.`]]),
    reveal:FINI('image'),
    apres:{html:`Deux sens : chaque image est dans ${NW(R3)}, et chaque élément de ${NW(R3)} est une image. ${NW(`${GX} + 3 = ${Y}`)} n’a qu’une solution : φ est donc une bijection de ℝ* vers ${NW(R3)}.`}}},
{cle:'image-symetrique',beat:6,scene:'axes',d:1,set:{pt:'-2',ec:1,ht:1,lg:'φ(−2) = 1',l1:1,lh:'',l2:0,ti:'Le symétrique, par φ',su:'le même point porte deux noms'},ctl:'calc',etats:[{p:{pt:'-2,-0.5,1',lg:'1 * 5/2 = 4',lh:'(−2) × (−1/2) = 1',l2:1}}],sujet:'le symétrique par φ',
  text:['φ emporte le neutre sur le neutre, et le symétrique sur le symétrique. Cherche dans ℝ* avec ×, puis passe par φ.',{t:`${NW('1 = φ(−2)')}. Calcule le symétrique de 1 pour la loi *.`,fort:true}]},
{cle:'transport',beat:6,scene:'copie',d:1,set:CO('transport',2),sujet:'transporter un groupe',
  text:[`En général : φ est un homomorphisme de ${NW('(<i>A</i>, ⊥)')} vers ${NW('(<i>B</i>, T)')}, et ${NW('(<i>A</i>, ⊥)')} est un groupe.`,{t:'Que peux-tu affirmer ?',fort:true}],
  pari:{...VF([
    ['φ(<i>A</i>), avec T, est un groupe',true,'Oui : les images composées entre elles restent des images, et leurs symétriques aussi.'],
    ['<i>B</i>, avec T, est un groupe',false,`<i>B</i> peut contenir des éléments que φ n’atteint jamais : on ne sait rien d’eux.`,'φ dit-elle quelque chose d’un élément de <i>B</i> qui n’est l’image de personne ?'],
    ['φ, de <i>A</i> vers <i>B</i>, est une bijection',false,`Rien ne le dit : ${NW('φ(<i>x</i>) = 1')} pour tous les ${X} est un homomorphisme vers (ℝ*, ×).`,`Si tous les éléments de <i>A</i> ont la même image, est-ce une bijection ?`]]),
    reveal:[{p:{n:4},d:1300}],
    apres:{html:'<b>L’image d’un groupe par un homomorphisme est un groupe.</b> Son neutre est φ(<i>e</i>). Si le groupe de départ est commutatif, elle l’est aussi.'}}},
{cle:'conclure',beat:6,scene:'copie',d:1,set:CO('conclure'),sujet:'la phrase de déduction',
  text:[`Termine la copie : que dire de (${R3}, *) ? Deux faits sont déjà écrits.`,{t:'Lequel manque avant le « donc » ?',fort:true}],
  pari:{...VF([
    ['(ℝ*, ×) est un groupe commutatif',true,'Oui : sans structure au départ, φ n’aurait rien à emporter.'],
    ['φ est une bijection sur son image',false,`C’est vrai, mais inutile ici : ${NW(`φ(ℝ*) = ${R3}`)} suffit. Il manque la structure de départ.`,'φ emporte une structure. Laquelle, et d’où vient-elle ?'],
    ['la loi * est interne à l’arrivée',false,`C’est vrai, mais déjà compris dans « homomorphisme vers (${R3}, *) ». Il manque la structure de départ.`,'φ emporte une structure. Laquelle, et d’où vient-elle ?']]),
    reveal:FINI('conclure'),
    apres:{html:'<b>Trois faits, puis « donc »</b> : le groupe de départ, l’homomorphisme, l’image. Ni l’associativité ni les symétriques n’ont été refaits.'}}},
{cle:'isomorphisme',beat:6,scene:'copie',d:1,set:CO('iso',2),sujet:'reconnaître un isomorphisme',
  text:['Un homomorphisme qui est aussi une bijection s’appelle un [[isomorphisme|isomorphisme]] : les deux groupes ont la même table, à un changement de noms près.',{t:'Lequel est un isomorphisme ?',fort:true}],
  pari:{...VF([
    [`ln ${X}, de ${NW('(ℝ*<sub>+</sub>, ×)')} vers ${NW('(ℝ, +)')}`,true,`Oui : ${NW(`ln(${X}${Y}) = ln ${X} + ln ${Y}`)}, et ln est une bijection.`],
    [`ln ${X}, de ${NW('(ℝ*<sub>+</sub>, +)')} vers ${NW('(ℝ, ×)')}`,false,`Les lois sont échangées : ${NW(`ln(${X} + ${Y})`)} n’est pas ${NW(`ln ${X} × ln ${Y}`)}.`,`Quelle opération ln transforme-t-elle, et en quoi ?`],
    [`ln |${X}|, de ${NW('(ℝ*, ×)')} vers ${NW('(ℝ, +)')}`,false,`C’est un homomorphisme, mais 2 et −2 ont la même image : ce n’est pas une bijection.`,'Calcule les images de 2 et de −2.']]),
    reveal:[{p:{n:3},d:900}],
    apres:{html:'Une table de logarithmes ne fait rien d’autre : elle change une multiplication en addition.'}}},

/* ===== 7. au bac : 2024, rattrapage ===== */
{cle:'bac-commut',beat:7,scene:'copie',d:1,cadreToile:CADRE('b1'),set:CO('b1'),ctl:'calc',etats:[{p:{n:3,rv:1}}],sujet:'réfuter la commutativité',
  text:['Sciences mathématiques, 2024, session de rattrapage, exercice 4 (3,5 points).',{t:`Ici, ${X}′ et ${Y}′ sont les coordonnées du second nombre. Remplace dans la loi et calcule ${NW(`2${I} * 1`)}.`,fort:true}],html:()=>e24('1')},
{cle:'bac-assoc',beat:7,scene:'copie',d:1,set:CO('b2'),sujet:'une associativité, ligne à ligne',
  text:[`On prend trois nombres quelconques, avec des lettres. Le premier membre est écrit : la partie réelle de ${NW(`(${Z} * ${Z}′) * ${Z}″`)}.`],html:()=>e24('2'),
  pari:{label:`La partie réelle de ${NW(`${Z} * (${Z}′ * ${Z}″)`)} ?`,...VF([
    [NW(`${X}(${Y}′${Y}″) + ${sup(Y,5)}(${X}′${Y}″ + ${sup(`${Y}′`,5)}${X}″)`),true,`Oui : le second nombre est ${NW(`${Z}′ * ${Z}″`)}, avec sa partie réelle et sa partie imaginaire.`],
    [NW(`${X}(${Y}′${Y}″) + ${sup(`(${Y}${Y}′)`,5)}(${X}′${Y}″ + ${sup(`${Y}′`,5)}${X}″)`),false,`Le premier nombre est ${Z} seul : sa partie imaginaire est ${Y}, pas ${NW(`${Y}${Y}′`)}.`,`Dans ${NW(`${Z} * (${Z}′ * ${Z}″)`)}, quelle est la partie imaginaire du premier nombre ?`],
    [NW(`${X}(${Y}′${Y}″) + ${sup(Y,5)}(${X}′${Y}″ + ${Y}′${X}″)`),false,`Dans ${NW(`${Z}′ * ${Z}″`)}, la partie imaginaire ${Y}′ du premier nombre est à la puissance 5.`,`Écris la partie réelle de ${NW(`${Z}′ * ${Z}″`)} avec la formule de la loi.`]]),
    reveal:FINI('b2'),
    apres:{html:'On développe chaque membre à part, puis on compare. Partir de l’égalité à prouver serait une faute de raisonnement.'}}},
{cle:'bac-pas-groupe',beat:7,scene:'copie',d:1,set:CO('b3'),sujet:'prouver que ce n’est pas un groupe',
  text:[`« En déduire » : on se sert de ce qu’on vient de trouver. Suppose que (ℂ, *) est un groupe.`],html:()=>e24('3'),
  pari:{label:'Quelle égalité fausse obtiens-tu ?',...VF([
    [`${NW(`2${I} = 1 + 2${I}`)}, en simplifiant par 1`,true,`Oui : dans un groupe, on simplifie. ${NW(`1 * 2${I} = 1 * (1 + 2${I})`)} donnerait ${NW(`2${I} = 1 + 2${I}`)}.`],
    [`${NW('2 = 32')}, en échangeant 1 et 2${I}`,false,`Un groupe n’est pas toujours commutatif : échanger n’est pas permis.`,`Quel droit gagne-t-on dans un groupe : échanger, ou simplifier ?`],
    [`${NW(`2${I} = 2`)}, car 1 est le neutre`,false,`1 est le neutre de ×, pas de cette loi : ${NW(`1 * 2${I} = 2`)}, et non 2${I}.`,`Les deux calculs commencent par « 1 * ». Quel droit gagne-t-on dans un groupe ?`]]),
    reveal:FINI('b3'),
    apres:{html:'Un raisonnement par l’absurde, en trois lignes. L’outil est la simplification.'}}},
{cle:'bac-neutre',beat:7,scene:'copie',d:1,set:CO('b4'),sujet:'le neutre d’une loi du bac',
  text:[`On enlève les réels : dans ${NW('<i>E</i>')}, ${Y} n’est jamais nul. La stabilité et l’associativité sont écrites.`],html:()=>e24('4'),
  pari:{label:`Quel est le neutre de (<i>E</i>, *) ?`,...VF([
    ['1',false,`1 n’est pas dans <i>E</i>, et ${NW(`${Z} * 1`)} n’est pas ${Z}. C’est le neutre de ×.`,`La partie imaginaire du résultat est ${NW(`${Y}${Y}′`)}. Que faut-il pour ${Y}′ ?`],
    [I,true,`Oui : avec ${NW(`${X}′ = 0`)} et ${NW(`${Y}′ = 1`)}, on trouve ${NW(`${Z} * ${I} = ${Z}`)}, et de même ${NW(`${I} * ${Z} = ${Z}`)}.`],
    [`−${I}`,false,`Avec ${NW(`${X}′ = 0`)} et ${NW(`${Y}′ = −1`)}, on trouve ${NW(`${Z} * (−${I}) = −${Z}`)} : les deux parties ont changé de signe.`,`La partie imaginaire du résultat est ${NW(`${Y}${Y}′`)}. Elle doit rester égale à ${Y} : que vaut ${Y}′ ?`]]),
    reveal:FINI('b4'),
    apres:{html:`Dans une copie, on peut poser le neutre et le vérifier. <b>Les deux côtés</b> : la loi n’est pas commutative.`}}},
{cle:'bac-symetrique',beat:7,scene:'copie',d:1,set:CO('b5'),sujet:'le symétrique d’une loi du bac',
  text:[`On cherche ${NW(`${Z}′ = ${X}′ + ${I}${Y}′`)} tel que ${NW(`${Z} * ${Z}′ = ${I}`)}. On compare d’abord les parties imaginaires, puis les parties réelles.`],
  pari:{label:`Avec ${NW(`${Y}′ = 1/${Y}`)}, que vaut ${X}′ ?`,...VF([
    [NW(`−${X}/${sup(Y,6)}`),true,`Oui : ${NW(`${sup(Y,5)}${X}′ = −${X}/${Y}`)}, et on divise par ${sup(Y,5)}.`],
    [NW(`−${X}/${sup(Y,5)}`),false,`Tu as oublié le 1/${Y} qui vient de ${NW(`${X}${Y}′ = ${X}/${Y}`)}.`,`Remplace ${Y}′ par 1/${Y} dans ${NW(`${X}${Y}′ + ${sup(Y,5)}${X}′ = 0`)}.`],
    [NW(`−${X}/${sup(Y,4)}`),false,`Diviser ${NW(`${X}/${Y}`)} par ${sup(Y,5)} ajoute les exposants : 1 + 5.`,`${NW(`(${X}/${Y}) ÷ ${sup(Y,5)}`)} : que devient l’exposant de ${Y} ?`]]),
    reveal:FINI('b5'),
    apres:{html:`${NW(`${Z}′ = −${X}/${sup(Y,6)} + (1/${Y})${I}`)} : sa partie imaginaire n’est pas nulle, donc ${Z}′ est bien dans <i>E</i>.`}}},
{cle:'bac-autre-cote',beat:7,scene:'copie',d:1,set:CO('b6'),sujet:'vérifier l’autre côté',
  text:[`Tu as ${NW(`${Z} * ${Z}′ = ${I}`)}.`,{t:'Que reste-t-il à écrire ?',fort:true}],
  pari:{...VF([
    [`${NW(`${Z}′ * ${Z} = ${I}`)}, car le calcul le donne`,true,`Oui : un symétrique marche des deux côtés. La loi n’est pas commutative, donc l’autre ordre se calcule.`],
    [`${NW(`${Z}′ * ${Z} = ${I}`)}, car * est commutative`,false,`Elle ne l’est pas : 1 * 2${I} et 2${I} * 1 sont différents. Il faut refaire le calcul.`,'Que dit la question 1-b) sur cette loi ?'],
    [`${NW(`${Z}′ * ${Z} = ${I}`)}, car les parenthèses se déplacent`,false,`Déplacer des parenthèses n’échange pas ${Z} et ${Z}′.`,`Quelle propriété échange ${Z} et ${Z}′ ? L’a-t-on ici ?`]]),
    reveal:FINI('b6'),
    apres:{html:'Loi interne, associative, neutre, symétriques : <span class="nw">(<i>E</i>, *)</span> est un groupe.'}}},
{cle:'bac-contre-exemple',beat:7,scene:'copie',d:1,set:CO('b7'),sujet:'un contre-exemple dans l’ensemble',
  text:['« …un groupe <b>non commutatif</b> » : il reste ces deux mots, et ils se prouvent.',{t:'Quel couple choisis-tu ?',fort:true}],
  pari:{...VF([
    [NW(`1 et 2${I}`),false,`Il a servi dans ℂ, mais 1 n’est pas dans <i>E</i> : sa partie imaginaire est nulle.`,'Les deux nombres sont-ils dans <i>E</i> ?'],
    [NW(`${I} et 2${I}`),false,`${I} est le neutre : on trouve 2${I} des deux côtés. Ce couple ne réfute rien.`,`Quel est le rôle de ${I} dans ce groupe ?`],
    [NW(`1 + ${I} et 2${I}`),true,`Oui : tous deux sont dans <i>E</i>, et on trouve ${NW(`2 + 2${I}`)} contre ${NW(`32 + 2${I}`)}.`]]),
    reveal:[{p:{n:4},d:1500}],
    apres:{html:'Un contre-exemple se prend <b>dans l’ensemble de la question</b>. Celui de la question 1 ne sert plus ici.'}}},
{cle:'bac-sous-groupe',beat:7,scene:'copie',d:1,set:CO('b8'),sujet:'un sous-groupe au bac',
  text:[`Le critère du sous-groupe. On écrit <i>ti</i> pour le second élément : ${Y}′ désignait déjà autre chose.`],html:()=>e24('5'),
  pari:{label:`${NW(`${Y}${I} * (1/<i>t</i>)${I} = (${Y}/<i>t</i>)${I}`)}. Que faut-il encore dire ?`,...VF([
    [NW(`${Y}/<i>t</i> ≠ 0`),true,`Oui : c’est la condition qui définit <i>F</i>. Elle vient de ${NW(`${Y} ≠ 0`)}.`],
    [NW(`${Y}/<i>t</i> > 0`),false,`<i>F</i> demande un réel non nul, pas un réel positif : −2${I} est dans <i>F</i>.`,'Relis la définition de <i>F</i> dans l’énoncé.'],
    [NW(`${Y}/<i>t</i> ≠ 1`),false,`Le quotient peut valoir 1 : on trouve alors ${I}, le neutre, qui est dans <i>F</i>.`,'Relis la définition de <i>F</i> dans l’énoncé.']]),
    reveal:FINI('b8'),
    apres:{html:'Le calcul seul ne suffit pas : <b>la condition d’appartenance</b> est la fin de la ligne.'}}},
{cle:'bac-transport',beat:7,scene:'copie',d:1,set:CO('b9'),sujet:'transporter au bac',
  text:['« En déduire », encore : on transporte la structure de (ℝ, +).'],html:()=>e24('6'),
  pari:{label:`Que doit-on avoir prouvé avant le « donc » ?`,...VF([
    ['φ est un homomorphisme, et φ(ℝ) = <i>G</i>',true,'Oui : ce sont les questions a) et b) du sujet. Avec le groupe (ℝ, +), cela fait trois faits.'],
    ['φ est un homomorphisme, et φ(ℝ) ⊂ <i>G</i>',false,`L’inclusion ne suffit pas : <i>G</i> pourrait contenir des éléments que φ n’atteint pas.`,'C’est φ(ℝ) qui est un groupe. Quel lien faut-il avec <i>G</i> ?'],
    [`<i>G</i> est stable pour *, et ${I} est dans <i>G</i>`,false,`Il manquerait les symétriques. Et la phrase « en déduire » demande de passer par φ.`,'« En déduire » : quelle application l’énoncé vient-il de donner ?']]),
    reveal:FINI('b9'),
    apres:{html:`Barème du sujet : a) 0,25 ; b) 0,25 ; c) 0,25. La phrase de déduction compte autant que chacune des deux preuves.`}}},

/* ===== 8. à toi : 2020, normale ===== */
{cle:'matrices',beat:8,scene:'copie',d:1,set:CO('mat'),ctl:'calc',etats:[{p:{n:2}}],sujet:'le produit de deux matrices',
  text:['Le sujet suivant parle de matrices. Une case du produit : une ligne de la première matrice, avec une colonne de la seconde.',{t:'Calcule la case du haut, à droite.',fort:true}]},
{cle:'seul-stable',beat:8,scene:'copie',d:1,set:CO('s1'),sujet:'une partie stable de matrices',
  text:['À toi : Sciences mathématiques, 2020, session normale, exercice 2 (3,5 points, au choix). Le produit est fait, et la première colonne est la bonne.'],html:()=>e20('1'),
  verifie:{label:'Que faut-il encore dire ?',...VF([
    [NW(`${Y}${Y}′ ≠ 0`),true,`Oui : ${NW(`${Y} ≠ 0`)} et ${NW(`${Y}′ ≠ 0`)}, donc le produit est dans <i>E</i>.`],
    [NW(`${X}′ + ${X}${Y}′ ≠ 0`),false,`Cette case peut valoir 0 : <i>E</i> demande seulement un réel à cet endroit.`,'Relis la définition de <i>E</i> : quelle case a une condition ?'],
    [NW(`${Y}${Y}′ ≠ 1`),false,`${NW(`${Y}${Y}′ = 1`)} est permis : c’est même le cas de l’inverse.`,'Relis la définition de <i>E</i> : quelle condition pour cette case ?']]),
    reveal:FINI('s1')}},
{cle:'seul-phi',beat:8,scene:'copie',d:1,set:CO('s2'),sujet:'un homomorphisme vers des matrices',
  text:[`On calcule ${NW(`φ(${X}) × φ(${Y}) = M(${X}) × M(${Y})`)}, et on espère trouver ${NW(`M(${X}${Y})`)}.`],html:()=>e20('2'),
  verifie:{label:'Que contient la case du haut, à droite ?',...VF([
    [NW(`(${Y} − 1) + (${X} − 1)${Y}`),true,`Oui : ${NW(`1 × (${Y} − 1) + (${X} − 1) × ${Y} = ${X}${Y} − 1`)}, la case de ${NW(`M(${X}${Y})`)}.`],
    [NW(`(${X} − 1) + (${Y} − 1)`),false,`Tu as ajouté les deux matrices, case par case. Ici, on multiplie.`,'Première ligne, seconde colonne : quels nombres multiplies-tu ?'],
    [NW(`(${X} − 1)(${Y} − 1)`),false,`Tu as multiplié les deux cases entre elles. Une case du produit utilise une ligne et une colonne entières.`,'Première ligne, seconde colonne : quels nombres multiplies-tu ?']]),
    reveal:FINI('s2')}},
{cle:'seul-neutre',beat:8,scene:'copie',d:1,cadreToile:CADRE('s3'),set:CO('s3'),ctl:'calc',etats:[{p:{n:4}}],sujet:'le neutre transporté',
  text:[`Conclus. L’énoncé rappelle que (ℝ*, ×) est un groupe commutatif, et φ est un homomorphisme.`,{t:`Donne l’élément neutre de (<i>F</i>, ×) : ses quatre cases.`,fort:true}],html:()=>e20('3')},
{cle:'bac-redige',beat:8,scene:'copie',d:1,cadreToile:CADRE('red'),set:CO('red'),sujet:'rédiger un sous-groupe',
  text:['Une question neuve, à rédiger seul : Sciences mathématiques, 2024, session normale, exercice 4.'],html:()=>e24n(),etats:[{p:{n:4}}],
  redige:{sur:1,p:{n:4},consigne:'Prends une feuille. Rédige a), puis b), comme au bac. Ensuite, on compare.',
    indices:['Que vaut le conjugué d’un nombre réel ?','Pour un sous-groupe : le neutre, la stabilité, les symétriques.'],
    lignes:[
      {t:`J’ai pris (<i>a</i>, <i>b</i>) et (<i>c</i>, <i>d</i>) dans ℝ × ℝ*, et j’ai écrit ${Mn('(a,b)\\,T\\,(c,d)=(ad+c,\\,bd)','(<i>a</i>, <i>b</i>) T (<i>c</i>, <i>d</i>) = (<i>ad</i> + <i>c</i>, <i>bd</i>)')}, car ${Mn('\\bar d=d','le conjugué de <i>d</i> est <i>d</i>')} pour <i>d</i> réel.`,p:.25},
      {t:`J’ai écrit que ${NW('<i>ad</i> + <i>c</i>')} est réel, et que ${NW('<i>bd</i>')} est réel et non nul, car ${NW('<i>b</i> ≠ 0')} et ${NW('<i>d</i> ≠ 0')} : ℝ × ℝ* est stable.`,p:.25},
      {t:`J’ai écrit que ℝ × ℝ* est une partie de ℂ × ℂ*, et qu’elle contient le neutre (0, 1).`,p:.25},
      {t:`J’ai écrit que le symétrique de (<i>a</i>, <i>b</i>) est ${Mn('\\left(-\\dfrac{a}{b},\\,\\dfrac1b\\right)','(−<i>a</i>/<i>b</i>, 1/<i>b</i>)')}, car ${Mn('\\bar b=b','le conjugué de <i>b</i> est <i>b</i>')}, qu’il est dans ℝ × ℝ*, et j’ai conclu : c’est un sous-groupe.`,p:.25}],
    note:`Pour b), le critère en une ligne est juste aussi : non vide, puis (<i>a</i>, <i>b</i>) composé avec le symétrique de (<i>c</i>, <i>d</i>) donne ${Mn('\\left(\\dfrac{a-c}{d},\\,\\dfrac bd\\right)','((<i>a</i> − <i>c</i>)/<i>d</i>, <i>b</i>/<i>d</i>)')}, avec ${NW('<i>b</i>/<i>d</i> ≠ 0')} : coche alors les lignes 3 et 4. Le sujet compte 0,5 point pour chaque question. Le partage ligne par ligne est le nôtre.`}},

/* ===== 9. bilan ===== */
{cle:'q1',beat:9,scene:'quiz',set:{rv:0},sujet:'une partie stable prise pour un sous-groupe',
  text:['Une copie : « ℕ est stable pour + et contient 0, donc ℕ est un sous-groupe de (ℤ, +). »',{t:'Son erreur ?',fort:true}],
  verifie:{...VF([
    ['il manque des symétriques dans ℕ',true,'Oui : le symétrique de 1 est −1, et il n’est pas dans ℕ. Stable et avec un neutre, cela ne fait pas un sous-groupe.'],
    ['l’addition n’est pas associative dans ℕ',false,'Elle l’est : ℕ hérite de l’associativité de ℤ.','Neutre, stabilité, symétriques : lequel la copie n’a-t-elle pas vérifié ?'],
    ['le neutre de + n’est pas dans ℕ',false,'0 est dans ℕ, et la copie le dit.','Neutre, stabilité, symétriques : lequel la copie n’a-t-elle pas vérifié ?']]),
    reveal:[{p:{rv:1},d:1100}]}},
{cle:'fin',beat:9,scene:'end',set:{n:0},seq:[1,2,3,4,5].map(n=>({p:{n},d:500,w:150})),
  text:['Devant une loi au bac, commence toujours de la même façon : quelle est la formule, et reste-t-on dans l’ensemble ? Écris-le avec des lettres.','La suite : les exercices.'],html:()=>profileHTML()}
];

/* ---------- les énoncés cités, mot pour mot ---------- */
const enBloc=l=>l.startsWith('<span class="m"')?l:`<p>${ctx.ty(l)}</p>`;
const MB=(t,a)=>`<span class="m" data-display="1" data-tex="${t.replace(/"/g,'&quot;')}">${a}</span>`;
const bloc=L=>`<div class="lg-copie lg-enonce">${L.map(enBloc).join('')}</div>`;
function e24(q){
  const loi=['On munit l’ensemble ℂ des nombres complexes de la loi de composition interne * définie par :',
    MB(String.raw`\begin{gathered}\forall(x,x',y,y')\in\mathbb{R}^4\ ;\\ (x+iy)*(x'+iy')=(xy'+y^5x')+iyy'\end{gathered}`,'∀(<i>x</i>, <i>x</i>′, <i>y</i>, <i>y</i>′) ∈ ℝ⁴ ; (<i>x</i> + <i>iy</i>) * (<i>x</i>′ + <i>iy</i>′) = (<i>xy</i>′ + <i>y</i>⁵<i>x</i>′) + <i>iyy</i>′')];
  const E=['On considère les sous-ensembles de <i>E</i> définies par :',MB(String.raw`\begin{gathered}F=\{yi\ /\ y\in\mathbb{R}^*\}\\ \text{et}\ G=\{x+i\ /\ x\in\mathbb{R}\}\end{gathered}`,'<i>F</i> = {<i>yi</i> / <i>y</i> ∈ ℝ*} et <i>G</i> = {<i>x</i> + <i>i</i> / <i>x</i> ∈ ℝ}')];
  const L={
    1:[...loi,`<b>1-a)</b> (0,25) Vérifier que : ${Mn('1*2i=2','1 * 2<i>i</i> = 2')}`,'<b>b)</b> (0,25) Montrer que la loi de composition interne * n’est pas commutative.'],
    2:[...loi,'<b>2-</b> (0,5) Montrer que la loi * est associative.'],
    3:[`<b>3-a)</b> (0,25) Vérifier que : ${Mn('1*(1+2i)=2','1 * (1 + 2<i>i</i>) = 2')}`,'<b>b)</b> (0,25) En déduire que (ℂ, *) n’est pas un groupe.'],
    4:[`<b>4-</b> Soit <i>E</i> le sous-ensemble de ℂ défini par ${Mn(String.raw`E=\{x+yi\ /\ x\in\mathbb{R}\ \text{et}\ y\in\mathbb{R}^*\}`,'<i>E</i> = {<i>x</i> + <i>yi</i> / <i>x</i> ∈ ℝ et <i>y</i> ∈ ℝ*}')}`,'<b>a)</b> (0,25) Montrer que <i>E</i> est stable dans (ℂ, *)','<b>b)</b> (0,5) Montrer que (<i>E</i>, *) est un groupe non commutatif.'],
    5:[...E,`<b>1-</b> (0,5) Montrer que <i>F</i> est un sous-groupe de ${NW(`(<i>E</i>, *)`)}`],
    6:[`<b>2-</b> On considère l’application φ définie de ℝ vers ℂ par : ${Mn(String.raw`(\forall x\in\mathbb{R})\enspace;\ \varphi(x)=x+i`,'(∀<i>x</i> ∈ ℝ) ; φ(<i>x</i>) = <i>x</i> + <i>i</i>')}`,'[…]','<b>c)</b> (0,25) En déduire que (<i>G</i>, *) est un groupe commutatif.']};
  return bloc(L[q]);
}
function e20(q){
  const pm=(a,b,c,d)=>String.raw`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`;
  const F=['<b>3-</b> On considère le sous-ensemble <i>F</i> de <i>E</i> défini par :',MB(String.raw`F=\left\{M(x)=${pm(1,'x-1',0,'x')}\ /\ x\in\mathbb{R}^*\right\}`,'<i>F</i> = {M(<i>x</i>) = (1, <i>x</i> − 1 ; 0, <i>x</i>) / <i>x</i> ∈ ℝ*}')];
  const L={
    1:['On considère le sous-ensemble <i>E</i> de M<sub>2</sub>(ℝ) défini par :',MB(String.raw`E=\left\{${pm(1,'x',0,'y')}\ /\ x\in\mathbb{R}\ \text{et}\ y\in\mathbb{R}^*\right\}`,'<i>E</i> = {(1, <i>x</i> ; 0, <i>y</i>) / <i>x</i> ∈ ℝ et <i>y</i> ∈ ℝ*}'),'<b>1-a)</b> (0,5) Montrer que <i>E</i> est une partie stable de (M<sub>2</sub>(ℝ), ×)'],
    2:[...F,`<b>a)</b> (0,5) Montrer que l’application φ définie par : ${Mn(String.raw`(\forall x\in\mathbb{R}^*)\enspace;\ \varphi(x)=M(x)`,'(∀<i>x</i> ∈ ℝ*) ; φ(<i>x</i>) = M(<i>x</i>)')} est un homomorphisme de (ℝ*, ×) vers (<i>E</i>, ×).`],
    3:[...F,'[…]','<b>b)</b> (1) En déduire que (<i>F</i>, ×) est un groupe commutatif dont on précisera l’élément neutre.']};
  return bloc(L[q]);
}
function e24n(){
  return bloc(['On considère dans ℂ × ℂ* la loi de composition interne <i>T</i> définie par :',
    MB(String.raw`\begin{gathered}\forall\big((a,b),(c,d)\big)\in\big(\mathbb{C}\times\mathbb{C}^*\big)^2\ ;\\ (a,b)\,T\,(c,d)=\big(a\bar{d}+c,\ bd\big)\end{gathered}`,'∀((<i>a</i>, <i>b</i>), (<i>c</i>, <i>d</i>)) ∈ (ℂ × ℂ*)² ; (<i>a</i>, <i>b</i>) T (<i>c</i>, <i>d</i>) = (<i>a</i> × conjugué de <i>d</i> + <i>c</i>, <i>bd</i>)'),
    `(${Mn('\\bar d','le conjugué de <i>d</i>')} étant le conjugué du nombre complexe <i>d</i>)`,
    '<b>5-a)</b> (0,5) Montrer que ℝ × ℝ* est stable par la loi de composition interne <i>T</i>',
    '<b>b)</b> (0,5) Montrer que ℝ × ℝ* est un sous-groupe du groupe (ℂ × ℂ*, <i>T</i>)'])
    +`<p>${ctx.ty(`On a trouvé, aux questions 3 et 4 : (ℂ × ℂ*, <i>T</i>) est un groupe, de neutre (0, 1), et le symétrique de (<i>a</i>, <i>b</i>) est ${Mn('\\left(-\\dfrac{a}{\\bar b},\\,\\dfrac1b\\right)','(−<i>a</i>/conjugué de <i>b</i>, 1/<i>b</i>)')}.`)}</p>`;
}

// une inégalité ne commence jamais une ligne
const insec=s=>typeof s==='string'?s.replace(/ (&lt;|&gt;|>|<) (?=\S)/g,' $1 '):s;
STEPS.forEach(st=>{const Q=st.pari||st.verifie;if(Q)Q.opts.forEach(o=>{o.t=insec(o.t);o.fb=insec(o.fb);if(o.indice)o.indice=insec(o.indice);});});

/* ---------- les mots ---------- */
const mots={
  'loi-interne':{t:'loi de composition interne',d:'Une opération * sur un ensemble E est une loi de composition interne quand x * y est dans E, pour tous x et y de E.'},
  stable:{t:'partie stable',d:'Une partie S d’un ensemble E est stable pour la loi * quand x * y est dans S, pour tous x et y de S. La loi est alors interne dans S.'},
  commutative:{t:'commutative',d:'La loi * est commutative quand x * y = y * x, pour tous x et y. On peut échanger l’ordre.'},
  associative:{t:'associative',d:'La loi * est associative quand (x * y) * z = x * (y * z), pour tous x, y et z. On peut déplacer les parenthèses, sans changer l’ordre.'},
  neutre:{t:'élément neutre',d:'Un élément e de E tel que x * e = e * x = x, pour tous les x de E. S’il existe, il est unique.'},
  symetrique:{t:'symétrique',d:'Le symétrique de x est l’élément x′ de E tel que x * x′ = x′ * x = e. Pour +, c’est l’opposé ; pour ×, c’est l’inverse.'},
  groupe:{t:'groupe',d:'(G, *) est un groupe quand la loi * est interne et associative, possède un élément neutre, et que chaque élément de G a un symétrique dans G. Si la loi est aussi commutative, le groupe est commutatif.'},
  'sous-groupe':{t:'sous-groupe',d:'Une partie H d’un groupe (G, *) qui est elle-même un groupe pour la même loi. Critère : H n’est pas vide, et x * y′ est dans H pour tous x et y de H.'},
  homomorphisme:{t:'homomorphisme',d:'Une application φ de (A, ⊥) vers (B, T) telle que φ(x ⊥ y) = φ(x) T φ(y), pour tous x et y de A. On dit aussi « morphisme ».'},
  isomorphisme:{t:'isomorphisme',d:'Un homomorphisme qui est aussi une bijection.'},
  bijection:{t:'bijection',d:'Une application de A vers B est une bijection quand chaque élément de B a un antécédent et un seul dans A.'}
};

/* ---------- la fin de leçon ---------- */
function profileHTML(){
  const {phrase}=ctx.bilan(),controle=STEPS.filter(s=>s.verifie);
  const mark=r=>r===true?'✓':r===false?'✗':'·',cls=r=>r===true?'ok':r===false?'ko':'';
  const tete=t=>`<li class="tete">${t}</li>`;
  const rows=tete('Les questions de contrôle')+controle.map(s=>{const r=ctx.juste(s.k);return `<li class="${cls(r)}">${mark(r)} ${s.sujet}</li>`;}).join('')
    +tete('À faire : les exercices')+'<li>· interne ou non, commutative ou associative : exercices 1 et 2</li><li>· le neutre et le symétrique : exercice 3</li><li>· groupe ou non, sous-groupe : exercices 4 et 5</li><li>· l’homomorphisme, puis le transport : exercices 6 et 7</li><li>· une loi comme au bac : exercice 8</li>';
  return ty(`<p class="res">${phrase}</p><a class="lien-exos" href="/pilote/structures-groupes/exercices">Faire les exercices →</a><details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
}

/* ---------- ce que l'élève fait de ses mains ---------- */
const neuf=()=>{ST.gestes=[];ST.serie='';ST.cases=0;ST.calc={};};
neuf();
/** les trois cases à remplir : ligne, colonne, le geste, son explication */
const CASES=[['13','C','P puis T','le bout change deux fois, la face une fois'],['32','P','T puis C','la face change deux fois, le bout une fois'],['33','N','T puis T','tout change deux fois : on revient au départ']];
const vide=n=>CASES.length>n?['13','23','31','32','33'].filter(c=>!CASES.slice(0,n).some(x=>x[0]===c)).join():'';

/** les calculs à faire : la valeur, ce qui s'écrit une fois trouvée, les erreurs reconnues à leur résultat */
const CALC={
  neutre:{nom:EN,ex:'2',val:[T.qv(LOI.neutre)],p:{n:4},bon:`${NW(`(${X} − 3)(${EN} − 3) = ${X} − 3`)} donne ${NW(`${EN} − 3 = 1`)}, donc <b>${EN} = 4</b>. Le neutre n’est ni 0 ni 1 : il dépend de la loi.`,
    pieges:[[1,`1 est le neutre de ×. Ici ${NW(`${X} * 1 = −2${X} + 9`)}, pas ${X}.`],[0,`0 est le neutre de +. Ici ${NW(`${X} * 0 = −3${X} + 12`)}, pas ${X}.`],[3,`3 n’est pas dans l’ensemble, et ${NW(`${X} * 3 = 3`)} pour tous les ${X}.`]],
    sinon:`Écris ${NW(`(${X} − 3)(${EN} − 3) + 3 = ${X}`)}, puis retranche 3 aux deux membres.`},
  symetrique:{nom:'5′',ex:'2/3',val:[T.qv(LOI.sym)],p:{n:3},bon:`${NW(`5 * ${Y} = 4`)} donne ${NW(`2(${Y} − 3) = 1`)}, donc le symétrique de 5 est <b>${qs(LOI.sym)}</b>. Et il est dans ${NW(R3)}.`,
    pieges:[[1/5,`1/5 est l’inverse, le symétrique pour ×. Ici, on veut ${NW(`5 * ${Y} = 4`)}.`],[4,`4 est le neutre, pas le symétrique : ${NW('5 * 4 = 5')}. On veut obtenir 4.`],[-5,`−5 est l’opposé, le symétrique pour +. Ici, on veut ${NW(`5 * ${Y} = 4`)}.`],[2.5,`Tu as peut-être résolu ${NW(`2(${Y} − 3) + 3 = 2`)}. Le second membre est le neutre, 4.`]],
    sinon:`Résous ${NW(`5 * ${Y} = 4`)}, c’est-à-dire ${NW(`2(${Y} − 3) + 3 = 4`)}.`},
  horloge:{nom:'l’heure',unite:'h',ex:'2',val:[1],p:{h:5,lg:'3 h + 2 h = 1 h',lo:1},bon:'3 h, puis 0 h, puis <b>1 h</b>. Sur ce cadran, <span class="nw">3 + 2 = 1</span>.',
    pieges:[[5,'Ce cadran n’a pas de 5 h : après 3 h, il revient à 0 h.'],[0,'0 h, c’est après une heure. Avance encore d’une heure.']],sinon:'Avance d’une heure, puis encore d’une heure, en suivant le cadran.'},
  'image-symetrique':{nom:'1′',ex:'2/3',val:[T.qv(SYM1)],p:{pt:'-2,-0.5,1',lg:'1 * 5/2 = 4',lh:'(−2) × (−1/2) = 1',l2:1},bon:`Pour ×, le symétrique de −2 est −1/2. On passe par φ : ${NW('φ(−1/2) = −1/2 + 3')} = <b>5/2</b>. Et le neutre : ${NW('φ(1) = 4')}, déjà trouvé.`,
    pieges:[[1,'1 est son propre inverse pour ×. Mais ici, la loi est *.'],[-1/2,'−1/2 est le symétrique de −2 dans ℝ*. Il reste à prendre son image par φ.'],[4,'4 est le neutre de *. On cherche ce qui défait 1.'],[-1,'−1 est l’opposé, le symétrique pour +. Ici, la loi est *.']],
    sinon:`Trouve d’abord le symétrique de −2 pour ×. Puis ajoute 3 : c’est φ.`},
  'bac-commut':{nom:`2${I} * 1`,ex:'5',val:[32],p:{n:3,rv:1},bon:`Partie réelle : ${NW(`0 × 0 + ${sup(2,5)} × 1`)} = 32. Partie imaginaire : ${NW('2 × 0')} = 0. Donc ${NW(`2${I} * 1`)} = <b>32</b>, et ${NW(`1 * 2${I} = 2`)}. La loi n’est pas commutative.`,
    pieges:[[2,`2, c’est ${NW(`1 * 2${I}`)}. Ici, le premier nombre est 2${I} : ${NW(`${Y} = 2`)} et ${NW(`${X}′ = 1`)}.`],[10,`Tu as calculé 5 × 2. ${sup(Y,5)} veut dire ${NW('2 × 2 × 2 × 2 × 2')}.`]],
    sinon:`Premier nombre : ${NW(`${X} = 0`)}, ${NW(`${Y} = 2`)}. Second : ${NW(`${X}′ = 1`)}, ${NW(`${Y}′ = 0`)}. Remplace dans ${NW(`${X}${Y}′ + ${sup(Y,5)}${X}′`)}.`},
  matrices:{nom:'la case',ex:'7',val:[11],p:{n:2},bon:`Première ligne (1 ; 2), seconde colonne (3 ; 4) : ${NW('1 × 3 + 2 × 4')} = <b>11</b>.`,
    pieges:[[5,'Tu as ajouté les deux cases du haut à droite. Ici, on multiplie : une ligne avec une colonne.'],[6,'Tu as multiplié les deux cases du haut à droite. On prend la ligne et la colonne entières.'],[3,`Il manque un terme : ${NW('1 × 3')}, puis ${NW('2 × 4')}.`],[8,`Il manque un terme : ${NW('1 × 3')}, puis ${NW('2 × 4')}.`]],
    sinon:'Première ligne : 1 et 2. Seconde colonne : 3 et 4. Multiplie deux à deux, puis ajoute.'},
  'seul-neutre':{cases:1,ex:'2',val:[1,0,0,1],p:{n:4},bon:`${NW('φ(1) = M(1)')} : la première ligne est <b>1 ; 0</b>, la seconde est <b>0 ; 1</b>. Le neutre de départ est 1, celui de ×.`,
    pieges:[[[1,-1,0,0],'C’est M(0). Mais 0 n’est pas dans ℝ*, et le neutre de × est 1.'],[[0,0,0,0],'La matrice nulle est le neutre de +. Ici, la loi est ×.'],[[1,1,1,1],`Prends l’image du neutre : remplace ${X} par 1 dans ${NW(`M(${X})`)}.`]],
    sinon:`Le neutre est φ(1). Remplace ${X} par 1 dans les quatre cases de ${NW(`M(${X})`)}.`}
};
STEPS.forEach(st=>{if(st.ctl==='calc'){st.needLabel='Calcule d’abord';st.need=()=>!!(ST.calc[st.cle]&&ST.calc[st.cle].ok);}});

// le test de « Ce qu'il faut savoir », réussi du premier coup : on peut passer le rappel
function majSaut(){const z=root.querySelector('#saut'),st=ctx.etape();if(!z||!st||st.cle!=='sav-test')return;
  if(ctx.juste('sav-test')===true&&!z.innerHTML)z.innerHTML=`<p class="ctl-note">${ty('Tu connais la règle : tu peux passer le rappel.')}</p><button type="button" class="lg-saut" data-aller="composer">Passer à la suite →</button>`;}
const CTL={
  saut:{html:()=>'<div id="saut"></div>',init(){majSaut();}},
  // répéter un geste : changer de geste repart de la position de départ ; un geste fait deux fois compte
  gestes:{html:()=>`<div class="ctl sg-gestes">${[['P',P1],['C',P2],['T',P3]].map(([k,t])=>`<button type="button" class="ctl-btn alt" data-g="${k}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div><p class="ctl-note" id="gfb" aria-live="polite"></p>`,
    init(){const sc=scenes.matelas,L=[...root.querySelectorAll('[data-g]')],fb=$('#gfb');let joue=false;
      const dire=()=>{const s=ST.serie,n=s.length;fb.innerHTML=ty(!n?'Le matelas est au départ. Choisis un geste.':n%2?'Refais le même geste. Où arrives-tu ?':ST.gestes.length>=2?'Deux fois le même geste : retour au départ.':'Tu es revenu au départ. Essaie un autre geste.');};
      const maj=()=>{L.forEach(b=>{b.disabled=joue||(ST.gestes.length<2&&ST.gestes.includes(b.dataset.g));});};
      sc.p.suite=ST.serie;sc.p.u=ST.serie.length;sc.render();dire();maj();
      L.forEach(b=>b.addEventListener('click',()=>{if(joue)return;const g=b.dataset.g;
        if(ST.serie[0]!==g||ST.serie.length>=8)ST.serie='';
        const u=ST.serie.length;ST.serie+=g;joue=true;maj();ctx.stop();sc.p.suite=ST.serie;sc.p.u=u;sc.render();
        if(ST.serie.length>=2&&!ST.gestes.includes(g))ST.gestes.push(g);ctx.memoriser();
        const fin=()=>{joue=false;const st=ctx.etape();if(!st||st.cle!=='matelas')return;sc.p.u=ST.serie.length;sc.render();dire();maj();ctx.majNav();};
        ctx.tween(sc,{u:u+1},1000).then(fin,fin);}));}},
  // remplir trois cases : un mauvais choix s'éteint jusqu'à la bonne réponse
  cases:{html:()=>`<div class="ctl sg-cases">${T.GESTES.map(k=>`<button type="button" class="ctl-btn alt" data-c="${k}" aria-label="Le geste ${k}">${k}</button>`).join('')}</div><p class="ctl-note" id="rfb" aria-live="polite"></p>`,
    init(){const sc=scenes.tables,L=[...root.querySelectorAll('[data-c]')],fb=$('#rfb');
      const pose=()=>{const n=ST.cases,c=CASES[n],lg=c?c[2]:'la table est complète';Object.assign(sc.p,{vide:vide(n),sel:c?c[0]:'',lg,lo:1});sc.render();L.forEach(b=>{b.disabled=!c;});};
      const dit=n=>{const c=CASES[n-1];return c?`${c[2]} = <b>${c[1]}</b> : ${c[3]}.`:'';};
      pose();fb.innerHTML=ty(ST.cases?dit(ST.cases):'Première case : P, puis T. Suis la face et le bout.');
      L.forEach(b=>b.addEventListener('click',()=>{const c=CASES[ST.cases];if(!c)return;
        if(b.dataset.c===c[1]){ST.cases++;ctx.memoriser();ctx.stop();pose();fb.innerHTML=ty(dit(ST.cases)+(CASES[ST.cases]?` À toi : ${CASES[ST.cases][2]}.`:' La table est complète.'));ctx.majNav();}
        else{b.disabled=true;fb.innerHTML=ty(`${b.dataset.c} ne convient pas. Compte : la face change-t-elle une fois ou deux ? Et le bout ?`);}
        ctx.voir(fb);}));}},
  // un calcul à faire : l'élève tape sa valeur (ou les quatre cases d'une matrice)
  calc:{html:st=>{const C=CALC[st.cle],inp=(i,l)=>`<input class="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="${l}"${C.cases?'':` id="cin" placeholder="par exemple ${C.ex}"`}>`;
      return `<div class="ctl">${C.cases?`<div class="sg-mat" role="group" aria-label="Les quatre cases de la matrice">${['en haut à gauche','en haut à droite','en bas à gauche','en bas à droite'].map((l,i)=>inp(i,l)).join('')}</div>`:`<label class="saisie"><span>${C.nom} =</span>${inp(0,'Ta réponse')}${C.unite?`<span class="unite">${C.unite}</span>`:''}</label>`}<div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`;},
    init(st){const C=CALC[st.cle],c=ST.calc[st.cle]||(ST.calc[st.cle]={ok:false,vu:false,val:[],essais:0}),L=[...root.querySelectorAll('.cin')],ok=$('#cok'),voir=$('#cvoir'),fb=$('#cfb'),sc=scenes[st.scene];
      const bon=()=>ctx.html(C.bon),juste=(v,r)=>r.every((x,i)=>proche(v[i],x,{abs:1e-9}));
      const fini=anime=>{[...L,ok,voir].forEach(x=>{x.disabled=true;});if(c.vu)root.querySelector('.saisie,.sg-mat').hidden=true;ok.hidden=voir.hidden=true;ctx.stop();ctx.majNav();
        if(anime)ctx.tween(sc,C.p,900);else{Object.assign(sc.p,C.p);sc.render();}};
      if(c.ok){L.forEach((x,i)=>{x.value=c.val[i]||'';});fb.innerHTML=bon();fini(false);}
      const plein=()=>L.every(x=>x.value.trim());
      L.forEach(x=>x.addEventListener('input',()=>{ok.disabled=!plein();}));
      const tester=()=>{const v=L.map(x=>lireNombre(x.value.replace(/\s*h(eures?)?\s*$/i,'')));
        if(!v.every(Number.isFinite)){fb.innerHTML=ty(`Écris un nombre réel, par exemple ${C.ex}.`);ctx.voir(fb);return;}
        if(juste(v,C.val)){c.ok=true;c.val=L.map(x=>x.value);ctx.memoriser();fb.innerHTML=`Oui. ${bon()}`;fini(true);$('#next').focus();}
        else{c.essais++;ctx.memoriser();const p=C.pieges.find(([x])=>juste(v,[].concat(x)));fb.innerHTML=ctx.html(`<b>Pas tout à fait.</b> ${p?p[1]:C.sinon}`);}
        ctx.voir(fb);};
      ok.addEventListener('click',tester);
      L.forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'&&plein()){e.preventDefault();tester();}}));
      voir.addEventListener('click',()=>{c.ok=c.vu=true;ctx.memoriser();fb.innerHTML=bon();fini(true);ctx.voir(fb);$('#next').focus();});}}
};
const surClicL=e=>{const b=e.target.closest&&e.target.closest('[data-aller]');
  if(b&&root.contains(b)){const i=STEPS.findIndex(s=>s.cle===b.dataset.aller);if(i>=0)ctx.aller(i);return;}
  setTimeout(majSaut,0);};
const surToucheL=()=>setTimeout(majSaut,0);
root.addEventListener('click',surClicL);window.addEventListener('keydown',surToucheL);

return {BEATS,STEPS,CTL,mots,profileHTML,autrement:AUTREMENT,
  etat:()=>({gestes:ST.gestes,serie:ST.serie,cases:ST.cases,calc:ST.calc}),
  retablir(o){ST.gestes=Array.isArray(o.gestes)?o.gestes.filter(g=>'PCT'.includes(g)):[];ST.serie=typeof o.serie==='string'&&/^(P*|C*|T*)$/.test(o.serie)?o.serie:'';
    ST.cases=Number.isInteger(o.cases)&&o.cases>=0&&o.cases<=CASES.length?o.cases:0;ST.calc=o.calc&&typeof o.calc==='object'?o.calc:{};},
  reset(){neuf();},
  plain:s=>s.replace(/⇔/g,' équivaut à ').replace(/≠/g,' différent de ').replace(/∈/g,' appartient à ').replace(/⊂/g,' inclus dans ').replace(/ℝ/g,' R ').replace(/ℂ/g,' C ').replace(/ℤ/g,' Z ').replace(/ℕ/g,' N ').replace(/′/g,' prime '),
  demonter(){root.removeEventListener('click',surClicL);window.removeEventListener('keydown',surToucheL);}};
});
}
