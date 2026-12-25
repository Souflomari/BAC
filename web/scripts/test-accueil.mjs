/**
 * test-accueil.mjs — les deux scripts que l'accueil exécute avant la première peinture (`lib/accueil-avant-peinture.ts`).
 *
 * Ils portent dans la page deux fonctions du site (`repriseLecon`, `aDejaRepondu`), écrites avec `toString()`. Une fonction
 * qui se mettrait à dépendre d'un import casserait en silence : le `catch` avale l'erreur et l'élève de retour revoit
 * l'énigme. Ici elles tournent isolées, sans rien du module, et doivent dire la même chose que l'original.
 *
 * Depuis `web/` :   node --test scripts/test-accueil.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { scriptVisite, SCRIPT_RETOUR } = jiti(path.join(WEB, "src/lib/accueil-avant-peinture.ts"));
const { repriseLecon } = jiti(path.join(WEB, "src/lib/reprise-lecon.ts"));
const { PILOTES_PROPOSES } = jiti(path.join(WEB, "src/lib/pilotes.ts"));
const { aDejaRepondu } = jiti(path.join(WEB, "src/lib/revision-legere.ts"));

const TITRES = { suites: "Les suites numériques", radioactivite: "Décroissance radioactive </script>" };
const T = (jours) => new Date(Date.now() - jours * 86_400_000).toISOString();
const etape = (notion, index, total, jours = 2) => ({ type: "lecon_etape", notion, index, total, t: T(jours) });

/** Le navigateur réduit à ce que les scripts touchent. `lire` remplace `localStorage.getItem`. */
function jouer(lire) {
  const noeuds = {};
  const html = {};
  const document = {
    documentElement: { setAttribute: (k, v) => (html[k] = v) },
    querySelector: (s) => (noeuds[s] ??= { attrs: {}, hidden: true, setAttribute(k, v) { this.attrs[k] = v; } }),
  };
  const contexte = { document, localStorage: { getItem: lire } };
  contexte.window = contexte;
  vm.createContext(contexte);
  vm.runInContext(scriptVisite(TITRES), contexte);
  vm.runInContext(SCRIPT_RETOUR, contexte);
  return { visite: html["data-visite"], de: (n) => noeuds[`[data-retour-${n}]`], noeuds };
}

test("jamais venu, journal abîmé, leçon inconnue ou stockage refusé : première visite, rien n'est écrit", () => {
  const lectures = [() => null, () => "[]", () => "{", () => "3", () => "[null]", () => JSON.stringify([etape("inconnue", 3, 9)]),
    () => JSON.stringify([etape("constructor", 3, 9)]), () => { throw new Error("SecurityError"); }];
  for (const l of lectures) {
    const r = jouer(l);
    assert.equal(r.visite, undefined, String(l));
    assert.deepEqual(r.noeuds, {});
  }
});

test("élève de retour : le script écrit ce que disent les fonctions du site", () => {
  const journaux = {
    enCours: [etape("suites", 3, 30)],
    aReprendre: [{ ...etape("suites", 30, 30), a_reprendre: 9 }],
    deuxLecons: [etape("radioactivite", 12, 45), etape("suites", 3, 30)],
    finie: [etape("suites", 30, 30)],
    exercices: [etape("suites", 30, 30), { type: "exo_reponse", notion: "suites", t: T(1), juste: false }],
    aujourdhui: [{ type: "lecon_reponse", notion: "suites", t: T(0) }, etape("suites", 4, 30, 0)],
    titreHostile: [etape("radioactivite", 12, 45)],
  };
  for (const [nom, j] of Object.entries(journaux)) {
    const attendu = repriseLecon(j, (c) => c in TITRES);
    const r = jouer(() => JSON.stringify(j));
    assert.equal(r.visite, "retour", nom);
    assert.equal(r.de("titre").textContent, TITRES[attendu.cle], nom);
    assert.equal(r.de("phrase").textContent, attendu.phrase, nom);
    assert.equal(r.de("action").textContent, attendu.action, nom);
    assert.equal(r.de("action").attrs.href, attendu.href, nom);
    assert.equal(r.noeuds["[data-retour-suivante]"]?.hidden === false, attendu.href.endsWith("/exercices") || !!attendu.autre, nom);
    assert.equal(r.noeuds["[data-retour-revoir]"]?.attrs["data-attente"] === "non", !aDejaRepondu(j, Date.now()), nom);
  }
});

test("un titre ne peut pas fermer la balise <script>, et la syntaxe reste celle des vieux navigateurs", () => {
  const s = scriptVisite(TITRES);
  assert.ok(!s.includes("</"), "« </ » dans le script");
  for (const src of [s, SCRIPT_RETOUR]) assert.ok(!/\?\.|\?\?/.test(src), "chaînage optionnel ou « ?? »");
});

test("« Relire le cours », dans une leçon, mène toujours à un cours écrit", () => {
  const sans = PILOTES_PROPOSES.filter((p) => p.chapitre && !existsSync(path.join(WEB, "../content", p.matiere, p.chapitre, "lesson.md")));
  assert.deepEqual(sans.map((p) => `${p.cle} → ${p.matiere}/${p.chapitre}`), []);
});

/* Audit du 25 décembre : l'aperçu tournait en `NEXT_PUBLIC_AUTH_MODE=live` et « Se connecter » créait de vrais comptes,
 * alors que la page Confidentialité dit qu'il n'y en a pas. Le réglage d'hébergement ne doit plus suffire. */
test("sans comptes ouverts, le mode « live » de l'hébergeur reste fermé, et la page Confidentialité dit vrai", () => {
  const { COMPTES_OUVERTS, modeCompte } = jiti(path.join(WEB, "src/lib/auth/mode.ts"));
  const avant = process.env.NEXT_PUBLIC_AUTH_MODE;
  try {
    process.env.NEXT_PUBLIC_AUTH_MODE = "live";
    assert.equal(modeCompte(), COMPTES_OUVERTS ? "live" : "off");
    delete process.env.NEXT_PUBLIC_AUTH_MODE;
    assert.equal(modeCompte(), "off");
  } finally {
    if (avant === undefined) delete process.env.NEXT_PUBLIC_AUTH_MODE;
    else process.env.NEXT_PUBLIC_AUTH_MODE = avant;
  }
  const conf = readFileSync(path.join(WEB, "src/app/confidentialite/page.tsx"), "utf8");
  assert.equal(/pas de compte|aucun compte|sans compte/i.test(conf), !COMPTES_OUVERTS);
});
