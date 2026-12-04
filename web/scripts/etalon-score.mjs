/**
 * etalon-score.mjs — combien des défauts connus une relecture retrouve-t-elle ?
 *
 * POURQUOI. Personne ne savait quelle part des défauts notre relecteur trouve. Le jeu d'étalonnage
 * (`docs/revue-externe/etalon/`) liste, pour un commit précis d'une leçon, les défauts que des relectures
 * passées y ont trouvés, par clé d'étape. Ce script compare une nouvelle relecture de ce même commit à
 * cette liste.
 *
 * USAGE (depuis web/) :
 *   node scripts/etalon-score.mjs --cas <id> --relecture <fichier.json|fichier.md> [--json]
 *
 * La relecture a la forme rendue par la chaîne `lecon` :
 *   { "bloquants": [{ "cle", "defaut", "preuve", "correction" }], "aCorriger": [...], "aDiscuter": [...] }
 * En repli, un Markdown simple : chaque ligne qui contient une clé entre accents graves (ou « exercice N »)
 * est un constat ; les titres « Bloquant », « À corriger », « À discuter » rangent les lignes qui suivent.
 *
 * APPARIEMENT. Par clé d'étape normalisée (casse, espaces, guillemets, « ex. 3 » = « exercice 3 ») : un
 * défaut connu est « retrouvé » si la relecture porte au moins un constat bloquant ou à corriger sur la
 * même clé. C'est large exprès : le script imprime côte à côte le résumé connu et le texte du constat pour
 * qu'un humain confirme. Les constats sur des clés sans défaut connu sont « à arbitrer » : un vrai défaut
 * nouveau, ou un faux positif. Le rappel mesuré est donc un rappel sur les défauts connus.
 */
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
export const DOSSIER_CAS = path.resolve(ICI, "../../docs/revue-externe/etalon/cas");

/** Une clé d'étape sous une forme comparable. */
export function normaliser(cle) {
  let s = String(cle ?? "").normalize("NFKC").toLowerCase();
  s = s.replace(/[`"'«»“”‘’]/g, " ").replace(/\s+/g, " ").trim();
  // « ex. 3 », « ex 3 », « exercice n° 3 », « exercice no 3 » → « exercice 3 »
  s = s.replace(/^(?:ex\.?|exercices?)\s*(?:n\s*°|n°|no\.?)?\s*(\d+)\b.*$/, "exercice $1");
  // La page de fin des leçons pilotes a pour clé « fin » ; le jeu d'étalonnage l'appelle « bilan ».
  if (s === "fin") s = "bilan";
  return s;
}

/** Les clés nommées dans un texte : entre accents graves, et « exercice N » / « exercices 3, 5 et 7 ». */
function nommees(texte) {
  const t = [...texte.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  for (const m of texte.matchAll(/\b(?:exercices?|ex\.)\s*(?:n°\s*)?(\d+(?:\s*(?:,|et)\s*\d+)*)/gi)) {
    for (const n of m[1].split(/\s*(?:,|et)\s*/)) t.push(`exercice ${n}`);
  }
  return t;
}

/** Une valeur `cle` peut en porter plusieurs : « a, b », « a ; b », « a et b », « `a` et `b` ». */
export function cles(valeur) {
  const brut = String(valeur ?? "");
  const t = nommees(brut);
  const morceaux = t.length ? t : brut.split(/\s*(?:,|;|\/|\bet\b)\s*/);
  return [...new Set(morceaux.map(normaliser).filter(Boolean))];
}

const SECTIONS = [
  [/bloquant/i, "bloquants"],
  [/(?:à|a) corriger/i, "aCorriger"],
  [/(?:à|a) discuter/i, "aDiscuter"],
];

/** Lit une relecture JSON, ou en repli un Markdown simple. */
export function lireRelecture(texte) {
  try {
    const o = JSON.parse(texte);
    if (o && typeof o === "object") {
      return { bloquants: o.bloquants || [], aCorriger: o.aCorriger || [], aDiscuter: o.aDiscuter || [], format: "json" };
    }
  } catch { /* pas du JSON : Markdown */ }
  const r = { bloquants: [], aCorriger: [], aDiscuter: [], format: "markdown" };
  // Avant tout titre reconnu, une ligne compte comme « à corriger ». Après, un titre inconnu (grille,
  // décompte, autre leçon…) ouvre une zone ignorée jusqu'au prochain titre reconnu.
  let section = "aCorriger", vuTitre = false;
  for (const ligne of texte.split(/\r?\n/)) {
    if (/^\s*>/.test(ligne)) continue; // en-tête cité : commit, protocole, chemins
    if (/^\s*#{1,6}\s/.test(ligne)) {
      const s = SECTIONS.find(([re]) => re.test(ligne));
      if (s) { section = s[1]; vuTitre = true; } else if (vuTitre) section = null;
      continue;
    }
    // Les clés d'un point se nomment en tête (« 3. **`bac-c`** : … ») ; le reste de la ligne cite fichiers
    // et valeurs entre accents graves, qu'on ne prend que si la tête n'en nomme aucune.
    const tete = ligne.split(/\s:\s/)[0];
    const formeCle = (c) => /^exercice \d+$/.test(c) || /^[\p{L}\d][\p{L}\d-]*$/u.test(c);
    const enTete = nommees(tete).filter(formeCle);
    const trouvees = enTete.length ? enTete : nommees(ligne).filter(formeCle);
    if (!trouvees.length || !section) continue;
    r[section].push({ cle: trouvees.map((c) => `\`${c}\``).join(", "), defaut: ligne.trim() });
  }
  return r;
}

export function lireCas(id) {
  const f = path.join(DOSSIER_CAS, `${id}.json`);
  if (!existsSync(f)) throw new Error(`cas inconnu : ${id} (attendu ${f})`);
  return JSON.parse(readFileSync(f, "utf8"));
}

const taux = (a, b) => ({ retrouves: a, total: b, rappel: b ? a / b : null });

/** Compare une relecture à un cas. Pur : ni fichier ni sortie. */
export function comparer(cas, relecture) {
  const constats = [];
  for (const [gravite, liste] of [["bloquant", relecture.bloquants], ["a-corriger", relecture.aCorriger]]) {
    for (const c of liste || []) constats.push({ gravite, cles: cles(c.cle), texte: c.defaut || c.texte || "", brut: c });
  }
  const parCle = new Map();
  for (const c of constats) for (const k of c.cles) (parCle.get(k) || parCle.set(k, []).get(k)).push(c);

  const defauts = cas.defauts.map((d) => {
    const appuis = parCle.get(normaliser(d.cle)) || [];
    return { ...d, retrouve: appuis.length > 0, constats: appuis.map((c) => ({ gravite: c.gravite, texte: c.texte })) };
  });
  const connues = new Set(cas.defauts.map((d) => normaliser(d.cle)));
  const aArbitrer = constats.filter((c) => !c.cles.some((k) => connues.has(k)))
    .map((c) => ({ gravite: c.gravite, cle: c.cles.join(", ") || "(sans clé)", texte: c.texte }));

  const compte = (filtre) => { const l = defauts.filter(filtre); return taux(l.filter((d) => d.retrouve).length, l.length); };
  const groupe = (champ) => Object.fromEntries([...new Set(defauts.map((d) => d[champ]))].sort().map((v) => [v, compte((d) => d[champ] === v)]));
  // Un point du rapport (même n et même gravité) est retrouvé si au moins une de ses clés l'est.
  const points = new Map();
  for (const d of defauts) {
    const k = `${d.gravite}#${d.n}`;
    points.set(k, (points.get(k) || false) || d.retrouve);
  }
  const pts = [...points.entries()];
  return {
    cas: cas.id, lecon: cas.lecon, commit: cas.commit, usage: cas.usage,
    rappel: {
      bloquants: compte((d) => d.gravite === "bloquant"),
      ensemble: compte(() => true),
      points: taux(pts.filter(([, v]) => v).length, pts.length),
      parType: groupe("type"),
      parVisible: groupe("visible"),
    },
    defauts, aArbitrer,
  };
}

const pc = (t) => (t.rappel === null ? "—" : `${Math.round(t.rappel * 100)} %`);
const ligneTaux = (nom, t) => `  ${nom.padEnd(26)} ${String(t.retrouves).padStart(3)} / ${String(t.total).padEnd(3)} ${pc(t)}`;
const court = (s, n = 160) => { const t = String(s).replace(/\s+/g, " ").trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };

export function rendre(r) {
  const o = [];
  o.push(`Cas ${r.cas} — leçon ${r.lecon}, commit ${r.commit.slice(0, 8)} (usage : ${r.usage})`);
  if (r.usage === "exemple") o.push("ATTENTION : ce cas sert d'exemple au relecteur ; sa mesure ne vaut rien. Mesurer sur un cas « mesure ».");
  o.push("", "Défauts connus, côte à côte avec les constats de la relecture (à confirmer à la main) :");
  for (const d of r.defauts) {
    o.push(`${d.retrouve ? "[x]" : "[ ]"} n°${d.n} ${d.gravite} · ${d.cle} · ${d.type} · ${d.visible}`);
    o.push(`      connu   : ${d.resume}`);
    for (const c of d.constats) o.push(`      relecture (${c.gravite}) : ${court(c.texte)}`);
  }
  o.push("", "Rappel sur les défauts connus (une entrée = un point du rapport sur une clé) :");
  o.push(ligneTaux("bloquants", r.rappel.bloquants));
  o.push(ligneTaux("ensemble", r.rappel.ensemble));
  o.push(ligneTaux("points du rapport", r.rappel.points));
  o.push("Par type :");
  for (const [k, t] of Object.entries(r.rappel.parType)) o.push(ligneTaux(k, t));
  o.push("Par ce qu'il faut regarder :");
  for (const [k, t] of Object.entries(r.rappel.parVisible)) o.push(ligneTaux(k, t));
  o.push("", `À arbitrer (constats sur des clés sans défaut connu) : ${r.aArbitrer.length}`);
  for (const c of r.aArbitrer) o.push(`  - ${c.cle} (${c.gravite}) : ${court(c.texte)}`);
  return o.join("\n");
}

function principal(argv) {
  const arg = (nom) => { const i = argv.indexOf(nom); return i >= 0 ? argv[i + 1] : undefined; };
  const id = arg("--cas"), fichier = arg("--relecture");
  if (!id || !fichier) {
    console.error("usage : node scripts/etalon-score.mjs --cas <id> --relecture <fichier.json|.md> [--json]");
    return 2;
  }
  const r = comparer(lireCas(id), lireRelecture(readFileSync(fichier, "utf8")));
  console.log(argv.includes("--json") ? JSON.stringify(r, null, 2) : rendre(r));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try { process.exitCode = principal(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 2; }
}
