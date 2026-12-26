/**
 * pilote-etapes — lit les étapes d'une leçon pilote hors navigateur, pour les scripts gemini-*.
 *
 * Même procédé que scripts/pilotes-fuites.mjs : on importe le moteur avec un noyau de remplacement qui
 * ne monte rien, et `monterPilote(...)` rend { BEATS, STEPS }. Ce que la SCÈNE dessine (titres, figures,
 * légendes) n'est pas lu : un relecteur qui n'a que ce texte ne voit pas l'écran.
 */
import { register } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const WEB = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
export const RACINE = path.dirname(WEB);
export const PILOTE = path.join(WEB, "src/components/pilote");

const STUB = `const stub=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>"":k==="style"?{}:stub(),apply:()=>stub(),set:()=>true});
export function monterLecon(root,construire){const scenes={};const base={E:()=>stub(),lerp:(a,b,t)=>a+(b-a)*t,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),ease:t=>t,fr:x=>String(x),ty:s=>String(s),esc:s=>String(s),RM:{matches:true},wait:()=>Promise.resolve(),show(){},mtext:()=>stub(),setMT(){},svgPt:()=>({x:0,y:0}),scene:(id,def)=>{const s=new Proxy({id,...def,p:{...(def.p||{})},defaults:{...(def.p||{})},g:stub()},{get:(t,k)=>k in t||typeof k==="symbol"?t[k]:stub()});scenes[id]=s;return s;},scenes,hooks:{},S:{ans:{},first:{},lignes:{},vu:{},essais:{}},svg:stub(),defs:stub(),root:stub(),$:()=>stub(),stop(){},etape:()=>null,aller(){},rep:()=>undefined,juste:()=>null,renderMath(){},say(){},plain:t=>t,majNav(){},tween:()=>Promise.resolve(),voir(){}};
return construire(new Proxy(base,{get:(t,k)=>k in t?t[k]:stub()}));}`;
const HOOKS = `export async function resolve(spec, ctx, next) {
  if (/(^|\\/)noyau(\\.js)?$/.test(spec) && ctx.parentURL && ctx.parentURL.includes("/pilote/")) return { url: ${JSON.stringify("data:text/javascript," + encodeURIComponent(STUB))}, shortCircuit: true };
  if (spec.startsWith(".") && !/\\.[cm]?[jt]s$/.test(spec)) { for (const ext of [".js", ".ts"]) { try { return await next(spec + ext, ctx); } catch {} } }
  return next(spec, ctx);
}`;
let pret = false;
let leurre;
function preparer() {
  if (pret) return;
  pret = true;
  register("data:text/javascript," + encodeURIComponent(HOOKS));
  leurre = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : leurre), apply: () => leurre });
  globalThis.window = leurre;
  globalThis.document = leurre;
  globalThis.matchMedia = () => ({ matches: true, addEventListener() {} });
}

/** Les leçons connues (la liste de pilotes-parcours.mjs). */
export function pilotesConnus() {
  const src = readFileSync(path.join(WEB, "scripts/pilotes-parcours.mjs"), "utf8");
  return JSON.parse(src.match(/const PILOTES = (\[[^\]]+\])/)[1]);
}

/** Le chemin du moteur d'une leçon. */
export const cheminMoteur = (lecon) => path.join(PILOTE, `${lecon}-moteur.js`);

/** { BEATS, STEPS, mots } d'une leçon ; lève une erreur claire si le moteur ne se charge pas. */
export async function chargerEtapes(lecon) {
  preparer();
  let mod;
  try { mod = await import(cheminMoteur(lecon)); } catch (e) { throw new Error(`le moteur de « ${lecon} » ne se charge pas : ${String(e.message).split("\n")[0]}`); }
  const r = mod.monterPilote(leurre);
  return { BEATS: r.BEATS || [], STEPS: r.STEPS, mots: r.mots || {}, autrement: r.autrement || null };
}

/** Le texte brut d'un morceau d'écran : balises ôtées, indices et exposants gardés (u_C, t^2), fiches [[a|b]] → b. */
export function brut(s) {
  return String(s ?? "")
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/<sub>(.*?)<\/sub>/g, "_$1")
    .replace(/<sup>(.*?)<\/sup>/g, "^$1")
    .replace(/<br\s*\/?>/g, " ")
    // seulement les vraies balises, et jamais dans une formule : « $a < b$ … $x > 2$ » perdait tout ce qui
    // séparait les deux signes (rapport 34 : cinq énoncés d'inéquation tronqués dans le questionnaire)
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g)
    .map((x, i) => (i % 2 ? x : x.replace(/<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s[^<>]*)?\/?>/g, "")))
    .join("")
    .replace(/&nbsp;|[  ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
/**
 * Ce que l'élève lit d'une étape avant de répondre : les paragraphes de `text`, les formules `tex` (texte de
 * repli), toutes les lignes de `deriv` (la question reste cachée tant qu'elles ne sont pas montrées, noyau.js) et
 * le libellé de la question. Jamais `apres`, qui ne s'affiche qu'une fois la question résolue. Avant le
 * 2026-12-10, seul `text` sortait : 85 des 400 questions d'étape des douze leçons relues par Neon perdaient leur
 * équation ou leurs données (rapports de clés, PR 39 à 50).
 */
export function texteEtape(st) {
  const raw = typeof st.text === "function" ? st.text() : st.text;
  const lignes = (Array.isArray(raw) ? raw : [raw]).map((x) => (x && typeof x === "object" ? x.t : x)).filter(Boolean).map(brut);
  for (const x of st.tex || []) lignes.push(brut(Array.isArray(x) ? x[1] || x[0] : x));
  for (const x of st.deriv || []) lignes.push([brut(x.alt || x.tex), brut(x.r)].filter(Boolean).join(" — "));
  const P = st.verifie || st.pari;
  if (P && P.label) lignes.push(brut(P.label));
  return lignes.filter(Boolean).join("\n");
}
/** Une étape à question à réponse unique connue : { opts:[{t,ok}] } ou null. */
export function questionDe(st) {
  const P = st.verifie || st.pari;
  if (!P || !Array.isArray(P.opts) || P.opts.length < 2) return null;
  if (P.opts.filter((o) => o.ok).length !== 1) return null;
  return P;
}
