/**
 * pilotes-fuites — les défauts qu'aucun autre contrôle ne voit : la réponse lisible avant la question.
 *
 *   node scripts/pilotes-fuites.mjs [--pilote nom] [--porte] [--detail]
 *
 * Tiré des relectures de cinq leçons (docs/revue-externe/rapports/16, 20 et 21). Le script lit les
 * étapes de chaque leçon hors navigateur et cherche, pour chaque étape à question :
 *   F1  la bonne réponse est la seule chiffrée (ou la seule sans chiffre) ;
 *   F2  la bonne réponse est nettement la plus longue ;
 *   F3  la bonne réponse est la seule justifiée (ou la seule sans justification) ;
 *   F4  un leurre annonce sa propre erreur (« 1,0 mol : V laissé en mL ») ;
 *   F5  une question qui se répond par oui ou non ;
 *   F6  la bonne réponse est écrite dans l'étape précédente (texte, note, rétroactions) ;
 *   F7  la bonne réponse est écrite dans le texte de l'étape elle-même.
 * Il ne voit pas ce que la SCÈNE dessine (titre, sous-titre, figure) : cela reste au relecteur.
 * Sans --porte, il informe. Avec --porte, il échoue si une leçon dépasse son plafond (cliquet).
 */
import { register } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PILOTE = path.join(WEB, "src/components/pilote");
// un noyau de remplacement : il ne monte rien, il rend le script de la leçon
const STUB = `const stub=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>"":k==="style"?{}:stub(),apply:()=>stub(),set:()=>true});
export function monterLecon(root,construire){const scenes={};const base={E:()=>stub(),lerp:(a,b,t)=>a+(b-a)*t,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),ease:t=>t,fr:x=>String(x),ty:s=>String(s),esc:s=>String(s),RM:{matches:true},wait:()=>Promise.resolve(),show(){},mtext:()=>stub(),setMT(){},svgPt:()=>({x:0,y:0}),scene:(id,def)=>{const s=new Proxy({id,...def,p:{...(def.p||{})},defaults:{...(def.p||{})},g:stub()},{get:(t,k)=>k in t||typeof k==="symbol"?t[k]:stub()});scenes[id]=s;return s;},scenes,hooks:{},S:{ans:{},first:{},lignes:{},vu:{},essais:{}},svg:stub(),defs:stub(),root:stub(),$:()=>stub(),stop(){},etape:()=>null,aller(){},rep:()=>undefined,juste:()=>null,renderMath(){},say(){},plain:t=>t,majNav(){},tween:()=>Promise.resolve(),voir(){}};
return construire(new Proxy(base,{get:(t,k)=>k in t?t[k]:stub()}));}`;
const HOOKS = `export async function resolve(spec, ctx, next) {
  if (/(^|\\/)noyau(\\.js)?$/.test(spec) && ctx.parentURL && ctx.parentURL.includes("/pilote/")) return { url: ${JSON.stringify("data:text/javascript," + encodeURIComponent(STUB))}, shortCircuit: true };
  if (spec.startsWith(".") && !/\\.[cm]?[jt]s$/.test(spec)) { for (const ext of [".js", ".ts"]) { try { return await next(spec + ext, ctx); } catch {} } }
  return next(spec, ctx);
}`;
register("data:text/javascript," + encodeURIComponent(HOOKS));
const leurre = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : leurre), apply: () => leurre });
globalThis.window = leurre;
globalThis.document = leurre;
globalThis.matchMedia = () => ({ matches: true, addEventListener() {} });

const args = process.argv.slice(2);
const SEUL = args.includes("--pilote") ? args[args.indexOf("--pilote") + 1] : null;
const PORTE = args.includes("--porte");
const DETAIL = args.includes("--detail");
const PLAFONDS = JSON.parse(readFileSync(path.join(WEB, "scripts/pilotes-fuites.plafonds.json"), "utf8"));
const src = readFileSync(path.join(WEB, "scripts/pilotes-parcours.mjs"), "utf8");
const PILOTES = JSON.parse(src.match(/const PILOTES = (\[[^\]]+\])/)[1]).filter((p) => !SEUL || p === SEUL);

const plain = (s) => String(s ?? "").replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1").replace(/\[\[([^\]]*)\]\]/g, "$1").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/[*_{}$\\]/g, "").replace(/\s+/g, " ").trim();
const norm = (s) => plain(s).toLowerCase().replace(/[’']/g, "'").replace(/[  ]/g, " ");
const texteDe = (st) => { const raw = typeof st.text === "function" ? st.text() : st.text; return (Array.isArray(raw) ? raw : [raw]).map((x) => (x && typeof x === "object" ? x.t : x)).filter(Boolean).map(plain).join(" "); };
const apresDe = (P) => { const a = P && P.apres; if (!a) return ""; return plain(typeof a === "string" ? a : a.html || a.t || ""); };
const med = (a) => { const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : 0; };
const chiffre = (s) => /\d/.test(s.replace(/[₀-₉⁰¹²³⁴-⁹]/g, "").replace(/\b[A-Za-z]{1,3}\d\b/g, ""));
const justifie = (s) => /\s:\s|\bcar\b|\bdonc\b|\bpuisque\b|\bparce qu/.test(s);
const SAVEU = /:\s.*\b(oubli\w*|laiss\w*|confond\w*|invers\w*|au lieu|à la place|pris pour|non converti\w*|sans convertir)\b/i;
const nombres = (s) => (plain(s).match(/\d+(?:[,.]\d+)?/g) || []).filter((n) => n.replace(/[,.]/g, "").length >= 2 && !["10", "100", "1000"].includes(n));

let total = 0, rouge = false;
for (const lecon of PILOTES) {
  let STEPS;
  try { STEPS = (await import(path.join(PILOTE, `${lecon}-moteur.js`))).monterPilote(leurre).STEPS; }
  catch (e) { console.log(`${lecon} : le moteur ne se charge pas (${String(e.message).split("\n")[0]})`); rouge = true; continue; }
  const trouves = [];
  STEPS.forEach((st, i) => {
    const P = st.verifie || st.pari;
    if (!P || !Array.isArray(P.opts) || !P.opts.length) return;
    const opts = P.opts.map((o) => ({ ...o, p: plain(o.t) }));
    const ok = opts.filter((o) => o.ok), faux = opts.filter((o) => !o.ok);
    const note = (code, msg) => trouves.push(`${code} ${st.cle} — ${msg}`);
    if (opts.some((o) => /^(oui|non)\b/i.test(o.p))) note("F5", `question oui/non (« ${opts.map((o) => o.p.slice(0, 24)).join(" | ")} »)`);
    faux.forEach((o) => { if (SAVEU.test(o.p)) note("F4", `le leurre s'annonce : « ${o.p.slice(0, 70)} »`); });
    if (ok.length !== 1 || faux.length < 2) return;
    const b = ok[0];
    if (chiffre(b.p) !== faux.some((o) => chiffre(o.p)) && faux.every((o) => chiffre(o.p) === chiffre(faux[0].p))) note("F1", `bonne réponse seule ${chiffre(b.p) ? "chiffrée" : "sans chiffre"} : « ${b.p.slice(0, 60)} »`);
    const m = med(faux.map((o) => o.p.length));
    if (b.p.length > 1.5 * m && b.p.length - m > 15) note("F2", `bonne réponse ${b.p.length} caractères, leurres ${m} : « ${b.p.slice(0, 60)} »`);
    if (faux.every((o) => justifie(o.p) !== justifie(b.p))) note("F3", `bonne réponse seule ${justifie(b.p) ? "justifiée" : "sans justification"} : « ${b.p.slice(0, 60)} »`);
    const propre = nombres(b.t).filter((n) => !faux.some((o) => nombres(o.t).includes(n)));
    const dans = (zone, code, ou) => {
      const z = norm(zone);
      if (!z) return;
      const nb = norm(b.t);
      if (nb.length >= 14 && z.includes(nb)) return note(code, `la bonne réponse est écrite ${ou} : « ${b.p.slice(0, 60)} »`);
      const n = propre.find((x) => new RegExp(`(^|[^\\d,.])${x.replace(/[.,]/g, "[,.]")}($|[^\\d])`).test(z));
      if (n) note(code, `le nombre de la bonne réponse (${n}) est écrit ${ou}`);
    };
    dans(texteDe(st), "F7", "dans le texte de l'étape");
    const prev = STEPS[i - 1];
    if (prev) {
      const PP = prev.verifie || prev.pari;
      dans([texteDe(prev), apresDe(PP), ...((PP && PP.opts) || []).map((o) => plain(o.fb))].join(" "), "F6", `à l'étape précédente (${prev.cle})`);
    }
  });
  const plafond = PLAFONDS[lecon] ?? 0;
  const etat = trouves.length > plafond ? "✗" : trouves.length < plafond ? "↓" : "✓";
  if (trouves.length > plafond) rouge = true;
  total += trouves.length;
  const parCode = {};
  trouves.forEach((t) => { parCode[t.slice(0, 2)] = (parCode[t.slice(0, 2)] || 0) + 1; });
  console.log(`${etat} ${lecon} : ${trouves.length} signalement(s) (plafond ${plafond}) ${Object.entries(parCode).map(([k, v]) => `${k}×${v}`).join(" ")}`);
  if (DETAIL || trouves.length > plafond) trouves.forEach((t) => console.log(`    ${t}`));
}
console.log(`pilotes-fuites : ${total} signalement(s) sur ${PILOTES.length} leçon(s)`);
if (PORTE && rouge) { console.log("pilotes-fuites : une leçon dépasse son plafond ✗ (corriger, ou justifier puis relever le plafond dans scripts/pilotes-fuites.plafonds.json)"); process.exit(1); }
