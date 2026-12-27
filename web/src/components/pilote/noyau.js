/* eslint-disable */
// @ts-nocheck
/**
 * Noyau commun des leçons pilotes (refonte 2026-10, deuxième version).
 *
 * Une leçon pilote = des scènes SVG à paramètres interpolés + un script
 * d'étapes. Ce noyau fait tout le reste, une seule fois pour toutes les
 * leçons : le déroulé (Suivant / Retour / clavier), l'enchaînement des états
 * de scène, les paris, les questions « Vérifie », le panneau de texte, la
 * voix, KaTeX, les fiches de mots et les dérivations ligne par ligne.
 *
 * Usage : monterLecon(root, ctx => ({ BEATS, STEPS, CTL, mots, profileHTML,
 * reset, plain, touche })) — la fonction reçoit les outils (E, scene, S…),
 * construit ses scènes, et rend son script.
 *
 * Une étape :
 *   { cle, beat, scene, tag, set, seq, d,
 *     text,      // chaîne, ou liste de phrases ; une phrase { t, a: k }
 *                // n'apparaît qu'au début de la k-ième image de `seq`
 *     tex,       // [[tex, texte de repli]] : formules affichées
 *     deriv,     // [{ tex, alt, r, p }] : une ligne de calcul à la fois,
 *                // chacune avec sa raison ; « Suivant » révèle la suivante
 *     pari,      // { opts: [{ t, fb, ok?, indice? }], reveal, apres, label, fixe? }
 *     verifie,   // comme un pari avec une bonne réponse : la question de
 *                // compréhension de fin de partie
 *                // Une question (une option `ok`) : ses options sont mélangées à
 *                // chaque séance, sauf `fixe: true` (options ordonnées : des
 *                // durées, des pourcentages). Une première erreur donne l'`indice`
 *                // de l'option choisie (l'erreur nommée, sans la réponse) et un
 *                // second essai ; la réponse vient après. Un pari n'est jamais noté.
 *                // `autrement` (rangé par clé d'étape dans `<leçon>-autrement.js`) : la même idée par un autre chemin (un cas plus simple, un objet qu'on
 *                // compte, un pas de moins). Après deux erreurs, un bouton la propose ; quand l'élève
 *                // refait ses erreurs et se trompe encore, elle remplace l'indice : elle ne donne donc
 *                // jamais la réponse à cocher.
 *                // Un pari (aucune option `ok`) porte `vrai: true` sur l'option que la leçon
 *                // établit : elle est marquée d'un ✓ après le choix, sans rien changer à la note,
 *                // au journal ni au bilan. `tranche: 'cle'` : la leçon garde sa réponse pour cette
 *                // étape plus loin ; la marque attend que l'élève l'ait atteinte. `apresScene: true` :
 *                // le retour renvoie à l'expérience (« Pari noté. Regarde… ») ; la marque attend la fin
 *                // de `reveal`, ou paraît tout de suite si l'élève la passe. Si aucune option,
 *                // ou plusieurs, sont défendables : pas de `vrai`, et la raison dans `sansMarque`
 *                // (tenu par scripts/pilotes-paris.mjs).
 *     jumelle,   // dans `pari`, pour une question : { text, opts } : la même idée, d'autres nombres. Posée après
 *                // l'explication quand l'élève s'est trompé deux fois. Un seul essai, puis on continue : elle ne bloque
 *                // personne. Sans jumelle, la question manquée revient une fois, plus loin (« On y revient »).
 *     redige,    // une réponse écrite sur papier : { sur, consigne, indices, lignes: [{ t, p }], note, p }.
 *               // `p` : ce que la scène montre quand on compare. L'élève écrit,
 *                // puis coche ce qu'il a vraiment écrit en face du modèle. `sur` = la somme des `p`.
 *     // `quitter()`, rendu par la leçon : appelé avant chaque changement d'étape (un geste en cours s'arrête)
 *     cadreToile, // [x, y, l, h] : le cadre de la scène à cette étape, à la place de celui de cadrages.json
 *     ctl, need, html, say }
 * Dans le texte, [[cle|mot affiché]] ouvre la fiche du mot `cle`.
 */
import katex from "katex";
import { journal } from "@/lib/journal";
import CADRES from "./cadrages.json";

export function monterLecon(root, construire) {

/* ---------- outils ---------- */
const NS='http://www.w3.org/2000/svg';
const svg=root.querySelector('[data-pilote-scene]');
const $=s=>root.querySelector(s);
function E(tag,attrs,parent){const e=document.createElementNS(NS,tag);if(attrs)for(const k in attrs){if(k==='text')e.textContent=attrs[k];else e.setAttribute(k,attrs[k]);}(parent||svg).appendChild(e);return e;}
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function fr(x,d=2){const s=Math.abs(x).toFixed(d);return (x<0&&Number(s)!==0?'−':'')+s.replace('.',',');}
const ty=s=>String(s).replace(/ ([?!;:»])/g,' $1').replace(/« /g,'« ');
// panneau seulement (HTML) : un mot à trait d'union ne se coupe pas, un opérateur ne commence
// pas une ligne, « ln 2 » reste soudé. Hors des balises et des [[fiches]].
const typo=h=>String(h).split(/(<[^>]+>|\[\[[^\]]*\]\])/).map((p,i)=>i%2?p:p
  .replace(/([A-Za-zÀ-ÖØ-öø-ÿ\u0370-\u03FF’']+(?:-[A-Za-zÀ-ÖØ-öø-ÿ\u0370-\u03FF]+)+)/g,'<span class="nw">$1</span>')
  .replace(/ ([×÷=+−→≈≤≥]|&lt;|&gt;)/g,'\u00A0$1')
  .replace(/\b(ln|log|exp) (?=\S)/g,'$1\u00A0')
  // un point (1 ; 2 ; 3) ou un intervalle [0 ; 3] ne se coupe pas après le point-virgule
  .replace(/(\u202F;) (?=[−-]?\d[\d,/]*(?:\u202F;|[)\]\[]))/g,'$1\u00A0')).join('');
const tyP=s=>typo(ty(s));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const TEL=matchMedia('(max-width: 899px)');
const wait=ms=>new Promise(r=>setTimeout(r,RM.matches?0:ms));
let run=0;const hooks={};
function parts(t,str){String(str).split(/(_[^_]+_)/).forEach(part=>{if(!part)return;const sp=E('tspan',{},t);if(part[0]==='_'&&part.length>2){sp.textContent=part.slice(1,-1);sp.setAttribute('font-style','italic');}else sp.textContent=part;});}
function mtext(parent,x,y,str,cls,anchor){const t=E('text',{x,y,class:cls,'text-anchor':anchor||'start'},parent);parts(t,ty(str));return t;}
function setMT(t,str){if(t.__s===str)return;t.__s=str;t.textContent='';parts(t,ty(str));}
function svgPt(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}
function show(el,o){el.style.opacity=o;}

/* ---------- le texte des scènes au téléphone ----------
   Les scènes sont dessinées sur une toile de 1000 unités : à 390 px de large, une étiquette de 15 à
   18 unités tombe à 6 ou 7 px. Sous 640 px, chaque texte de la scène remonte à 12 px réels au moins
   (jamais réduit) ; l'ordinateur ne change pas. La taille d'origine est lue sur le style calculé, avant
   notre réglage ; le réglage (inline, `important`) s'efface quand l'écran s'élargit. */
const PLANCHER=12,PETIT=matchMedia('(max-width: 639px)');
const echelle=()=>{const m=svg.getScreenCTM();return m?Math.hypot(m.a,m.b):0;};
// Un exposant, un indice, une flèche de vecteur : un <tspan> en taille absolue (0,7 × la taille du texte) avec des
// décalages en unités de la toile. Le plancher remontait le texte et pas lui : « x² » se lisait à 11 px avec un 2 de
// 4 px. Quand le texte est plus grand que la taille pour laquelle ils ont été calculés (`t.__fs`), remonté par le
// plancher ou par une feuille de style, tailles et décalages passent en em : ils suivent sa taille, `degonfler` compris. Une leçon qui règle déjà ses exposants (feuille de style, em, data-d0) est laissée telle quelle.
// Grossi, un exposant monte un peu moins haut (× MONTEE) : il ne touche pas la ligne du dessus.
const EXPOSANT=.78,MONTEE=.76;
function exposants(t){
  const L=[...t.querySelectorAll('tspan')],pris=L.filter(x=>x.__exp);
  if(!pris.length&&!(PETIT.matches&&L.some(x=>x.hasAttribute('font-size'))))return;
  const fs0=t.__fs||t.__fs0;
  if(!PETIT.matches||!fs0||t.__mien==null&&parseFloat(getComputedStyle(t).fontSize)<=fs0*1.05){pris.forEach(x=>{const o=x.__exp;x.style.fontSize='';for(const a of ['dy','dx'])if(o[a]!=null)x.setAttribute(a,o[a]);x.__exp=null;});return;}
  const num=(x,a)=>{const v=x.getAttribute(a);return v!=null&&/^-?[\d.]+$/.test(v)?+v:null;};
  const neufs=L.filter(x=>!x.__exp),petits=neufs.filter(x=>num(x,'font-size')!=null&&num(x,'font-size')<fs0*.95);
  if(!petits.length||neufs.some(x=>x.dataset.d0!=null)||petits.some(x=>Math.abs(parseFloat(getComputedStyle(x).fontSize)-num(x,'font-size'))>.5))return;
  const m=L.some(x=>x.textContent==='→')?1:MONTEE;
  neufs.forEach(x=>{const dy=num(x,'dy'),dx=num(x,'dx'),petit=petits.includes(x);if(!petit&&dy==null&&dx==null)return;
    // la flèche d'un vecteur garde sa proportion : son décalage est calé sur la lettre qu'elle coiffe
    const q=petit?num(x,'font-size')/fs0:1,taille=petit&&x.textContent!=='→'?Math.max(EXPOSANT,q):q;
    x.__exp={dy:x.getAttribute('dy'),dx:x.getAttribute('dx')};
    if(petit)x.style.fontSize=taille.toFixed(3)+'em';
    if(dy!=null)x.setAttribute('dy',(dy*m/fs0/taille).toFixed(3)+'em');
    if(dx!=null)x.setAttribute('dx',(dx/fs0/taille).toFixed(3)+'em');});
}
function planchert(t,k){remonter(t,k);exposants(t);tenir(t,k);}
function remonter(t,k){
  const cur=t.style.getPropertyValue('font-size'),mien=t.__mien!=null&&cur===t.__mien&&t.style.getPropertyPriority('font-size')==='important';
  if(!PETIT.matches||!(k>0)){if(mien){t.style.removeProperty('font-size');if(t.__orig)t.style.fontSize=t.__orig;t.__mien=null;t.__orig=null;}if(t.__push){t.style.transform='';t.__push=0;}return;}
  if(mien&&t.__k===k)return;
  if(mien){t.style.removeProperty('font-size');if(t.__orig)t.style.fontSize=t.__orig;}else t.__orig=cur;
  const fs=parseFloat(getComputedStyle(t).fontSize),vise=PLANCHER/k;
  if(!(fs>0)||fs>=vise){t.__mien=null;t.__k=k;return;}
  const v=vise.toFixed(1)+'px';t.style.setProperty('font-size',v,'important');t.__mien=t.style.getPropertyValue('font-size');t.__k=k;t.__fs0=fs;t.__fsu=vise;
}
// Un texte grossi qui en touche un autre se range de lui-même, dans cet ordre : s'il est la ligne du bas d'une
// pile (un titre et son sous-titre), il descend de quelques unités (au plus 14 de plus que la ligne du dessus, jamais s'il porte déjà une
// transformation) ; sinon le plus léger des deux redescend par pas de 1,2 px réel, jamais sous sa taille
// d'origine. Mieux vaut un texte petit qu'un texte illisible. À chaque étape on repart de la taille
// plancher, une fois la scène posée.
// Un texte que la feuille de style grossit au téléphone (`t.__mien` nul) et qui sort du cadre redescend aussi, jusqu'à 10 px.
const POUSSEE_MAX=14,LISIBLE=10;
function visibleT(t,fin){let op=1,el=t;while(el&&el!==fin){const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return false;op*=Number(cs.opacity);el=el.parentElement;}return op>=.3;}
// la boîte d'une ligne, sans ce que ses exposants et ses indices dépassent : leurs dessins tiennent dans la hauteur du
// texte, seules leurs boîtes en sortent, et deux lignes d'une pile se repousseraient pour rien
function boite(t){
  const r=t.getBoundingClientRect(),L=[...t.querySelectorAll('tspan')];if(!L.some(x=>x.__exp))return r;
  const C=L.filter(x=>x.textContent.trim()&&!x.style.fontSize).map(x=>x.getBoundingClientRect());if(!C.length)return r;
  const top=Math.min(...C.map(c=>c.top)),bottom=Math.max(...C.map(c=>c.bottom));
  return {left:r.left,right:r.right,width:r.width,top,bottom,height:bottom-top};
}
// `ranger` attend que la scène soit posée : pendant une longue animation (le bilan final, ligne après ligne), une ligne
// trop large restait coupée plusieurs secondes. Elle prend tout de suite la taille où elle tient, par les mêmes pas de
// 1,2 px : quand `ranger` passe, elle ne saute pas. Une fois par texte et par échelle, et de nouveau quand la police
// arrive : celle de secours est plus étroite.
let police=0;const surPolice=()=>{police++;if(curScene)curScene.g.querySelectorAll('text').forEach(planTexte);};
function tenir(t,k){
  if(!PETIT.matches||!(k>0)||!curScene||!curScene.g.contains(t))return;
  const cle=`${police}|${k}|${t.textContent}`;if(t.__tenu===cle)return;
  const c=svg.parentElement.getBoundingClientRect(),b=t.getBoundingClientRect();if(b.width<=1)return;t.__tenu=cle;
  // une ligne qui entre en glissant depuis la gauche est mesurée à sa place d'arrivée
  const g=/^translate\(-([\d.]+)/.exec(t.parentElement.getAttribute('transform')||''),dx=g&&+g[1]<=20?+g[1]*k:0;
  const l=b.left+dx-c.left-2,r=c.right-2-b.right-dx;if(l>=0&&r>=0)return;
  const an=getComputedStyle(t).textAnchor,place=an==='middle'?b.width+2*Math.min(l,r):an==='end'?b.width+l:b.width+r;
  const fs=parseFloat(getComputedStyle(t).fontSize),mien=t.__mien!=null,bas=mien?t.__fs0:LISIBLE/k;if(fs<=bas+.5/k)return;
  const pas=Math.ceil(fs*(1-Math.max(place,0)/b.width)*k/1.2-1e-6)*1.2/k,v=Math.max(bas,fs-pas);
  if(!mien){t.__orig=t.style.fontSize;t.__fs0=bas;t.__k=k;}
  t.style.setProperty('font-size',v.toFixed(1)+'px','important');t.__mien=t.style.getPropertyValue('font-size');t.__fsu=v;
}
// Une longue pile (un bilan de quatorze lignes) ne se range pas en poussant : les dernières lignes sortiraient du cadre et les
// numéros ne seraient plus en face de leur ligne. On repart alors d'une taille un peu plus petite pour toute la scène.
const DERIVE_MAX=20;
function degonfler(){for(let essai=0;essai<7;essai++)if(!ranger(1-.06*essai))break;}
// rend vrai si le rangement déborde en bas ou dérive trop
function ranger(part){
  if(!PETIT.matches||!curScene)return;const k=echelle();if(!(k>0))return;
  const T=[];curScene.g.querySelectorAll('text').forEach(t=>{if(t.textContent.trim()&&visibleT(t,svg))T.push(t);});
  const vise=PLANCHER/k*part;
  T.forEach(t=>{if(t.__mien!=null&&t.__fs0){const v=Math.max(t.__fs0,vise);t.style.setProperty('font-size',v.toFixed(1)+'px','important');t.__mien=t.style.getPropertyValue('font-size');t.__fsu=v;}if(t.__push){t.style.transform='';t.__push=0;}});
  // qui redescend en premier : le plus léger, puis le plus petit à l'origine, puis le plus long
  const cle=t=>(parseFloat(getComputedStyle(t).fontWeight)>=600?1e6:0)+(t.__fs0||t.__fsu||0)*1e3-t.textContent.length;
  const reste=t=>t.__mien!=null&&t.__fsu>t.__fs0+.05;
  // la place d'origine dit qui est au-dessus de qui : une ligne poussée loin sur la suivante reste la ligne du dessus
  const cadre=svg.parentElement.getBoundingClientRect();
  const mil0=T.map(t=>{const b=boite(t);return (b.top+b.bottom)/2;});
  // grossi, le titre d'une figure passait sous le bord du haut et se lisait rogné : il descend d'autant, et pousse sa pile
  const haut0=svg.getBoundingClientRect().top;
  T.forEach(t=>{if(t.getAttribute('transform'))return;const b=boite(t),du=(haut0+1-b.top-.15*b.height)/k;
    if(b.width>1&&b.bottom>haut0&&du>0){t.__push=Math.min(du,POUSSEE_MAX);t.style.transform='translateY('+t.__push.toFixed(1)+'px)';}});
  for(let tour=0;tour<20;tour++){
    const R=T.map(boite),vic=new Set(),pousse=new Map();
    for(let i=0;i<T.length;i++){const a=R[i];if(a.width<1)continue;
      // un texte grossi qui sort du cadre se lit coupé : il redescend jusqu'à tenir
      if(a.right>cadre.right-2||a.left<cadre.left+2){
        if(T[i].__mien==null){const fs=parseFloat(getComputedStyle(T[i]).fontSize);if(fs*k>LISIBLE+.5){T[i].__orig=T[i].style.fontSize;T[i].__fs0=LISIBLE/k;T[i].__fsu=fs;T[i].__mien='';T[i].__k=k;}}
        if(reste(T[i]))vic.add(T[i]);}
      for(let j=i+1;j<T.length;j++){const c=R[j];if(c.width<1)continue;
        const w=Math.min(a.right,c.right)-Math.max(a.left,c.left),h=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);
        // sur la même ligne, deux étiquettes longues qui se mordent d'une lettre ne partagent que 5 % de leur surface :
        // elles se lisent collées quand même
        const ligne=h>.6*Math.min(a.height,c.height),dessus=mil0[i]<=mil0[j];
        if(!(ligne?w>0:w>1&&h>2&&w*h/Math.min(a.width*a.height,c.width*c.height)>.12))continue;
        if(T[i].__mien==null&&T[j].__mien==null)continue;
        const [haut,bas]=dessus?[T[i],T[j]]:[T[j],T[i]],pile=Math.abs(mil0[i]-mil0[j])>.4*Math.min(a.height,c.height);
        const du=((dessus?a.bottom-c.top:c.bottom-a.top)+1)/k;
        if(pile&&!bas.getAttribute('transform')&&(bas.__push||0)+du<=POUSSEE_MAX+(haut.__push||0)){pousse.set(bas,Math.max(pousse.get(bas)||0,du));continue;}
        const dues=[T[i],T[j]].filter(reste).sort((x,y)=>cle(x)-cle(y));if(dues.length)vic.add(dues[0]);
        // deux jumelles (même taille d'origine, même graisse : deux têtes de colonne) descendent ensemble
        if(dues.length>1&&dues[0].__fs0===dues[1].__fs0&&getComputedStyle(dues[0]).fontWeight===getComputedStyle(dues[1]).fontWeight)vic.add(dues[1]);}}
    if(!vic.size&&!pousse.size)break;
    pousse.forEach((du,t)=>{t.__push=(t.__push||0)+du;t.style.transform='translateY('+t.__push.toFixed(1)+'px)';});
    vic.forEach(t=>{const cur=t.__fsu,cible=Math.max(t.__fs0,cur-1.2/k);t.style.setProperty('font-size',cible.toFixed(1)+'px','important');t.__mien=t.style.getPropertyValue('font-size');t.__fsu=cible;});
  }
  // une étiquette seule qui glisse ne vaut pas de réduire toute la scène : il faut une pile (trois lignes loin de leur
  // place, ou les lignes d'un tableau qui glissent toutes un peu et se posent sur ses traits)
  const glisse=d=>T.filter(t=>t.__push>d).length;
  return glisse(DERIVE_MAX)>2||glisse(8)>7||T.some(t=>t.__push&&boite(t).bottom>cadre.bottom-1);
}
let degTimer=0;const planDegonfle=()=>{clearTimeout(degTimer);degTimer=setTimeout(degonfler,120);};

const touches=new Set();let rafT=0;
function planTexte(t){touches.add(t);if(!rafT)rafT=requestAnimationFrame(()=>{rafT=0;const k=echelle();touches.forEach(x=>{if(x.isConnected)planchert(x,k);});touches.clear();planDegonfle();});}
function tousLesTextes(){svg.querySelectorAll('text').forEach(planTexte);}
const obsTexte=new MutationObserver(recs=>{for(const r of recs){
  if(r.type==='attributes'){const t=r.target;if(t.tagName==='text'&&!(t.__mien!=null&&t.style.getPropertyPriority('font-size')==='important'&&t.style.getPropertyValue('font-size')===t.__mien))planTexte(t);continue;}
  // un texte réécrit (une valeur qui défile) : ses exposants neufs se règlent avant l'image suivante
  if(r.target.tagName==='text'){exposants(r.target);continue;}
  if(r.target.tagName==='tspan')continue;
  r.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='text')planTexte(n);else if(n.querySelectorAll)n.querySelectorAll('text').forEach(planTexte);});}});
obsTexte.observe(svg,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
// une figure réduite (une question longue au téléphone) garde son titre et laisse tomber son sous-titre : à 12 px, ils se toucheraient
const COURTE=.36;
const surEchelle=()=>{const k=echelle();root.classList.toggle('scene-courte',PETIT.matches&&k>0&&k<COURTE);touches.clear();tousLesTextes();};
const obsTaille=typeof ResizeObserver!=='undefined'?new ResizeObserver(surEchelle):null;if(obsTaille)obsTaille.observe(svg);
PETIT.addEventListener&&PETIT.addEventListener('change',surEchelle);

const defs=E('defs');
const mk=E('marker',{id:'arw',viewBox:'0 0 10 10',refX:'8',refY:'5',markerWidth:'8',markerHeight:'8',orient:'auto-start-reverse'},defs);
E('path',{d:'M0 0L10 5L0 10z',class:'s-dim'},mk);

/* ---------- le cadre d'une scène ----------
   Une scène est dessinée sur une toile de 1000 × 720, souvent avec de grandes marges. `cadrages.json` donne, pour chaque
   scène, le rectangle qui contient tout ce qu'elle montre au fil de la leçon (mesuré dans le navigateur par
   scripts/pilotes-cadrage.mjs) : la figure remplit la place qu'on lui donne, au téléphone comme sur grand écran. Un cadre par
   scène et par partie, jamais par étape : la figure ne change pas d'échelle pendant qu'on la suit. D'une partie à la
   suivante, dans la même scène, le cadre glisse. */
const TOILE=[0,0,1000,720];let cadre=TOILE,rafC=0;
function cadrer(st,sc,fresh){
  let c=st.cadreToile||sc.cadreToile||(CADRES[root.dataset.pilote]||{})[`${sc.id}@${st.beat}`]||TOILE;
  // sur grand écran, un cadre trop serré donnerait des textes plus gros que le titre de la page
  if(!TEL.matches&&!st.cadreToile&&!sc.cadreToile)c=[[0,2,820,1000],[1,3,590,720]].reduce((v,[i,j,min,max])=>{if(v[j]<min){v[i]=clamp(v[i]+v[j]/2-min/2,0,max-min);v[j]=min;}return v;},[...c]);
  if(c.join()===cadre.join())return;
  const a=cadre;cadre=c;cancelAnimationFrame(rafC);const poser=v=>svg.setAttribute('viewBox',v.map(x=>x.toFixed(1)).join(' '));
  if(fresh||RM.matches){poser(c);surEchelle();return;}
  const t0=performance.now(),d=520,pas=now=>{const t=clamp((now-t0)/d,0,1),k=ease(t);poser(a.map((x,i)=>lerp(x,c[i],k)));if(t<1)rafC=requestAnimationFrame(pas);else surEchelle();};
  rafC=requestAnimationFrame(pas);
}

const scenes={};
function scene(id,def){const g=E('g',{class:'scene'});g.style.opacity=0;const s=Object.assign({id,g},def);s.defaults={...def.p};s.p={...def.p};s.build(g);g.querySelectorAll('text.t-sous').forEach(t=>{if(+t.getAttribute('y')<=100&&t.getAttribute('text-anchor')==='middle')t.classList.add('sous-titre');});s.render();scenes[id]=s;return s;}

/* état de l'élève : réponses (par clé d'étape), lignes vues, étapes vues */
const NOM=root.dataset.pilote||'lecon';
const S={ans:{},first:{},lignes:{},vu:{},essais:{},refait:{},jum:{},red:{},repose:{}};
let STEPS=[],cur=-1,loin=0; // loin : l'étape la plus avancée déjà atteinte
let enScene=null; // la clé du pari dont l'expérience tourne encore : sa marque attend la fin
const parCle={};
const ctx={root,svg,$,E,defs,lerp,clamp,ease,fr,ty,esc,RM,wait,show,mtext,setMT,svgPt,scene,scenes,hooks,S,
  stop:()=>{run++;},
  etape:()=>STEPS[cur],
  aller:i=>go(i),
  rep:cle=>S.ans[cle],
  juste:cle=>{const st=parCle[cle];if(!st||!st.pari||S.first[cle]==null)return null;return !!st.pari.opts[S.first[cle]].ok;},
  // le bilan de fin de leçon, le même partout : toutes les questions notées (une option `ok`), jamais un pari. Il compte
  // celles que l'élève a faites et dit combien il en reste : une partie sautée (hors de sa filière) n'est pas une erreur.
  // Les questions manquées ont leur liste, juste dessous (« Tes erreurs », refaireHTML). Tenu par scripts/pilotes-paris.mjs
  bilan:()=>{const V=STEPS.filter(st=>st.pari&&isQuiz(st.pari)),F=V.filter(st=>ctx.juste(st.k)!=null),n=F.filter(st=>ctx.juste(st.k)).length,d=V.length-F.length;
    return {phrase:F.length?`Questions réussies du premier coup : <b>${n} sur ${F.length}</b>${d?` (${d} pas encore faite${d>1?'s':''})`:''}.`:`Tu n’as pas encore répondu aux ${V.length} questions de cette leçon.`};},
  renderMath:r=>renderMath(r),
  say:t=>say(t),
  plain:t=>plain(t),
  // « Suivant » relu après un geste de l'élève (étapes à `need`)
  majNav:()=>updateNav(),
  // un geste de l'élève est fini : `etat()` de la leçon entre dans la mémoire de l'appareil (`retablir(o)` la relit)
  memoriser:()=>memoriser(),
  // un texte de geste passe par les mêmes règles que le panneau (fiches de mots comprises)
  html:h=>motsHTML(tyP(h)),
  // une animation de scène annulée par le prochain changement d'étape
  tween:(sc,target,d)=>tweenTo(sc,target,d,run),
  voir:(el,fin)=>voir(el,fin),
  // une question reposée (« on y revient », « Refaire ») : le texte de l'étape peut alors taire ce qui ne vaut qu'au premier passage
  revient:()=>!!file};

const L=construire(ctx);
const BEATS=L.BEATS,CTL=L.CTL||{},MOTS=L.mots||{};
STEPS=L.STEPS;

/* chaque étape : identifiant, clé, question normalisée, état de scène hérité */
STEPS.forEach((st,i)=>{
  st.id=i;st.k=st.cle!=null?String(st.cle):String(i);parCle[st.k]=st;
  if(st.verifie)st.pari={label:'Vérifie',...st.verifie,kind:'verifie'};
  if(st.pari&&L.autrement&&L.autrement[st.k])st.pari.autrement=L.autrement[st.k];
  if(st.pari){melanger(st.pari);if(st.pari.jumelle)melanger(st.pari.jumelle);}
});
// l'ordre d'affichage des options : mélangé pour une question, celui de l'auteur pour un pari
function melanger(P){const o=P.opts.map((_,j)=>j);if(isQuiz(P)&&!P.fixe)for(let i=o.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[o[i],o[r]]=[o[r],o[i]];}P.ordre=o;}
// pour les contrôles automatiques (scripts/pilotes-parcours.mjs)
root.__lecon={STEPS,BEATS,S,scenes,};
// ce que l'étape d'avant a révélé dans la même scène, et qu'une question fait revenir en arrière. En glissant, la
// révélation d'avant s'appliquait un instant au contenu neuf : la réponse se lisait 0,2 s avant la question
// (acides et bases, noyaux, méiose, 22 décembre). Ces grandeurs-là s'effacent d'un coup ; le reste glisse.
function aEffacer(st,av,fin){
  if(!st.pari||!av||av.scene!==st.scene)return[];
  const cles=new Set([...(av.seq||[]),...(av.deriv||[]),...((av.pari&&av.pari.reveal)||[]),...(av.redige&&av.redige.p?[av.redige]:[])].flatMap(x=>Object.keys(x.p||{})));
  const nb=k=>typeof fin[k]==='number'&&typeof st.base[k]==='number',B=Object.keys(st.base);
  // un nom, un tableau, un mode change d’un coup : ce qui s’éteint avec lui (de 1 à 0) s’éteint aussi d’un coup
  const change=B.some(k=>!nb(k)&&fin[k]!==st.base[k]);
  return B.filter(k=>nb(k)&&((change&&st.base[k]===0&&fin[k]===1)||(cles.has(k)&&(st.base[k]-fin[k])*(fin[k]-av.base[k])<0)));
}
{const last={};STEPS.forEach((st,i)=>{const sc=scenes[st.scene];const prev=last[st.scene]||{...sc.defaults};st.base={...prev,...(st.set||{})};st.efface=aEffacer(st,STEPS[i-1],prev);st.eteint=st.pari||st.ctl||st.verifie?Object.keys(st.base).filter(k=>st.base[k]===0&&prev[k]===0):[];const f={...st.base};(st.seq||[]).forEach(x=>Object.assign(f,x.p));st.pre={...f};(st.deriv||[]).forEach(x=>x.p&&Object.assign(f,x.p));if(st.pari&&st.pari.reveal)st.pari.reveal.forEach(x=>Object.assign(f,x.p));last[st.scene]=f;});}

/* ---------- animation ---------- */
function tweenTo(sc,target,d,my){
  const from={...sc.p},keys=Object.keys(target).filter(k=>from[k]!==target[k]);
  if(!keys.length)return Promise.resolve();
  if(RM.matches||d<=1)d=0; // d:1 = « posée sans interpolation » : aucune image intermédiaire (une fonction déjà changée, une fenêtre encore à 0)
  return new Promise(res=>{const t0=performance.now();
    const step=now=>{if(my!==run)return res();
      const t=d?Math.max(0,Math.min(1,(now-t0)/d)):1,k=ease(t); // max(0) : la date d'une image est celle de son début, donc parfois avant t0 (téléphone lent) ; à d:1, ease(-3) vaut -108
      for(const key of keys){const a=from[key],b=target[key];sc.p[key]=(t<1&&typeof a==='number'&&typeof b==='number')?lerp(a,b,k):b;} // à la fin, la cible exacte : lerp(−0,7 ; 1,9 ; 1) rend 1,8999999999999997, et « arrivé » restait faux
      sc.render();hooks.frame&&hooks.frame();
      if(t<1)requestAnimationFrame(step);else res();};
    requestAnimationFrame(step);});
}
let curScene=null,tVue=0; // tVue : l'instant où la question en cours est devenue lisible
// lignes d'une dérivation déjà montrées : 1 à la première visite, le compte atteint ensuite (garde au retour)
function lignesVues(st){return S.lignes[st.k]!=null?S.lignes[st.k]:1;}
// une étape à `deriv` ET à question : la question reste cachée tant que « Ligne suivante » n'a pas montré
// toutes les lignes (le kit : les premières lignes dans `deriv`, puis un `pari` sur la suite)
const attend=st=>!!(st.pari&&st.deriv&&lignesVues(st)<st.deriv.length);
async function animate(sc,st,my,fresh){
  // `eteint` : éteint d'après le plan des étapes, mais allumé par un calcul ou un geste réussi juste avant (rien dans `seq` ni
  // dans `reveal` ne le dit). Le résultat d'avant ne doit pas pâlir sur la question suivante.
  const vite=fresh||st.d<=1?[]:[...st.efface,...st.eteint.filter(k=>sc.p[k]===1)];
  if(vite.length){vite.forEach(k=>{sc.p[k]=st.base[k];});sc.render();hooks.frame&&hooks.frame();}
  if(fresh)await wait(300);else await tweenTo(sc,st.base,st.d||750,my);
  const seq=st.seq||[];
  // une séquence ne dure jamais plus de ~6 s : au-delà, toutes ses durées sont réduites d'autant
  const tot=seq.reduce((a,f)=>a+(f.w||0)+(f.d||900),0),fac=tot>6000?6000/tot:1;
  for(let k=0;k<seq.length;k++){const f=seq[k];if(my!==run)return;if(f.w){await wait(f.w*fac);if(my!==run)return;}montrerPhrases(k);await tweenTo(sc,f.p,(f.d||900)*fac,my);}
  if(my!==run)return;
  montrerPhrases(Infinity);
  if(st.deriv){const n=lignesVues(st);for(let j=0;j<n;j++){const x=st.deriv[j];if(x.p){if(my!==run)return;await tweenTo(sc,x.p,x.d||700,my);}}}
  if(st.pari&&st.pari.reveal&&S.ans[st.k]!=null&&resolu(st))for(const f of st.pari.reveal){if(my!==run)return;await tweenTo(sc,f.p,f.d||900,my);}
  if(st.redige&&st.redige.p&&S.red[st.k]&&S.red[st.k].vu){if(my!==run)return;await tweenTo(sc,st.redige.p,700,my);}
  if(my===run){S.vu[st.k]=true;planDegonfle();}
}
function montrerPhrases(k){root.querySelectorAll('#body .say.later').forEach(p=>{if(+p.dataset.a<=k)p.classList.remove('later');});}
function go(i){
  i=clamp(i,0,STEPS.length-1);const st=STEPS[i],sc=scenes[st.scene],my=++run;
  for(const k in hooks)delete hooks[k];
  if(L.quitter)L.quitter();
  enScene=null;
  let fresh=false;
  if(curScene!==sc){if(curScene){curScene.g.style.opacity=0;curScene.g.setAttribute('class','scene sort');}cadrer(st,sc,true);sc.p={...st.base};sc.render();sc.g.style.opacity=1;sc.g.setAttribute('class','scene on');curScene=sc;fresh=true;sc.g.querySelectorAll('text').forEach(planTexte);}else cadrer(st,sc,false);
  if(i!==cur)journal({type:'lecon_etape',notion:NOM,cle:st.k,index:i+1,total:STEPS.length,...(i===STEPS.length-1?{a_reprendre:aReprendre()}:{})});
  cur=i;loin=Math.max(loin,i);tVue=performance.now();renderPanel(st);updateChrome(st);
  animate(sc,st,my,fresh);speak(st);
}

/* ---------- le panneau ---------- */
function phrases(st){const v=typeof st.text==='function'?st.text():st.text;return (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=='').map(x=>typeof x==='string'?{t:x}:x);}
const motsHTML=h=>String(h).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]((?:\u202F|\u00A0)?[:;.,!?»)]+)?/g,(m,c,t,ponct)=>MOTS[c]?`<span class="nw"><button type="button" class="mot" data-mot="${esc(c)}" aria-expanded="false">${t||c}</button>${ponct||''}</span>`:(t||c)+(ponct||''));
const texHTML=t=>`<div class="formula">${t.map(([x,alt])=>`<span class="m" data-display="1" data-tex="${esc(x)}">${esc(alt)}</span>`).join('')}</div>`;
function apresHTML(P){return P.apres&&!(P.apres.premier&&file)?`${P.apres.tex?texHTML(P.apres.tex):''}${P.apres.html?motsHTML(tyP(P.apres.html)):''}`:'';}
// une ligne de calcul : la dernière montrée porte le trait rouge ; les plus anciennes se compactent
// (formule + une ligne de raison, un clic les rouvre) pour que la question reste à l'écran
function classeLigne(j,n,st){return j>=n?'cache':`${!st.pari&&j<n-2?'ancien':''}${j===n-1?' der':''}`;}
function derivHTML(st){const n=lignesVues(st);
  return `<ol class="deriv">${st.deriv.map((x,j)=>`<li class="${classeLigne(j,n,st)}" data-l="${j}"><span class="m" data-display="1" data-tex="${esc(x.tex)}">${esc(x.alt||x.tex)}</span>${x.r?`<span class="raison">${motsHTML(tyP(x.r))}</span>`:''}</li>`).join('')}</ol>`;}
function renderPanel(st){
  $('#kicker').textContent=`${String(st.beat+1).padStart(2,'0')} — ${BEATS[st.beat].name}`;$('#kicker').dataset.tag=st.tag||'';
  const revoir=S.vu[st.k]||RM.matches;
  let h=`<div class="dit">${phrases(st).map(p=>`<p class="say${p.a!=null&&!revoir?' later':''}${p.fort?' fort':''}" data-a="${p.a!=null?p.a:-1}">${motsHTML(tyP(p.t))}</p>`).join('')}</div>`;
  if(st.tex)h+=texHTML(st.tex);
  if(st.deriv){if(S.lignes[st.k]==null)S.lignes[st.k]=st.pari&&S.ans[st.k]!=null?st.deriv.length:1;h+=derivHTML(st);}
  if(st.html)h+=st.html();
  if(st.id===STEPS.length-1){file=null;h=aReprendre()?refaireHTML()+h:h+refaireHTML();}
  if(st.pari)h+=pariHTML(st)+`<div class="fb" id="fb"></div><div class="apres" id="apres">${S.ans[st.k]!=null&&resolu(st)?apresHTML(st.pari):''}</div><div id="jumz">${S.jum[st.k]&&!aRefaire(st)?jumelleHTML(st):''}</div>`;
  if(st.redige)h+=`<section class="redige" aria-label="Ta réponse écrite">${redigeHTML(st)}</section>`;
  if(st.ctl)h+=CTL[st.ctl].html(st);
  if(!st.pari)h+='<div class="fb" id="fb"></div>';
  h+='<div class="mot-zone" id="motz"></div>';
  const body=$('#body');body.classList.toggle('deja-lu',st.id===0&&!body.classList.contains('in')&&!!body.querySelector('.say'));body.innerHTML=h;body.classList.remove('in');void body.offsetWidth;body.classList.add('in');
  // une étape faite seulement de texte se centre dans la hauteur du panneau (pilote.css)
  $('#script').classList.toggle('texte-seul',!(st.pari||st.deriv||st.ctl||st.tex||st.html));
  $('#script').classList.toggle('calcul',!!(st.deriv&&st.deriv.length>=4));
  $('#script').scrollTop=0;
  // téléphone : la page défile sous la scène collée en haut ; une nouvelle étape remonte son texte
  // juste sous la scène s'il était passé dessous
  if(st.pari){wireOpts(st);if(S.ans[st.k]!=null){const fb=$('#fb');fb.innerHTML=messagePari(st,S.ans[st.k]);fb.classList.toggle('du-premier-coup',!!(st.pari.opts[S.ans[st.k]].ok&&S.first[st.k]===S.ans[st.k]));}}
  if(st.pari)sansSautVide(st);
  if(st.redige)brancherRedige(st);
  if(S.jum[st.k]&&!aRefaire(st))brancherJumelle(st);
  if(st.ctl)CTL[st.ctl].init(st);
  const rf=body.querySelector('.refaire-go');if(rf)rf.addEventListener('click',lancerRefaire);
  renderMath(body);rangerOptions();updateNav();placerScene();planSuite();
  if(TEL.matches){const r=$('#script').getBoundingClientRect(),haut=$('.stage-wrap').getBoundingClientRect().bottom;if(r.top<haut-1)window.scrollBy(0,r.top-haut);}
}
/* ---------- la place de la scène au téléphone ----------
   Une question et ses réponses tiennent sur l'écran quand c'est possible : la scène prend la place que le texte lui laisse,
   entre sa pleine largeur et `SCENE_MIN` de cette hauteur. Une fois la réponse donnée, elle reprend sa pleine taille :
   c'est elle qu'on regarde. Mesuré à chaque étape, à chaque ligne de calcul et quand la largeur change. */
const SCENE_MIN=.62;let largeurVue=0,hauteurVue=0;
function placerScene(){
  if(!TEL.matches){root.style.removeProperty('--scene-tel');return;}
  const st=STEPS[cur];if(!st)return;
  const W=root.clientWidth,H=window.innerHeight;if(!W||W<=260){root.style.removeProperty('--scene-tel');return;}
  const pleine=Math.min(W*cadre[3]/cadre[2]+10,H*.46),mini=Math.max(Math.min(pleine,150),pleine*SCENE_MIN);
  const barre=$('.pilote-barre'),nav=$('.script > .nav'),k=$('#kicker'),b=$('#body');
  const demande=!!(st.pari&&!resolu(st)&&!attend(st))||!!(st.ctl||st.redige);
  let h=pleine;
  if(demande||!st.pari){
    const pad=parseFloat(getComputedStyle($('#script')).paddingTop)||0,mk=parseFloat(getComputedStyle(k).marginBottom)||0;
    const besoin=pad+k.offsetHeight+mk+b.offsetHeight-(parseFloat(getComputedStyle(b).paddingBottom)||0)+8;
    h=clamp(H-barre.offsetHeight-nav.offsetHeight-besoin,mini,pleine);
  }
  root.style.setProperty('--scene-tel',Math.round(h)+'px');largeurVue=W;hauteurVue=H;
}
// la barre d'adresse du téléphone va et vient en défilant : seul un vrai changement de taille compte
const surTaille=()=>{if(!TEL.matches||root.clientWidth!==largeurVue||Math.abs(window.innerHeight-hauteurVue)>120)placerScene();rangerOptions();};
// au téléphone, des réponses courtes (« 2 N·m », « A », « 0,25 ») se rangent côte à côte au lieu de prendre une ligne chacune
function rangerOptions(){
  root.querySelectorAll('.opts').forEach(o=>{o.style.removeProperty('--col');o.classList.remove('serre');if(!TEL.matches||root.clientWidth<=260)return;
    const B=[...o.children],n=B.length;if(n<2)return;
    const w=Math.max(...B.map(b=>{const x=b.querySelector('span'),g=document.createRange();g.selectNodeContents(x);return g.getClientRects().length>1&&x.offsetHeight>34?1e4:g.getBoundingClientRect().width;}));
    const L=o.clientWidth,col=w+52<=L/n?n:n===4&&w+52<=L/2?2:1;
    if(col>1){o.classList.add('serre');o.style.setProperty('--col',col);}});
}
// Amène du texte nouveau dans la vue : entre le haut visible du panneau (le bas de la scène collée au
// téléphone) et la barre « Retour / Suivant ». De `el` à la fin de `fin` s'ils tiennent ; sinon le début
// d'abord, et le fondu du bas dit qu'il reste du texte. Défilement doux, immédiat si mouvement réduit.
function fenetre(){const sc=$('#script'),nav=sc.querySelector('.nav');
  return [TEL.matches?$('.stage-wrap').getBoundingClientRect().bottom+12:sc.getBoundingClientRect().top+28,(nav?nav.getBoundingClientRect().top:innerHeight)-12];}
let vise=null; // le dernier texte amené dans la vue
function voir(el,fin){
  if(!el||!el.getBoundingClientRect)return;
  vise={el,fin,t:performance.now()};
  const sc=$('#script'),nav=sc&&sc.querySelector('.nav'),tel=TEL.matches;
  const [haut,bas]=fenetre();
  const a=el.getBoundingClientRect(),z=(fin||el).getBoundingClientRect();
  let d=0;
  if(z.bottom>bas)d=z.bottom-bas;
  if(a.top-d<haut)d=a.top-haut;
  if(Math.abs(d)<2)return;
  (tel?window:sc).scrollBy({top:d,behavior:RM.matches?'auto':'smooth'});
}
// Au téléphone, la figure reprend sa taille en douceur après la réponse et repousse le texte : on vise de nouveau quand
// elle a fini, sauf si l'élève a repris la main. Sans cela, le retour restait sous la barre après une erreur.
const surFigure=e=>{if(e.target===e.currentTarget&&TEL.matches&&vise&&vise.el.isConnected&&performance.now()-vise.t<1200)voir(vise.el,vise.fin);},surMain=()=>{vise=null;};
// un volet que l'élève ouvre au bas du panneau s'ouvrait sous la barre : on l'amène dans la vue. `toggle` se déclenche aussi pour
// un volet déjà ouvert quand la page le pose : on ne suit que celui dont l'élève vient de toucher le titre.
let voletTouche=null;
const surTitreVolet=e=>{const t=e.target.closest&&e.target.closest('summary');voletTouche=t?t.parentElement:null;};
const surVolet=e=>{if(e.target!==voletTouche)return;voletTouche=null;if(e.target.open)voir(e.target);};
root.addEventListener('click',surTitreVolet,true);root.addEventListener('toggle',surVolet,true);
$('.stage-wrap').addEventListener('transitionend',surFigure);['touchmove','wheel'].forEach(n=>root.addEventListener(n,surMain,{passive:true}));
// « il reste du texte sous la barre » : un fondu au bas du panneau, seulement quand c'est vrai
function majSuite(){
  const sc=$('#script'),nav=sc&&sc.querySelector('.nav'),b=$('#body');if(!nav||!b)return;
  const fin=b.getBoundingClientRect().bottom-(parseFloat(getComputedStyle(b).paddingBottom)||0);
  sc.classList.toggle('suite',fin>nav.getBoundingClientRect().top+2);
  if(choixDessous()!==($('#next').dataset.voir==='1'))updateNav();
}
// un énoncé du bac peut remplir l'écran : tant qu'aucun choix n'est visible, « Suivant » y mène au lieu de dire « Choisis d'abord »
function choixDessous(){const st=STEPS[cur];if(!st||!st.pari||resolu(st)||attend(st)||S.ans[st.k]!=null)return false;
  const o=root.querySelector('.pari .opt'),nav=$('.script > .nav');return !!(o&&nav&&o.getBoundingClientRect().top>nav.getBoundingClientRect().top-30);}
function voirChoix(){const o=[...root.querySelectorAll('.pari .opt')];voir(o[0],o[o.length-1]);o[0].focus({preventScroll:true});}
let suiteRaf=0;
const planSuite=()=>{if(suiteRaf)return;suiteRaf=requestAnimationFrame(()=>{suiteRaf=0;majSuite();});};
window.addEventListener('scroll',planSuite,{passive:true});window.addEventListener('resize',planSuite);window.addEventListener('resize',()=>ajusteMath(root));window.addEventListener('resize',surTaille);
// les largeurs changent quand les polices de KaTeX arrivent
if(document.fonts){document.fonts.ready.then(()=>ajusteMath(root));if(document.fonts.addEventListener){document.fonts.addEventListener('loadingdone',surPolice);document.fonts.addEventListener('loadingdone',()=>ajusteMath(root));}}
$('#script').addEventListener('scroll',planSuite,{passive:true});
const obsSuite=typeof ResizeObserver!=='undefined'?new ResizeObserver(planSuite):null;
if(obsSuite){obsSuite.observe($('#body'));obsSuite.observe($('#script'));}
function isQuiz(P){return P.opts.some(o=>o.ok);}
// une question est résolue quand la bonne réponse est trouvée, ou après deux essais ; un pari dès le choix
function resolu(st){const P=st.pari;if(!P)return true;const a=S.ans[st.k];if(a==null)return false;if(!isQuiz(P))return true;return !!P.opts[a].ok||(S.essais[st.k]||[]).length>=2;}
/* ---------- refaire ses erreurs ----------
   À la dernière étape, les questions ratées au premier essai se reposent, options remélangées. Le compte « du
   premier coup » (`S.first`) ne bouge pas, et le journal note ces réponses à part (`lecon_refaite`) : elles
   suivent une correction déjà lue, elles ne prouvent pas la même chose qu'un premier essai. */
let file=null; // { q: les étapes à refaire, i: celle en cours }
const ratees=()=>STEPS.filter(x=>x.pari&&isQuiz(x.pari)&&S.first[x.k]!=null&&!x.pari.opts[S.first[x.k]].ok);
const aRefaire=st=>!!(file&&file.q[file.i]===st);
function reposer(){const st=file.q[file.i];delete S.ans[st.k];S.essais[st.k]=[];melanger(st.pari);go(st.id);}
const LOT=5; // au plus cinq à la fois : dix-sept questions d'affilée découragent ; le bilan propose les suivantes
function lancerRefaire(){const q=ratees().filter(x=>!S.refait[x.k]).slice(0,LOT);if(q.length){file={q,i:0};reposer();}}
function suiteRefaire(){if(file.i<file.q.length-1){file.i++;reposer();}else{const ou=file.retour;file=null;go(ou!=null?ou:STEPS.length-1);}}
/* On n'avance pas en cliquant au hasard : une question manquée deux fois revient une fois, à la fin de la partie, quand
   l'explication n'est plus sous les yeux. Jamais celle qu'on vient de quitter ; elle attend la partie d'après. Une question
   qui a sa jumelle a déjà eu sa seconde chance. Un seul retour : ensuite on continue, et le bilan la garde. */
function aRevenir(st){const suite=STEPS[st.id+1];if(!suite||suite.beat===st.beat||file)return false;
  const q=STEPS.filter(x=>x.id<st.id&&x.pari&&isQuiz(x.pari)&&!x.pari.jumelle&&!S.repose[x.k]&&S.ans[x.k]!=null&&!x.pari.opts[S.ans[x.k]].ok);
  if(!q.length)return false;q.forEach(x=>{S.repose[x.k]=true;});file={q:q.slice(0,2),i:0,retour:suite.id}; // deux au plus ; le bilan garde les autres
  reposer();return true;}
/* ---------- la question jumelle ---------- */
const jumelleDue=st=>!!(st.pari&&st.pari.jumelle&&!file&&!S.jum[st.k]&&resolu(st)&&isQuiz(st.pari)&&!st.pari.opts[S.ans[st.k]].ok);
/* L'explication de la bonne option, lue après « La réponse : … » par quelqu'un qui s'est trompé : son « Oui : » initial tombe. */
function sansOui(fb){const e=String(fb||'').replace(/^(Oui|Exactement|Bien vu|Juste|Bravo|C’est ça|C'est ça)\s*[:.,!—–-]?\s*/i,'');
  return /^(ln|log|exp|[a-z])(?![’'\p{L}])/u.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1);}
function jumelleHTML(st){const J=st.pari.jumelle,a=S.jum[st.k].a;
  return `<div class="pari verifie jumelle${a!=null?' fini':''}"><div class="pari-k"><span>La même idée, d’autres nombres</span></div><p class="jum-t">${motsHTML(tyP(J.text))}</p><div class="opts">${J.ordre.map((j,pos)=>{const o=J.opts[j],c=a==null?'':o.ok?' ok':a===j?' ko':' off',m=a==null?'':o.ok?'✓':a===j?'✗':'';
    return `<button type="button" class="opt${c}" data-jj="${j}"${a!=null?' disabled':''}><kbd>${pos+1}</kbd><span>${tyP(o.t)}</span>${m?`<b class="marque" aria-hidden="true">${m}</b><span class="vh"> (${o.ok?'bonne réponse':'ta réponse, fausse'})</span>`:''}</button>`;}).join('')}</div>${a!=null?`<div class="fb jum-fb${J.opts[a].ok?' du-premier-coup':''}">${motsHTML(tyP(J.opts[a].fb||''))}${J.opts[a].ok?'':` <span class="fb-bon"><b>La réponse : ${tyP(J.opts.find(o=>o.ok).t)}.</b> ${motsHTML(tyP(sansOui(J.opts.find(o=>o.ok).fb)))} On continue ; cette question reviendra dans tes révisions.</span>`}</div>`:''}</div>`;}
function brancherJumelle(st){root.querySelectorAll('.jumelle .opt').forEach(b=>b.addEventListener('click',()=>repondreJumelle(st,+b.dataset.jj)));}
function poserJumelle(st){const z=$('#jumz');if(!z)return;z.innerHTML=jumelleHTML(st);brancherJumelle(st);renderMath(z);rangerOptions();updateNav();voir($('.jum-fb')||z.firstElementChild);}
function ouvrirJumelle(st){S.jum[st.k]={a:null};memoriser();poserJumelle(st);tVue=performance.now();const b=root.querySelector('.jumelle .opt');b&&b.focus({preventScroll:true});say(plain(st.pari.jumelle.text));}
function repondreJumelle(st,j){if(!S.jum[st.k]||S.jum[st.k].a!=null)return;S.jum[st.k].a=j;memoriser();
  journal({type:'lecon_jumelle',notion:NOM,cle:st.k,option:j,juste:!!st.pari.jumelle.opts[j].ok,duree:Math.round(performance.now()-tVue)});
  poserJumelle(st);$('#next').focus({preventScroll:true});say(plain($('.jum-fb').textContent||''));}
/* ---------- la réponse écrite ----------
   Au bac, on rédige. L'élève écrit sur une feuille ; rien n'est saisi ni envoyé. Puis il coche, ligne par ligne, ce qu'il a
   vraiment écrit. Ce n'est pas une note : c'est la relecture d'un correcteur, faite par lui. */
const pts=x=>fr(x,x*4%1?3:x*2%1?2:x%1?1:0);
function redigeHTML(st){const R=st.redige,e=S.red[st.k];
  if(!e||!e.vu)return `<div class="pari-k"><span>Sur ta feuille</span><span class="pari-essai">${pts(R.sur)} point${R.sur>=2?'s':''}</span></div><p>${motsHTML(tyP(R.consigne||'Prends une feuille et rédige ta réponse comme au bac. Ensuite, on compare.'))}</p>${(R.indices||[]).slice(0,(e&&e.ind)||0).map(x=>`<p class="redige-ind">${motsHTML(tyP(x))}</p>`).join('')}<div class="redige-act"><button type="button" class="ctl-btn redige-go">J’ai écrit ma réponse</button>${(R.indices||[]).length>((e&&e.ind)||0)?'<button type="button" class="autrement redige-aide">Un coup de pouce</button>':''}</div>`;
  const tot=R.lignes.reduce((n,l,i)=>n+(e.c[i]?l.p:0),0);
  return `<div class="pari-k"><span>Coche ce que tu as vraiment écrit</span></div><ul class="redige-l">${R.lignes.map((l,i)=>`<li><label><input type="checkbox" data-i="${i}"${e.c[i]?' checked':''}><span>${motsHTML(tyP(l.t))}</span><b>${pts(l.p)}</b></label></li>`).join('')}</ul><p class="redige-tot" aria-live="polite">${e.touche?totalRedige(R,tot):''}</p>${R.note?`<p class="small">${tyP(R.note)}</p>`:''}`;}
function totalRedige(R,tot){return `<b>${pts(tot)} sur ${pts(R.sur)}.</b> ${tot>=R.sur-1e-9?'C’est une copie complète.':tot===0?'Regarde ce que le correcteur attend, puis réécris-le sans regarder.':'Les lignes non cochées sont celles à réécrire, sans regarder.'}`;}
function brancherRedige(st){const z=root.querySelector('.redige'),R=st.redige,e=S.red[st.k]||(S.red[st.k]={vu:false,ind:0,c:R.lignes.map(()=>false)});
  const refaire=()=>{z.innerHTML=redigeHTML(st);renderMath(z);brancherRedige(st);updateNav();placerScene();};
  const go1=z.querySelector('.redige-go');if(go1)go1.addEventListener('click',()=>{e.vu=true;memoriser();refaire();if(R.p){const my=++run;tweenTo(scenes[st.scene],{...st.pre,...R.p},700,my).then(()=>{if(my===run)planDegonfle();});}voir(z);const c=z.querySelector('input');c&&c.focus({preventScroll:true});});
  const aide=z.querySelector('.redige-aide');if(aide)aide.addEventListener('click',()=>{e.ind++;refaire();voir(z);});
  z.querySelectorAll('input').forEach(c=>c.addEventListener('change',()=>{e.c[+c.dataset.i]=c.checked;e.touche=true;memoriser();z.querySelector('.redige-tot').innerHTML=totalRedige(R,R.lignes.reduce((n,l,i)=>n+(e.c[i]?l.p:0),0));}));}
function noterRedige(st){const e=S.red[st.k];if(!e||!e.vu||e.note)return;e.note=true;journal({type:'lecon_redaction',notion:NOM,cle:st.k,sur:st.redige.sur,lignes:e.c.map(Boolean)});}
// un sujet s'écrit en texte simple dans le moteur (« Q_r,i », « t_{1/2} », « e^{ax} ») : ses indices et ses exposants
function indices(t){return String(t).split(/(<[^>]+>)/).map((m,i)=>i%2?m:m
  .replace(/_\{([^}]*)\}|_((?:[\p{L}\p{N}∞₀-₉]|,(?=\p{L}))+)/gu,(_,a,b)=>`<sub>${a||b}</sub>`)
  .replace(/\^\{([^}]*)\}|\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)|\^([\p{L}\p{N}])/gu,(_,a,b,c)=>`<sup>${a||b||c}</sup>`)).join('');}
/* Une leçon parcourue n'est pas une leçon comprise (audit du 25 décembre : 3 questions sur 18 donnaient « Leçon finie »).
   Quand plus d'un tiers des questions faites restent manquées, ni refaites ni rattrapées par leur jumelle, le bilan met
   ces questions avant les exercices, et l'accueil le dit aussi (`a_reprendre` dans le journal, lu par lib/reprise-lecon). */
function aReprendre(){const F=STEPS.filter(x=>x.pari&&isQuiz(x.pari)&&S.first[x.k]!=null).length,
  m=ratees().filter(x=>!S.refait[x.k]&&!(S.jum[x.k]&&S.jum[x.k].a!=null&&x.pari.jumelle.opts[S.jum[x.k].a].ok)).length;
  return m*3>F?m:0;}
function refaireHTML(){const R=ratees();if(!R.length)return '';const avant=aReprendre()>0;
  const reste=R.filter(x=>!S.refait[x.k]),n=reste.length,pl=R.length>1;
  const dit=!n?(pl?'Tu les as toutes retrouvées sans aide.':'Tu l’as retrouvée sans aide.')
    :n<R.length?`Encore ${n} à retrouver sans aide.`
    :`${pl?`${R.length} questions t’ont échappé`:'Une question t’a échappé'} au premier essai. ${pl?'Refais-les':'Refais-la'} maintenant, sans relire la réponse.${avant?' Les exercices viendront mieux ensuite.':''}`;
  const liste=L=>`<ul>${L.map(x=>`<li class="${S.refait[x.k]?'ok':''}">${S.refait[x.k]?'✓':'·'} ${tyP(x.sujet?indices(x.sujet):BEATS[x.beat].name)}</li>`).join('')}</ul>`;
  const bouton=n?`<button type="button" class="refaire-go">${n>LOT?`Refaire ${LOT} de ces questions`:n>1?`Refaire ces ${n} questions`:'Refaire cette question'}</button>`:'';
  // d'abord : le bouton avant la liste, qui se replie quand elle est longue
  if(avant)return `<section class="refaire d-abord" aria-label="Refaire tes erreurs"><div class="pari-k"><span>À reprendre d’abord</span></div><p>${dit}</p>${bouton}${R.length>LOT?`<details class="detail"><summary>Voir les ${R.length} questions</summary>${liste(R)}</details>`:liste(R)}</section>`;
  return `<section class="refaire" aria-label="Refaire tes erreurs"><div class="pari-k"><span>Tes erreurs</span></div><p>${dit}</p>${liste(R)}${bouton}</section>`;}
// l'option vraie d'un pari se montre après le choix ; si la leçon garde sa réponse pour plus loin (`tranche`),
// seulement quand l'élève a atteint cette étape
function marqueVisible(st){const P=st.pari;return S.ans[st.k]!=null&&enScene!==st.k&&(!P.tranche||loin>=parCle[P.tranche].id);}
// « Je le sais : passer à la suite » ne paraît que s'il saute quelque chose : quand il mène à l'étape suivante, il double « Suivant »
function sansSautVide(st){const suite=STEPS[st.id+1];if(suite)root.querySelectorAll('#apres [data-aller]').forEach(b=>{if(b.dataset.aller===suite.cle)b.remove();});}
// le texte de conclusion d'une question ou d'un pari (`apres`), sous le retour
function montrerApres(st){if(!apresHTML(st.pari))return voir($('#fb'));const ap=$('#apres');ap.innerHTML=apresHTML(st.pari);sansSautVide(st);renderMath(ap);voirFormule($('#fb'),ap);}
// si tout ne tient pas, la formule qui conclut passe avant le commentaire qui la suit, et avant le début du retour
function voirFormule(fb,ap){const F=[...ap.querySelectorAll('.formula')].pop();if(!F)return voir(fb,ap);
  const [haut,bas]=fenetre(),tient=(a,z)=>z.getBoundingClientRect().bottom-a.getBoundingClientRect().top<=bas-haut;
  if(tient(fb,ap))voir(fb,ap);else if(tient(fb,F))voir(fb,F);else voir(F);}
// l'expérience d'un pari est finie, ou passée : la marque et la conclusion paraissent (les options sont inertes, le focus est ailleurs)
function finScene(st){if(enScene!==st.k)return;enScene=null;root.querySelector('.pari').outerHTML=pariHTML(st);wireOpts(st);renderMath(root.querySelector('.pari'));rangerOptions();montrerApres(st);}
function pariHTML(st){const P=st.pari,a=S.ans[st.k],q=isQuiz(P),ess=S.essais[st.k]||[],fini=resolu(st);
  const essai=q&&!fini&&ess.length===1?'<span class="pari-essai">second essai</span>':'';
  return `<div class="pari${P.kind==='verifie'?' verifie':''}${fini&&a!=null?' fini':''}${attend(st)?' attend':''}"><div class="pari-k"><span>${P.label||(q?'Réponds':'Ton pari')}${aRefaire(st)?(file.retour!=null?' · on y revient, sans relire':` · à refaire, ${file.i+1} sur ${file.q.length}`):''}</span>${essai}</div><div class="opts">${P.ordre.map((j,pos)=>{const o=P.opts[j];let c='opt',m='',dit='';
    if(q){if(fini&&o.ok){c+=' ok';m='✓';dit='bonne réponse';}else if(ess.includes(j)){c+=' ko';m='✗';dit='ta réponse, fausse';}else if(fini)c+=' off';}
    else if(a!=null){const v=!!o.vrai&&marqueVisible(st);if(a===j){c+=' sel';dit='ton choix';}else if(!v)c+=' off';if(v){c+=' vrai';m='✓';dit=dit?'ton choix, la bonne réponse':'la bonne réponse';}}
    const inerte=(!q&&a!=null)||(q&&!fini&&ess.includes(j));
    return `<button type="button" class="${c}" data-j="${j}"${inerte?' disabled':''}><kbd>${pos+1}</kbd><span>${tyP(o.t)}</span>${m?`<b class="marque" aria-hidden="true">${m}</b>`:''}${dit?`<span class="vh"> (${dit})</span>`:''}</button>`;}).join('')}</div></div>`;}
function wireOpts(st){root.querySelectorAll('.pari:not(.jumelle) .opt').forEach(b=>b.addEventListener('click',()=>choose(st,+b.dataset.j)));}
// le retour sous les options : l'explication d'un pari ; pour une question, l'indice après une
// première erreur, puis l'explication (et la bonne réponse si elle n'a pas été trouvée)
function messagePari(st,j){const P=st.pari,o=P.opts[j];
  if(!isQuiz(P))return motsHTML(tyP(o.fb||''));
  if(o.ok)return motsHTML(tyP(o.fb||'Oui.'));
  if(!resolu(st))return `<b class="fb-lead">Pas tout à fait.</b> ${motsHTML(tyP((aRefaire(st)&&P.autrement)||o.indice||o.fb||''))} <span class="fb-encore">Choisis une autre réponse.</span>`;
  const bon=P.opts.find(x=>x.ok);
  return `${motsHTML(tyP(o.fb||''))}<span class="fb-bon"><b>La réponse : ${tyP(bon.t)}.</b> ${motsHTML(tyP(sansOui(bon.fb)))}</span>${P.autrement&&!aRefaire(st)?'<button type="button" class="autrement">Explique-moi autrement</button>':''}`;}
// le bouton laisse la place au texte, qui prend le focus : un lecteur d'écran le lit, et la suite reste à portée
function expliquerAutrement(){const st=STEPS[cur],b=$('#fb .autrement');if(!b)return;const d=document.createElement('span');d.className='fb-autrement';d.tabIndex=-1;
  d.innerHTML=`<b>Autrement dit.</b> ${motsHTML(tyP(st.pari.autrement))}`;b.replaceWith(d);renderMath(d);voir(d);d.focus({preventScroll:true});say(plain(d.textContent||''));}
function choose(st,j){
  const P=st.pari,q=isQuiz(P),k=st.k,fb=$('#fb');
  if(attend(st)||(!q&&S.ans[k]!=null))return;
  // une question résolue : un clic relit l'explication d'une option, sans rien changer
  if(q&&resolu(st)){fb.innerHTML=P.opts[j].ok?messagePari(st,j):motsHTML(tyP(P.opts[j].fb||''));renderMath(fb);voir(fb);say(plain(P.opts[j].fb||''));return;}
  if(q){const ess=S.essais[k]||(S.essais[k]=[]);if(ess.includes(j))return;ess.push(j);}
  if(S.first[k]==null)S.first[k]=j;S.ans[k]=j;memoriser();
  // ce qu'il faut pour relire la réponse plus tard : la version de la leçon, l'ordre montré, le temps mis
  journal({type:aRefaire(st)?'lecon_refaite':'lecon_reponse',notion:NOM,cle:k,nature:q?'question':'pari',option:j,essai:q?(S.essais[k]||[]).length||1:1,juste:q?!!P.opts[j].ok:null,
    sig:empreinte(),n:P.opts.length,ordre:P.ordre.slice(),duree:Math.round(performance.now()-tVue)});tVue=performance.now();
  const fini=resolu(st);
  if(fini&&aRefaire(st)&&P.opts[j].ok&&S.essais[k].length===1)S.refait[k]=true;
  if(P.apresScene&&P.reveal&&!RM.matches)enScene=k;
  root.querySelector('.pari').outerHTML=pariHTML(st);wireOpts(st);renderMath(root.querySelector('.pari'));
  const btn=root.querySelector(`.opt[data-j="${j}"]`);if(btn&&!btn.disabled)btn.focus();
  // au clavier : « Suivant » s'active avant de recevoir le foyer, sinon le foyer retombe sur la page
  else if(fini){updateNav();$('#next').focus({preventScroll:true});}else{const autre=root.querySelector('.opt:not([disabled])');autre&&autre.focus();}
  fb.innerHTML=messagePari(st,j);renderMath(fb);fb.classList.toggle('du-premier-coup',!!(P.opts[j].ok&&S.first[k]===j));rangerOptions();placerScene();
  if(fini&&enScene!==k)montrerApres(st);else voir(fb);
  if(fini&&P.reveal){const my=++run,sc=scenes[st.scene];(async()=>{const fr0=[{p:{...st.pre,...P.reveal[0].p},d:P.reveal[0].d},...P.reveal.slice(1)];for(const f of fr0){if(my!==run)break;await tweenTo(sc,f.p,f.d||900,my);}if(my===run)planDegonfle();finScene(st);})();}
  updateNav();say(plain(fb.textContent||''));
}
function updateNav(){const st=STEPS[cur],n=$('#next'),bet=!!(st.pari&&!resolu(st)&&!attend(st)),jo=!!(S.jum[st.k]&&S.jum[st.k].a==null),ecrit=!!(st.redige&&!(S.red[st.k]&&S.red[st.k].vu)),need=ecrit||!!(st.need&&!st.need());
  const reste=st.deriv&&lignesVues(st)<st.deriv.length,encore=bet&&S.ans[st.k]!=null;
  // « Suivant » qui se désactive sous le foyer le passe au panneau : la tabulation suivante tombe sur la première option
  const avait=document.activeElement===n,plus=choixDessous();n.dataset.voir=plus?'1':'';n.disabled=!plus&&(bet||jo||need);
  if(avait&&n.disabled){const b=$('#body');b.tabIndex=-1;b.focus({preventScroll:true});}
  n.textContent=cur===STEPS.length-1?'Recommencer':plus?'Voir les choix ↓':encore?'Essaie encore':bet||jo?'Choisis d’abord':ecrit?'Écris d’abord':need?((typeof st.needLabel==='function'?st.needLabel():st.needLabel)||'Fais-le d’abord'):reste?'Ligne suivante ↓':jumelleDue(st)?'Réessayer ↓':aRefaire(st)?(file.i<file.q.length-1?'Question suivante →':file.retour!=null?'Continuer →':'Retour au bilan →'):'Suivant →';
  $('#prev').disabled=cur===0;$('#count').textContent=`étape ${cur+1} / ${STEPS.length}`;const cp=$('#compte');if(cp)cp.textContent=`${cur+1} / ${STEPS.length}`;}
function ligneSuivante(st){
  const j=lignesVues(st);if(j>=st.deriv.length)return false;
  S.lignes[st.k]=j+1;
  root.querySelectorAll('.deriv li').forEach(x=>{const i=+x.dataset.l;x.className=classeLigne(i,j+1,st)+(x.classList.contains('ouvert')?' ouvert':'');});ajusteMath(root);
  const li=root.querySelector(`.deriv li[data-l="${j}"]`),pq=root.querySelector('.pari.attend');
  if(pq&&!attend(st)){pq.classList.remove('attend');tVue=performance.now();}
  rangerOptions();placerScene();if(li)voir(li,pq&&!attend(st)?pq:null);
  const x=st.deriv[j];if(x.p){const my=++run,sc=scenes[st.scene];
    // un clic avant la fin du mouvement précédent : la figure va d'abord à l'état des lignes déjà lues
    sc.p={...sc.p,...st.pre};st.deriv.slice(0,j).forEach(y=>y.p&&Object.assign(sc.p,y.p));sc.render();
    tweenTo(sc,x.p,x.d||700,my).then(()=>{if(my===run)planDegonfle();});}
  say(plain((x.alt||x.tex)+'. '+(x.r||'')));
  updateNav();return true;
}
function reset(){file=null;loin=0;S.refait={};S.ans={};S.first={};S.lignes={};S.vu={};S.essais={};S.jum={};S.red={};S.repose={};STEPS.forEach(st=>{if(st.pari){melanger(st.pari);if(st.pari.jumelle)melanger(st.pari.jumelle);}});L.reset&&L.reset();oublier();}
// « Suivant » pendant que des phrases attendent encore leur image : on termine l'animation (tout le
// texte apparaît) au lieu de changer d'étape — l'élève ne saute jamais une phrase sans la voir
function finir(st){
  // « Suivant » pendant l'expérience d'un pari : la scène va à son état final et la marque paraît
  if(enScene===st.k){run++;const sc=scenes[st.scene];sc.p={...sc.p,...st.pre};st.pari.reveal.forEach(f=>Object.assign(sc.p,f.p));sc.render();hooks.frame&&hooks.frame();finScene(st);planDegonfle();return true;}
  if(!root.querySelector('#body .say.later'))return false;run++;const sc=scenes[st.scene];sc.p={...sc.p,...st.pre};sc.render();hooks.frame&&hooks.frame();montrerPhrases(Infinity);S.vu[st.k]=true;planDegonfle();return true;}
function rejouer(){const st=STEPS[cur];if(!st)return;S.vu[st.k]=false;curScene=null;go(cur);}
function next(){if($('#next').disabled)return;
  // le bouton « Voir les choix » peut être en retard d'une image sur le défilement : il ne quitte jamais la question
  if($('#next').dataset.voir==='1'){voirChoix();updateNav();return;}
  const st=STEPS[cur];if(finir(st))return;if(st.deriv&&ligneSuivante(st))return;if(jumelleDue(st)){ouvrirJumelle(st);return;}if(st.redige)noterRedige(st);if(aRefaire(st)){suiteRefaire();return;}if(aRevenir(st))return;if(cur===STEPS.length-1){journal({type:'lecon_fin',notion:NOM,etapes:STEPS.length});reset();go(0);}else go(cur+1);}

/* ---------- fiches de mots ---------- */
function ouvrirMot(btn){
  const z=$('#motz');if(!z)return;const c=btn.dataset.mot,m=MOTS[c];if(!m)return;
  const ouvert=btn.getAttribute('aria-expanded')==='true';
  root.querySelectorAll('.mot[aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(ouvert){z.innerHTML='';return;}
  btn.setAttribute('aria-expanded','true');
  z.innerHTML=`<div class="mot-carte" role="note" aria-label="${esc('Le mot : '+(m.t||c))}"><div class="mot-k">Le mot</div><b>${m.t||c}</b><p>${tyP(m.d)}</p>${m.fig||''}<button type="button" class="mot-x">Fermer</button></div>`;
  renderMath(z);voir(z.firstElementChild);z.querySelector('.mot-x').addEventListener('click',()=>{z.innerHTML='';btn.setAttribute('aria-expanded','false');btn.focus();});
  say(plain((m.t||c)+'. '+m.d));
}
const surClic=e=>{if(!e.target.closest)return;if(e.target.closest('#fb .autrement')){expliquerAutrement();return;}const b=e.target.closest('.mot');if(b&&root.contains(b)){e.preventDefault();ouvrirMot(b);return;}
  // une ligne de calcul compactée se rouvre d'un clic
  const li=e.target.closest('.deriv li.ancien');if(li&&root.contains(li))li.classList.toggle('ouvert');};
root.addEventListener('click',surClic);

/* chapitres */
const beatEls=BEATS.map((b,k)=>{const n=STEPS.filter(s=>s.beat===k).length,btn=document.createElement('button');btn.type='button';btn.className='beat';btn.style.setProperty('--n',n);btn.innerHTML=`<span>${b.court||b.name}</span><i><b></b></i>`;btn.title=b.name;btn.addEventListener('click',()=>go(STEPS.findIndex(s=>s.beat===k)));$('#beats').appendChild(btn);return btn;});
// les noms des parties ne passent jamais sur les outils : la barre perd d'abord les filières, puis passe les parties
// sur leur propre ligne, noms entiers (vu à 1280 px dans 26 leçons). La marge évite de basculer quand la partie en
// cours, en gras, s'élargit
function rangerBarre(){const b=$('.pilote-barre'),z=$('#beats');b.classList.remove('serre','deux-lignes');if(innerWidth<900)return;
  const large=beatEls.reduce((n,e)=>{const r=document.createRange();r.selectNodeContents(e.firstElementChild);return n+r.getBoundingClientRect().width;},0)+(parseFloat(getComputedStyle(z).columnGap)||0)*(beatEls.length-1)+14;
  for(const c of ['serre','deux-lignes']){if(z.clientWidth>=large)return;b.classList.add(c);}}
rangerBarre();if(document.fonts)document.fonts.ready.then(rangerBarre);
// la largeur de la barre elle-même, pas « resize » : l'événement peut précéder la mise en page (vu de 1440 à 1920 px)
let largeurBarre=0;const obsBarre=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>{const l=$('.pilote-barre').offsetWidth;if(l!==largeurBarre){largeurBarre=l;rangerBarre();}}):null;
if(obsBarre)obsBarre.observe($('.pilote-barre'));else window.addEventListener('resize',rangerBarre);
/* ---------- la reprise ----------
   Un rechargement, un onglet fermé, un téléphone qui s'éteint : l'élève retrouve son étape et
   ses réponses (sur cet appareil seulement, dans le stockage local ; rien n'est envoyé).
   La signature refuse une mémoire écrite pour une autre version de la leçon. */
const CLE_REPRISE=`pilote:${NOM}:reprise`;
const signature=()=>STEPS.map(st=>st.k).join(',');
// la même signature en huit caractères (FNV-1a), pour le journal : `condenser()` de lib/apprentissage.ts
let emp=null;function empreinte(){if(emp)return emp;let h=0x811c9dc5;const s=signature();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193);}return emp=(h>>>0).toString(16).padStart(8,'0');}
function memoriser(){try{localStorage.setItem(CLE_REPRISE,JSON.stringify({sig:signature(),cur,ans:S.ans,first:S.first,essais:S.essais,jum:S.jum,red:S.red,repose:S.repose,file:file&&{q:file.q.map(x=>x.k),i:file.i,retour:file.retour},lecon:L.etat?L.etat():undefined}));}catch{/* stockage refusé : pas de reprise */}}
function oublier(){try{localStorage.removeItem(CLE_REPRISE);}catch{/* idem */}}
function reprise(){try{const m=JSON.parse(localStorage.getItem(CLE_REPRISE)||'null');
  // la dernière étape compte : on retrouve son bilan et ses erreurs à refaire ; « Recommencer » est là pour repartir
  if(!m||m.sig!==signature()||!(m.cur>0)||m.cur>=STEPS.length)return 0;
  Object.assign(S.ans,m.ans);Object.assign(S.first,m.first);Object.assign(S.essais,m.essais);Object.assign(S.jum,m.jum);Object.assign(S.red,m.red);Object.assign(S.repose,m.repose);
  // rechargée pendant « on y revient » : la question en cours, et l'étape où elle ramène, se retrouvent
  if(m.file&&m.file.q.every(k=>parCle[k])&&parCle[m.file.q[m.file.i]].id===m.cur)file={q:m.file.q.map(k=>parCle[k]),i:m.file.i,...(m.file.retour!=null?{retour:m.file.retour}:{})};
  if(m.lecon&&L.retablir)L.retablir(m.lecon);loin=STEPS.reduce((n,x)=>S.ans[x.k]!=null?Math.max(n,x.id):n,m.cur);return m.cur;}catch{return 0;}}
function updateChrome(st){
  memoriser();
  BEATS.forEach((b,k)=>{const steps=STEPS.filter(s=>s.beat===k),f=steps[0].id,done=clamp((cur-f+1)/steps.length,0,1);beatEls[k].querySelector('b').style.width=(done*100)+'%';beatEls[k].classList.toggle('on',k===st.beat);if(k===st.beat)beatEls[k].setAttribute('aria-current','step');else beatEls[k].removeAttribute('aria-current');});
  const pl=$('#plaque');if(st.tag){pl.textContent=st.tag;pl.classList.add('on');}else pl.classList.remove('on');
}

/* maths : KaTeX (déjà chargé par l'app) */
function renderMath(r){r.querySelectorAll('.m[data-tex]:not([data-done])').forEach(n=>{try{katex.render(n.dataset.tex,n,{displayMode:n.dataset.display==='1',throwOnError:false});n.dataset.done='1';}catch(e){}});ajusteMath(r);}
// Une formule détachée plus large que le panneau défile de côté sans que rien le montre (33 formules dans neuf
// leçons à 390 px, le 6 décembre). On la réduit jusqu'à ce qu'elle tienne, sans descendre sous 12,75 px (KaTeX
// dessine alors ses lettres à 15 px, à peu près la taille du texte courant) : en dessous elle défile comme
// avant, et pilotes-parcours la signale. Les lignes d'un même bloc de formules gardent la même taille.
const MATH_MIN_PX=12.75;
function ajusteMath(r){const G=new Map();(r||root).querySelectorAll('.m[data-display="1"][data-done]').forEach(n=>{n.style.fontSize='';const W=n.clientWidth;if(!W)return;let d=-1e9,g=1e9;n.querySelectorAll('.katex-html .katex-base').forEach(b=>{const q=b.getBoundingClientRect();if(q.width<1)return;d=Math.max(d,q.right);g=Math.min(g,q.left);});
  const t=parseFloat(getComputedStyle(n).fontSize),w=d-g,bloc=n.closest('.formula')||n,v=w>W-1?Math.max(Math.min(t,MATH_MIN_PX),t*(W-2)/w):t,e=G.get(bloc)||{v:Infinity,ns:[]};e.v=Math.min(e.v,v);e.ns.push([n,t]);G.set(bloc,e);});
  G.forEach(e=>e.ns.forEach(([n,t])=>{if(e.v<t-.01)n.style.fontSize=e.v+'px';}));}

/* voix */
let voiceOn=false;
function plain(h){let s=String(h).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,c,t)=>t||c).replace(/<sub>1\/2<\/sub>/g,' un demi').replace(/<sub>0<\/sub>/g,' zéro').replace(/<[^>]+>/g,'').replace(/ | /g,' ').replace(/&lt;/g,' inférieur à ').replace(/&gt;/g,' supérieur à ').replace(/&amp;/g,' et ').replace(/×/g,' fois ').replace(/÷/g,' divisé par ').replace(/≈/g,' environ ').replace(/→/g,', ').replace(/−/g,'moins ').replace(/↦/g,' donne ');return L.plain?L.plain(s):s;}
function say(t){if(!voiceOn||!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';const vs=speechSynthesis.getVoices();const v=vs.find(v=>/^fr/i.test(v.lang)&&/Google|Amélie|Thomas|Audrey|Marie|Denise|Henri/i.test(v.name))||vs.find(v=>/^fr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u);}
function speak(st){say(st.say?(typeof st.say==='function'?st.say():st.say):plain(phrases(st).map(p=>ty(p.t)).join(' ')));}
const surVoix=e=>{voiceOn=!voiceOn;e.currentTarget.setAttribute('aria-pressed',voiceOn);if(voiceOn)speak(STEPS[cur]);else if('speechSynthesis' in window)speechSynthesis.cancel();};
$('#voice').addEventListener('click',surVoix);

const surPourquoi=()=>{const d=$('#whyd');d.showModal();d.scrollTop=0;const h=d.querySelector('h2');if(h)h.focus();};
$('#why').addEventListener('click',surPourquoi);
const btRejouer=['#rejouer','#rejouer-tel'].map(x=>$(x)).filter(Boolean);btRejouer.forEach(b=>b.addEventListener('click',rejouer));
const surRetour=()=>go(cur-1);
$('#next').addEventListener('click',next);$('#prev').addEventListener('click',surRetour);
// l'anneau de foyer sert au clavier : après un appui du doigt ou de la souris, le foyer que la leçon déplace reste invisible
const auDoigt=()=>{root.dataset.entree='doigt';},auClavier=e=>{if(!['Control','Meta','Alt','Shift'].includes(e.key))root.dataset.entree='clavier';};
root.addEventListener('pointerdown',auDoigt,true);window.addEventListener('keydown',auClavier,true);
const surTouche=e=>{
  if($('#whyd').open)return;const t=e.target;if(t.tagName==='INPUT'||t.tagName==='SELECT')return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const st=STEPS[cur];
  if(e.key==='Escape'){const z=$('#motz');if(z&&z.innerHTML){z.innerHTML='';root.querySelectorAll('.mot[aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'));}return;}
  if(L.touche&&L.touche(e,st))return;
  if(st&&S.jum[st.k]&&S.jum[st.k].a==null&&/^[1-4]$/.test(e.key)&&+e.key<=st.pari.jumelle.opts.length){e.preventDefault();repondreJumelle(st,st.pari.jumelle.ordre[+e.key-1]);return;}
  if(st&&st.pari&&!attend(st)&&/^[1-4]$/.test(e.key)&&+e.key<=st.pari.opts.length){e.preventDefault();choose(st,st.pari.ordre[+e.key-1]);return;}
  if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&t.tagName!=='BUTTON')){e.preventDefault();next();}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1);}
};
window.addEventListener('keydown',surTouche);
// une adresse qui finit par #clé (la recherche du site) ouvre la leçon à cette étape, réponses gardées ; l'ancre
// s'efface aussitôt, pour qu'un rechargement revienne à l'étape où l'élève en est, pas à celle du lien
function ancre(){let i=-1;try{const h=decodeURIComponent(location.hash.slice(1));if(h){i=STEPS.findIndex(s=>String(s.k)===h);history.replaceState(history.state,'',location.pathname+location.search);}}catch{/* ancre illisible */}return i;}
const surAncre=()=>{const i=ancre();if(i>=0){file=null;go(i);}};
window.addEventListener('hashchange',surAncre);
{const r=reprise(),i=ancre();go(i>=0?i:r);}
return function demonter(){
  run++;enScene=null;cancelAnimationFrame(rafC);window.removeEventListener('keydown',surTouche);root.removeEventListener('pointerdown',auDoigt,true);window.removeEventListener('keydown',auClavier,true);window.removeEventListener('hashchange',surAncre);root.removeEventListener('click',surClic);
  if(document.fonts&&document.fonts.removeEventListener)document.fonts.removeEventListener('loadingdone',surPolice);
  clearTimeout(degTimer);obsTexte.disconnect();if(obsTaille)obsTaille.disconnect();cancelAnimationFrame(rafT);PETIT.removeEventListener&&PETIT.removeEventListener('change',surEchelle);
  window.removeEventListener('scroll',planSuite);window.removeEventListener('resize',planSuite);window.removeEventListener('resize',surTaille);window.removeEventListener('resize',rangerBarre);if(obsBarre)obsBarre.disconnect();if(obsSuite)obsSuite.disconnect();cancelAnimationFrame(suiteRaf);
  root.removeEventListener('click',surTitreVolet,true);root.removeEventListener('toggle',surVolet,true);
  $('.stage-wrap').removeEventListener('transitionend',surFigure);['touchmove','wheel'].forEach(n=>root.removeEventListener(n,surMain));
  $('#next').removeEventListener('click',next);$('#prev').removeEventListener('click',surRetour);
  $('#voice').removeEventListener('click',surVoix);$('#why').removeEventListener('click',surPourquoi);btRejouer.forEach(b=>b.removeEventListener('click',rejouer));
  beatEls.forEach(b=>b.remove());while(svg.firstChild)svg.removeChild(svg.firstChild);
  if('speechSynthesis' in window)speechSynthesis.cancel();
  L.demonter&&L.demonter();
};
}
