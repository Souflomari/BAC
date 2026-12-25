#!/usr/bin/env node
/**
 * safari — le site joué sur WebKit, le moteur de Safari, avec un profil d'iPhone (écran de 375 × 667, au doigt).
 *
 *   node scripts/safari.mjs --porte [--moteur webkit|chromium] [--passe actuel,vieux,prive] [--captures dossier]
 *
 * Trois passes :
 *   actuel  le WebKit de Playwright tel quel : l'accueil, deux leçons de matières différentes jouées en entier, une page
 *           d'exercices, une épreuve ;
 *   vieux   la même chose sur un iOS 15.0 SIMULÉ : les fonctions de JavaScript et les règles CSS arrivées après lui sont
 *           retirées (100dvh, color-mix, :has, :focus-visible, .at(), structuredClone…). La syntaxe, elle, est tenue par
 *           syntaxe-vieux-moteurs.mjs. Ce n'est pas un vieil iPhone : c'est ce qu'on peut savoir sans en avoir un ;
 *   prive   le stockage lève à chaque accès (« Bloquer tous les cookies ») et le service worker est refusé.
 *
 * Relevé partout : erreurs de la page, éléments qui débordent, cibles sous 44 px, scène collée en haut et barre collée
 * en bas. `--porte` : code 1 au premier défaut qui n'est pas dans CONNUS.
 *
 * WebKit ne s'installe que sur la machine de GitHub (.github/workflows/safari.yml). `--moteur chromium` sert à mettre
 * l'essai au point ailleurs ; il ne dit rien de Safari.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import playwright from "playwright-core";
import { jouerEpreuve, jouerExercice, jouerLecon } from "./lib/jouer.mjs";

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const PORTE = args.includes("--porte");
const MOTEUR = opt("--moteur", "webkit");
const PASSES = opt("--passe", "actuel,vieux,prive").split(",");
const CAPTURES = opt("--captures", null);
const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(opt("--port", 4900 + (process.pid % 90)));
const BASE = `http://localhost:${PORT}`;

const LECONS = ["/pilote/radioactivite", "/pilote/expression-genetique"];
const EXERCICES = "/pilote/suites/exercices";
const EPREUVE = "/examens/svt-2025-normale";

/** Défauts du moteur de leçon, décrits dans la PR et laissés à la séance qui le tient. Un défaut nouveau rougit. */
const CONNUS = [
  // avant Safari 16.2 : --st-fa, --st-fb, --st-fc et --st-glass (app/pilote/logarithme/pilote.css) sont des color-mix()
  { motif: /^vieux .* aplat\(s\) de scène remplis de noir/ },
  // la barre des parties : 27 px de haut, et de large selon le nombre d'étapes
  { motif: /\/pilote\/.* button\.beat « / },
  // champ de réponse (41 à 42 px), « Voir le détail » (24 px), petit bouton de correction (43 px)
  { motif: /\/pilote\/.* input\.sans-classe « .* × (4[0-3]) px/ },
  { motif: /\/pilote\/.* button\.eg-saut « .* × 43 px/ }, // « Passer à l'énigme »
  { motif: /\/pilote\/.* summary\.sans-classe « Voir le détail/ },
  { motif: /\/pilote\/.*\/exercices : button\.exos-btn « .* × (4[23]) px/ },
];

// ── L'iOS 15.0 simulé ─────────────────────────────────────────────────────────

const RETIRER_API = () => {
  const sans = (o, ...noms) => { for (const n of noms) try { delete o[n]; } catch { /* absent */ } };
  sans(Array.prototype, "at", "findLast", "findLastIndex", "toSorted", "toReversed", "toSpliced", "with");
  sans(String.prototype, "at", "isWellFormed", "toWellFormed");
  sans(Object, "hasOwn", "groupBy");
  sans(Promise, "withResolvers", "try");
  sans(URL, "canParse", "parse");
  sans(AbortSignal, "timeout", "any");
  sans(Crypto.prototype, "randomUUID");
  sans(Document.prototype, "startViewTransition");
  sans(window, "structuredClone", "requestIdleCallback", "cancelIdleCallback", "BroadcastChannel", "scheduler", "HTMLDialogElement");
  if (window.ServiceWorkerRegistration) sans(ServiceWorkerRegistration.prototype, "navigationPreload");
};
/** Un sélecteur inconnu fait tomber toute sa règle ; une valeur inconnue, sa seule déclaration. */
function vieillirCss(css) {
  return css
    .replace(/@supports[^{]*\{/g, (s) => s.replace(/color-mix\(/g, "inconnu(").replace(/:(?:has|focus-visible)\b/g, ":inconnu").replace(/(\d)[dsl]v([hw])\b/g, "$1inconnu$2"))
    .replace(/[^{};]*:(?:has|focus-visible)\b[^{}]*\{[^{}]*\}/g, "")
    .replace(/(?<=[{;])[^{};]*(?:\d(?:d|s|l)v(?:h|w)\b|color-mix\(|overflow(?:-[xy])?:\s*clip|text-wrap)[^{};]*(?=[;}])/g, (d) => (d.trimStart().startsWith("--") ? `${d.slice(0, d.indexOf(":"))}:inconnu(0)` : ""));
}
const REFUSER = () => {
  for (const n of ["localStorage", "sessionStorage", "caches", "indexedDB"])
    Object.defineProperty(window, n, { configurable: true, get() { throw new DOMException("The operation is insecure.", "SecurityError"); } });
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new DOMException("refusé", "SecurityError"));
  window.__bacHorsLigne = true; // le service essaie de s'installer, et doit échouer sans bruit
};

// ── Ce qu'on relève ───────────────────────────────────────────────────────────

const debords = (page) => page.evaluate(() => {
  const l = document.documentElement.clientWidth;
  const dehors = [];
  if (document.documentElement.scrollWidth > l + 1) dehors.push(`la page défile de côté (${document.documentElement.scrollWidth} px pour ${l})`);
  for (const e of document.querySelectorAll("body *")) {
    if (e.closest(".sr-only, .katex-mathml, [aria-hidden=true], svg *")) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || (r.right <= l + 1 && r.left >= -1)) continue;
    let coupe = false;
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") { coupe = true; break; }
    if (coupe || getComputedStyle(e).position === "fixed" && r.left >= l) continue;
    dehors.push(`${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className).trim().split(/\s+/).slice(0, 2).join(".")} déborde (${Math.round(r.left)} à ${Math.round(r.right)} px)`);
  }
  return dehors.slice(0, 4);
});
/** Les cibles sous 44 px, sauf un lien dans une phrase (WCAG 2.5.8) et une case dont l'étiquette entière se touche. */
const cibles = (page) => page.evaluate(() => {
  const petites = new Map();
  for (const e of document.querySelectorAll("button, a[href], input, select, summary, [role=button]")) {
    const cs = getComputedStyle(e);
    if (cs.visibility === "hidden" || cs.display === "none" || cs.pointerEvents === "none" || e.closest(".sr-only") || e.classList.contains("sr-only")) continue;
    if ((e.tagName === "A" && cs.display === "inline") || e.matches("button.mot")) continue; // dans une phrase
    const r = (e.matches("input[type=radio], input[type=checkbox]") && e.closest("label") ? e.closest("label") : e).getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 0 && cs.position === "absolute") continue;
    // une zone agrandie par ::before / ::after compte
    const plus = ["::before", "::after"].map((p) => getComputedStyle(e, p)).filter((p) => p.content !== "none" && p.position === "absolute");
    const h = Math.max(r.height, ...plus.map((p) => parseFloat(p.height) || 0));
    const w = Math.max(r.width, ...plus.map((p) => parseFloat(p.width) || 0));
    if (h >= 43.5 && w >= 43.5) continue;
    const nom = `${e.tagName.toLowerCase()}.${String(e.className).trim().split(/\s+/)[0] || "sans-classe"}`;
    if (!petites.has(nom)) petites.set(nom, `${nom} « ${(e.getAttribute("aria-label") || e.textContent || e.name || "").trim().slice(0, 24)} » ${Math.round(w)} × ${Math.round(h)} px`);
  }
  // Sous 16 px, l'iPhone agrandit toute la page quand on touche le champ.
  for (const e of document.querySelectorAll("input[type=text], input:not([type]), input[type=search], input[type=email], input[type=password], textarea, select")) {
    const t = parseFloat(getComputedStyle(e).fontSize);
    if (e.offsetParent && t < 16) petites.set(`zoom${e.className}`, `champ ${e.tagName.toLowerCase()}.${String(e.className).split(/\s+/)[0]} en ${t} px : l'iPhone zoome à l'appui`);
  }
  return [...petites.values()];
});
/** Un aplat dont la couleur est inconnue du moteur : SVG le remplit de NOIR (« fill » invalide rend sa valeur initiale). */
const noircis = (page) => page.evaluate(() => {
  const n = new Set();
  const lire = (regles) => { for (const r of regles) {
    if (r.cssRules && !r.selectorText) lire(r.cssRules);
    else if (r.selectorText && /var\(--st-f|inconnu/.test(r.style.getPropertyValue("fill"))) for (const e of document.querySelectorAll(r.selectorText)) if (getComputedStyle(e).fill === "rgb(0, 0, 0)") n.add(e);
  } };
  for (const f of document.styleSheets) lire(f.cssRules);
  return n.size ? [`${n.size} aplat(s) de scène remplis de noir (color-mix inconnu)`] : [];
});
/** La leçon défilée : la scène reste sous l'en-tête, « Suivant » reste au bas de l'écran. */
const collage = async (page) => {
  const lire = () => page.evaluate(() => {
    const s = document.querySelector(".pilote .stage-wrap")?.getBoundingClientRect();
    const n = document.querySelector(".pilote .script > .nav")?.getBoundingClientRect();
    // en haut : l'en-tête du site, ou la barre de la leçon quand elle est collée elle aussi (téléphone)
    const barre = document.querySelector(".pilote .pilote-barre");
    const t = { bottom: Math.max(0, ...[document.querySelector("header"), barre && getComputedStyle(barre).position === "sticky" ? barre : null].filter(Boolean).map((e) => e.getBoundingClientRect().bottom)) };
    const g = document.querySelector(".pilote")?.getBoundingClientRect();
    return { scene: s?.top, sceneH: s?.height, barre: n?.bottom, entete: t?.bottom, h: innerHeight, y: scrollY, fin: g?.bottom, texteSeul: !!document.querySelector(".script.texte-seul") };
  });
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(60);
  const haut = await lire();
  await page.evaluate(() => scrollTo(0, 160));
  await page.waitForTimeout(120);
  const m = await lire();
  await page.evaluate(() => scrollTo(0, 0));
  const d = [];
  if (haut.fin > haut.h && Math.abs(haut.barre - haut.h) > 2) d.push(`barre du bas à ${Math.round(haut.barre)} px pour un écran de ${haut.h}`);
  if (m.y > 100 && m.sceneH > 2 && !m.texteSeul && Math.abs(m.scene - Math.max(m.entete, haut.scene - m.y)) > 2) d.push(`scène décollée après défilement (haut à ${Math.round(m.scene)} px, en-tête à ${Math.round(m.entete)})`);
  if (m.y > 100 && m.fin > m.h && Math.abs(m.barre - m.h) > 2) d.push(`barre décollée après défilement (${Math.round(m.barre)} px pour ${m.h})`);
  return d;
};

// ── Lancer ────────────────────────────────────────────────────────────────────

const t0 = Date.now();
const serveur = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: WEB, stdio: "ignore", detached: true });
process.on("exit", () => { try { process.kill(-serveur.pid); } catch { /* déjà mort */ } });
process.on("SIGINT", () => process.exit(130));
let pret = false;
for (let i = 0; i < 120 && !pret; i++) { pret = await fetch(`${BASE}/`).then((r) => r.ok, () => false); if (!pret) await new Promise((r) => setTimeout(r, 500)); }
if (!pret) { console.error("safari : `next start` n'a pas répondu"); process.exit(1); }

const navigateur = await playwright[MOTEUR].launch(MOTEUR === "chromium" ? { executablePath: process.env.PW_CHROMIUM_PATH || "/opt/pw-browsers/chromium" } : {});
console.log(`safari : ${MOTEUR} ${navigateur.version()}`);
const defauts = new Set();
if (CAPTURES) fs.mkdirSync(CAPTURES, { recursive: true });

async function passer(passe, chemin, jouer) {
  const { defaultBrowserType: _d, ...iphone } = playwright.devices["iPhone 8"];
  const contexte = await navigateur.newContext({ ...iphone, reducedMotion: "reduce" });
  // Sur Linux, WebKit réserve 10 px à des barres de défilement que l'iPhone pose par-dessus la page : sans ceci, toute
  // page défile de côté et la barre du bas paraît décollée.
  await contexte.addInitScript(() => {
    try {
      const s = new CSSStyleSheet();
      s.replaceSync("::-webkit-scrollbar{display:none}");
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
    } catch { /* moteur sans feuille construite */ }
  });
  if (passe === "vieux") {
    await contexte.addInitScript(RETIRER_API);
    await contexte.addInitScript(() => { window.__bacHorsLigne = true; }); // le service s'installe, sans les fonctions récentes côté page
    await contexte.route(/\/_next\/static\/css\//, async (route) => {
      const r = await route.fetch();
      await route.fulfill({ response: r, body: vieillirCss(await r.text()) });
    });
  }
  if (passe === "prive") await contexte.addInitScript(REFUSER);
  const page = await contexte.newPage();
  const vus = new Set();
  const noter = (d) => vus.add(`${passe} ${chemin} : ${d}`);
  page.on("pageerror", (e) => noter(`erreur de la page — ${e.message.split("\n")[0]}`));
  page.on("console", (m) => { if (m.type() === "error") noter(`console — ${m.text().slice(0, 200)}`); });
  const mesurer = async () => { for (const d of [...(await debords(page)), ...(await cibles(page))]) noter(d); };
  const debut = Date.now();
  let etapes = 1;
  try {
    await page.goto(BASE + chemin, { waitUntil: "load" });
    await page.waitForFunction(() => window.__bacVivant === true, null, { timeout: 20000 });
    await page.waitForTimeout(300);
    await mesurer();
    if (CAPTURES) await page.screenshot({ path: path.join(CAPTURES, `${passe}${chemin.replaceAll("/", "-")}-debut.png`) });
    if (jouer) {
      const r = await jouer(page);
      etapes = r.etapes;
      r.defauts.forEach(noter);
      await mesurer();
    }
    if (await page.evaluate(() => { const b = document.getElementById("hydratation-perdue"); return !!b && !b.hidden; })) noter("le bandeau « la page n'a pas fini de se charger » est affiché");
    if (CAPTURES) await page.screenshot({ path: path.join(CAPTURES, `${passe}${chemin.replaceAll("/", "-")}-fin.png`) });
  } catch (e) {
    noter(e.message.split("\n").slice(0, 3).join(" "));
  }
  await contexte.close();
  console.log(`${vus.size ? "·" : "✓"} ${passe} ${chemin} : ${etapes} étape(s), ${vus.size} relevé(s), ${Math.round((Date.now() - debut) / 1000)} s`);
  for (const v of vus) defauts.add(v);
}

const lecon = (page) => jouerLecon(page, { aChaque: async (p, i) => [...(await debords(p)), ...(await collage(p)), ...(i % 8 === 1 ? await cibles(p) : []), ...(i === 1 ? await noircis(p) : [])] });
const travaux = PASSES.flatMap((p) => [
  [p, LECONS[0], lecon],
  ...(p === "prive" ? [] : [[p, LECONS[1], lecon]]),
  [p, "/", null],
  [p, EXERCICES, jouerExercice],
  [p, EPREUVE, jouerEpreuve],
]);
travaux.sort((a, b) => (b[2] === lecon) - (a[2] === lecon)); // les longues d'abord
await Promise.all([0, 1, 2].map(async () => { while (travaux.length) await passer(...travaux.shift()); }));
await navigateur.close();

// Le même relevé à dix étapes n'est qu'un défaut : on garde la première étape et on compte.
const groupes = new Map();
for (const d of defauts) {
  const cle = d.replace(/étape \d+ : /, "").replace(/-?\d+ (?:à|×) -?\d+ px/, "…");
  const g = groupes.get(cle);
  if (g) g.n++; else groupes.set(cle, { d, n: 1 });
}
let nouveaux = 0;
for (const { d, n } of groupes.values()) {
  const connu = CONNUS.find((c) => c.motif.test(d));
  if (!connu) nouveaux++;
  console.log(`  ${connu ? "connu" : "✗"} ${d}${n > 1 ? ` (${n} fois)` : ""}`);
}
console.log(`safari (${MOTEUR}) : ${nouveaux ? `${nouveaux} défaut(s)` : "aucun défaut nouveau ✓"} — ${Math.round((Date.now() - t0) / 1000)} s`);
process.exit(nouveaux && PORTE ? 1 : 0);
