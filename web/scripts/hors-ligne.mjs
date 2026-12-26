#!/usr/bin/env node
/**
 * hors-ligne — les pages déjà ouvertes se rouvrent et se JOUENT sans réseau, et deux constructions ne se mélangent
 * jamais (ADR 0056). Un vrai navigateur, le vrai build, un relais entre les deux qui coupe le réseau.
 *
 *   node scripts/hors-ligne.mjs --porte [--moteur chromium|webkit] [--scenario versions[,…]] [--b dossier]
 *
 * Il faut un build (npm run build). La seconde construction est DÉRIVÉE de la première : tous les fichiers de
 * _next/static changent de nom, l'identifiant de construction aussi. C'est plus dur qu'une vraie
 * mise en ligne, où beaucoup de fichiers restent communs. `--b <racine>` : une vraie seconde construction à la place (un autre dossier web/ construit). `--arret <racine>` : un dossier construit avec
 * NEXT_PUBLIC_HORS_LIGNE=0, pour jouer l'arrêt tel qu'il serait mis en ligne ; sans lui, seul /sw.js est remplacé.
 *
 * Chaque scénario a son relais, donc son origine et son stockage : ils tournent ensemble.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import playwright from "playwright-core";
import { avecBanc } from "./lib/banc-navigateur.mjs";
import { jouerEpreuve, jouerExercice, jouerLecon } from "./lib/jouer.mjs";

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const PORTE = args.includes("--porte");
const MOTEUR = opt("--moteur", "chromium");
const SEULS = opt("--scenario", null)?.split(",");
const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(opt("--port", 4700 + (process.pid % 200)));

const LECON = "/pilote/radioactivite";
const EXERCICES = `${LECON}/exercices`;
const EPREUVE = "/examens/svt-2025-normale";
const COURS = "/notions/maths/suites-numeriques";
const JAMAIS_OUVERTE = "/pilote/logarithme";

// ── La seconde construction ───────────────────────────────────────────────────

/** Copie .next en renommant tout ce qui est nommé par son contenu. Seules les pages de l'essai sont reprises. */
function deriver(destination) {
  const source = path.join(WEB, ".next");
  const id = fs.readFileSync(path.join(source, "BUILD_ID"), "utf8").trim();
  const nouvelId = `B${id.slice(1, -1)}B`;
  const empreintes = new Set();
  const lister = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lister(path.join(d, e.name)) : [path.join(d, e.name)]));
  const statiques = lister(path.join(source, "static"));
  for (const f of statiques) if (/\.(js|css)$/.test(f)) for (const m of path.basename(f).matchAll(/[0-9a-f]{16}/g)) empreintes.add(m[0]);
  const change = (t) => t.split(id).join(nouvelId).replace(/(?<![0-9a-f])[0-9a-f]{16}(?![0-9a-f])/g, (h) => (empreintes.has(h) ? h.slice(8) + h.slice(0, 8) : h));
  const garder = /server\/app\/(index|examens|pilote\/(radioactivite|logarithme|suites|muscle)(\/exercices)?|examens\/svt-2025-normale|sw\.js|_not-found)\.(html|rsc|meta|body)$/;
  for (const f of lister(source)) {
    const rel = path.relative(source, f);
    if (rel.startsWith("cache/") || rel === "trace" || (/^server\/app\/.*\.(html|rsc|meta|body)$/.test(rel) && !garder.test(rel))) continue;
    const vers = path.join(destination, ".next", change(rel));
    fs.mkdirSync(path.dirname(vers), { recursive: true });
    if (/\.(js|css|json|html|rsc|meta|body|map|mjs)$/.test(rel) || !path.extname(rel)) {
      fs.writeFileSync(vers, change(fs.readFileSync(f, "utf8")));
    } else fs.copyFileSync(f, vers);
  }
  for (const n of ["package.json", "next.config.mjs"]) fs.copyFileSync(path.join(WEB, n), path.join(destination, n));
  for (const n of ["node_modules", "public"]) fs.symlinkSync(path.join(WEB, n), path.join(destination, n));
  return destination;
}

const serveurs = [];
const temporaire = fs.mkdtempSync(path.join(os.tmpdir(), "hors-ligne-"));
const nettoyer = () => {
  for (const s of serveurs) try { process.kill(-s.pid); } catch { /* déjà mort */ }
  fs.rmSync(temporaire, { recursive: true, force: true });
};
process.on("exit", nettoyer);
process.on("SIGINT", () => process.exit(130));

async function servir(racine, port) {
  serveurs.push(spawn("npx", ["next", "start", "-p", String(port)], { cwd: racine, stdio: "ignore", detached: true }));
  for (let i = 0; i < 120; i++) {
    if (await fetch(`http://127.0.0.1:${port}${LECON}`).then((r) => r.ok, () => false)) return port;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`le serveur de ${racine} ne répond pas`);
}

// ── Le relais : une origine stable, un réseau qu'on coupe ─────────────────────

async function relais(ports) {
  const etat = { vers: "A", reseau: "ok", refuse: null, sw: null, sansCache: false, lenteur: 0, coupeCorps: null, goutte: null, journal: [] };
  const serveur = http.createServer(async (q, r) => {
    const entree = { url: q.url, octets: 0, reseau: etat.reseau };
    etat.journal.push(entree);
    if (etat.reseau === "muet") return; // la connexion s'ouvre, rien ne vient : le train dans le tunnel
    if (etat.refuse?.test(q.url)) { r.writeHead(etat.codeRefus ?? 404, { "content-type": "text/plain" }); return r.end("absent"); }
    if (etat.lenteur && q.headers["sec-fetch-mode"] !== "cors" && q.url.startsWith(LECON)) await new Promise((ok) => setTimeout(ok, etat.lenteur));
    const amont = http.request({ host: "127.0.0.1", port: ports[etat.vers], path: q.url, method: q.method, headers: q.url === "/sw.js" ? { ...q.headers, "accept-encoding": "identity" } : q.headers }, (a) => {
      if (q.url === "/sw.js" && etat.sw) {
        const bouts = [];
        a.on("data", (b) => bouts.push(b)).on("end", () => {
          const { "content-length": _l, etag: _e, ...tetes } = a.headers;
          r.writeHead(200, tetes);
          r.end(etat.sw(Buffer.concat(bouts).toString()));
        });
        return;
      }
      // Sans cache HTTP, ce qui s'ouvre réseau coupé vient du service et de lui seul.
      r.writeHead(a.statusCode, etat.sansCache ? { ...a.headers, "cache-control": "no-store" } : a.headers);
      if (etat.coupeCorps?.test(q.url)) { a.once("data", (b) => r.write(b.subarray(0, 2000))); return; } // puis plus rien
      if (etat.goutte?.test(q.url)) { // un petit morceau toutes les deux secondes, sans jamais se taire
        a.on("data", (b) => { r.write(b.subarray(0, 200)); a.pause(); const t = setInterval(() => (r.destroyed ? clearInterval(t) : r.write(" ")), 2000); });
        return;
      }
      a.on("data", (b) => { entree.octets += b.length; });
      a.pipe(r);
    });
    amont.on("error", () => r.destroy());
    q.pipe(amont);
  });
  const prises = new Set();
  serveur.on("connection", (s) => {
    if (etat.reseau === "coupe") return s.destroy();
    prises.add(s);
    s.on("close", () => prises.delete(s));
  });
  await new Promise((ok) => serveur.listen(0, "127.0.0.1", ok));
  etat.base = `http://localhost:${serveur.address().port}`;
  etat.regler = async (mode, contexte) => {
    etat.reseau = mode;
    for (const s of prises) s.destroy();
    if (contexte && MOTEUR === "chromium") await contexte.setOffline(mode === "coupe");
  };
  return etat;
}

// ── Lire ce que l'appareil garde ──────────────────────────────────────────────

const gardees = (page) => page.evaluate(async () => {
  const fiches = [];
  const c = await caches.open("bac-hl-copies-1");
  for (const r of await c.keys()) if (new URL(r.url).pathname === "/__hors-ligne/fiche") fiches.push(await (await c.match(r)).json());
  const f = await caches.open("bac-hl-fichiers-1");
  const fichiers = (await f.keys()).map((r) => r.url);
  return { fiches, fichiers, copies: (await c.keys()).length - fiches.length };
});
async function attendreGardee(page, chemin, ok = () => true) {
  for (let i = 0; i < 100; i++) {
    const g = await gardees(page).catch(() => null);
    const f = g?.fiches.find((x) => x.chemin === chemin);
    if (f && ok(f)) return f;
    await page.waitForTimeout(200);
  }
  throw new Error(`${chemin} n'est pas gardée après 20 s`);
}
/** La construction de la page affichée : « A » ou « B » si le HTML et TOUS ses scripts et styles en sont ; sinon « mélange ». */
async function construction(page) {
  const vive = await page.waitForFunction(() => window.__bacVivant === true, null, { timeout: 15000 }).then(() => true, () => false);
  if (!vive) return "morte (la page ne prend pas vie)";
  const { id, fichiers } = await page.evaluate(() => ({
    id: [...document.scripts].map((s) => /^self\.__next_f\.push\(\[1,"([\s\S]*)"\]\)$/.exec(s.text)?.[1] ?? "").join("").match(/\\"P\\":(?:null|\\"[^"\\]*\\"),\\"b\\":\\"([^"\\]+)/)?.[1],
    fichiers: performance.getEntriesByType("resource").map((e) => e.name).filter((u) => /\/_next\/static\/(chunks|css)\//.test(u)).map((u) => decodeURIComponent(new URL(u).pathname.replace("/_next/", ""))),
  }));
  const nom = Object.keys(racines).find((n) => fs.readFileSync(path.join(racines[n], ".next/BUILD_ID"), "utf8").trim() === id);
  if (!nom || fichiers.length < 8) return `inconnue (${id}, ${fichiers.length} fichiers)`;
  const etrangers = fichiers.filter((f) => !fs.existsSync(path.join(racines[nom], ".next", f)));
  return etrangers.length ? `mélange (page ${nom}, ${etrangers.length} fichiers d'ailleurs : ${etrangers[0]})` : nom;
}
/** Les fichiers qu'une fiche réclame, avec ceux de la construction qu'elle vient de remplacer (gardés une heure). */
const cite = (g) => new Set(g.fiches.flatMap((f) => [...f.fichiers, ...(f.precedents?.fichiers ?? [])].map(([u]) => u)));
const HORS_LIGNE = "[data-hors-ligne]";

// ── Les scénarios ─────────────────────────────────────────────────────────────

const SCENARIOS = {
  /** Sur TOUTES les pages construites : chaque fichier que le service lit dans le HTML existe, et la construction est la bonne. */
  async lots({ verifier, dire }) {
    const racine = path.join(WEB, ".next/server/app");
    const code = fs.readFileSync(path.join(WEB, "src/lib/hors-ligne/service.js"), "utf8");
    const bac = vm.createContext({ self: { addEventListener() {}, location: { origin: "http://x" } }, URL, AbortController, Map, Set, Promise });
    vm.runInContext(`${code};this.lire = (h) => ({ f: fichiersDuHtml(h), c: constructionDuHtml(h), p: policesDuCss })`, bac);
    const id = fs.readFileSync(path.join(WEB, ".next/BUILD_ID"), "utf8").trim();
    const pages = fs.readdirSync(racine, { recursive: true }).filter((f) => String(f).endsWith(".html"));
    const faux = [];
    for (const p of pages) {
      const { f, c } = bac.lire(fs.readFileSync(path.join(racine, p), "utf8"));
      const absents = [...f].filter((u) => !fs.existsSync(path.join(WEB, ".next", decodeURIComponent(new URL(u).pathname.replace("/_next/", "")))));
      if (absents.length || c !== id || f.length < 8) faux.push(`${p} (${absents[0] ?? `construction « ${c} », ${f.length} fichiers`})`);
    }
    dire(`${pages.length} pages construites, ${faux.length} dont le lot serait refusé`);
    verifier(pages.length > 200 && !faux.length, `${faux.length} page(s) ne se garderaient pas : ${faux.slice(0, 3).join(", ")}`);
  },

  /** Ouvertes directement ou par un lien du site : les trois sortes de page se rouvrent et se jouent, réseau coupé. */
  async jouer({ page, net, contexte, dire, verifier, erreurs }) {
    net.sansCache = true;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    const fiche = await attendreGardee(page, LECON);
    dire(`leçon gardée : ${fiche.fichiers.length} fichiers, ${Math.round((fiche.octets + fiche.fichiers.reduce((t, [, n]) => t + n, 0)) / 1024)} ko sur l'appareil`);
    // Par la navigation interne : le navigateur ne reçoit alors jamais le HTML de la page, le service doit le prendre.
    await page.evaluate((h) => { const a = document.createElement("a"); a.href = h; a.id = "essai"; document.body.append(a); }, EXERCICES);
    const lien = await page.$(`a[href="${EXERCICES}"]:not(#essai)`);
    if (lien) await lien.evaluate((a) => a.click()); else await page.click("#essai", { force: true });
    await page.waitForSelector(".exos-q", { timeout: 20000 });
    dire(`exercices ouverts par ${lien ? "un lien du site" : "un lien ajouté"}`);
    await attendreGardee(page, EXERCICES, (f) => f.fichiers.some(([u]) => /KaTeX_Main-Regular/.test(u)));
    await page.goto(net.base + EPREUVE, { waitUntil: "load" });
    await attendreGardee(page, EPREUVE);
    await page.waitForTimeout(2500); // le moteur de l'épreuve, chargé en différé, rejoint le lot

    await net.regler("coupe", contexte);
    erreurs.length = 0;
    const absents = new Set();
    page.on("requestfailed", (q) => { if (q.url().includes("/_next/static/")) absents.add(q.url().split("/_next/static/")[1]); });
    const jouer = async (chemin, fn) => {
      await page.goto(net.base + chemin, { waitUntil: "load" });
      const { defauts, etapes } = await fn(page).catch((e) => ({ defauts: [e.message.split("\n")[0]], etapes: 0 }));
      dire(`${chemin} jouée sans réseau : ${etapes} étape(s)`);
      for (const d of defauts) verifier(false, `${chemin} sans réseau, ${d}`);
      const polices = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "error" && !/[_ ]Fallback\b/.test(f.family)).map((f) => `${f.family} ${f.weight} ${f.style}`));
      verifier(!polices.length, `${chemin} sans réseau, police(s) absente(s) : ${polices.join(", ")}`);
      verifier(!(await page.evaluate(() => { const b = document.getElementById("hydratation-perdue"); return b && !b.hidden; })), `${chemin} : le bandeau « la page n'a pas fini de se charger » s'affiche`);
    };
    await jouer(LECON, jouerLecon);
    await jouer(EXERCICES, jouerExercice);
    await jouer(EPREUVE, jouerEpreuve);

    // La navigation interne, réseau coupé : des exercices à la leçon, par le lien de la page.
    await page.goto(net.base + EXERCICES);
    await page.waitForSelector(".exos-q");
    await page.click(`.exos-barre a[href="${LECON}"]`);
    await page.waitForSelector("[data-pilote] #next", { timeout: 20000 }).catch(() => verifier(false, "sans réseau, le lien des exercices vers la leçon ne mène nulle part"));
    verifier(!absents.size, `fichiers réclamés sans réseau et absents du lot : ${[...absents].slice(0, 4).join(", ")}`);
    // Next écrit lui-même « Failed to fetch RSC payload… » avant de recharger la page ; le reste est un défaut.
    const vraies = erreurs.filter((e) => !/RSC payload|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION|ERR_EMPTY_RESPONSE|Failed to load resource|Could not connect|network connection was lost|due to access control|^TypeError: Load failed$|\?_rsc=/.test(e)); // les deux derniers : la même chose, dite par WebKit
    verifier(!vraies.length, `erreurs sans réseau : ${[...new Set(vraies)].slice(0, 3).join(" | ")}`);
  },

  /** Une page jamais ouverte : la page « hors ligne » dit ce qui s'ouvre, et ce qu'elle annonce s'ouvre vraiment. */
  async jamaisOuverte({ page, net, contexte, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    await net.regler("coupe", contexte);
    await page.goto(net.base + JAMAIS_OUVERTE);
    await page.waitForSelector(HORS_LIGNE);
    const liens = await page.$$eval(`${HORS_LIGNE} li a`, (l) => l.map((a) => a.getAttribute("href")));
    verifier(liens.join() === LECON, `la page « hors ligne » annonce [${liens}] au lieu de la seule leçon ouverte`);
    if (process.env.CAPTURES) await page.screenshot({ path: path.join(process.env.CAPTURES, `hors-ligne-${MOTEUR}.png`) });
    // Un fichier du lot disparaît : la page ne doit plus être annoncée.
    await page.evaluate(async () => { const c = await caches.open("bac-hl-fichiers-1"); const k = (await c.keys()).find((r) => /page-/.test(r.url)); await c.delete(k); });
    await page.reload();
    verifier((await page.$$(`${HORS_LIGNE} li a`)).length === 0, "une page à qui il manque un fichier est encore annoncée");
    // Le réseau revient : la page « hors ligne » se recharge seule (`online`) et devient la vraie page. Un `goto` lancé en même
    // temps se faisait couper (ERR_ABORTED, une fois de temps en temps). WebKit n'a pas l'événement ici : il rouvre l'adresse.
    await net.regler("ok", contexte);
    if (MOTEUR === "chromium") await page.waitForFunction((s) => document.readyState === "complete" && !document.querySelector(s), HORS_LIGNE, { timeout: 20000 }).catch(() => {});
    else await page.goto(net.base + JAMAIS_OUVERTE);
    verifier(!(await page.$(HORS_LIGNE)), "réseau revenu, la page « hors ligne » reste affichée");
  },

  /** Deux constructions qui se suivent : chaque page affichée est toute A ou toute B, avec ou sans réseau. */
  async versions({ page, net, contexte, verifier, dire }) {
    net.sansCache = true;
    const est = async (attendu, ou) => { const c = await construction(page); verifier(c === attendu, `${ou} : ${c}, attendu ${attendu}`); };
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    await attendreGardee(page, EXERCICES);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    const a = await attendreGardee(page, LECON);
    await est("A", "avant la mise en ligne");

    net.vers = "B";
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await est("B", "avec du réseau, juste après la mise en ligne");
    const b = await attendreGardee(page, LECON, (f) => f.construction !== a.construction);
    const noms = (f) => new Set(f.fichiers.map(([u]) => u).filter((u) => /\/chunks\/|\/css\//.test(u)));
    if (!opt("--b", null)) verifier([...noms(b)].every((u) => !noms(a).has(u)), "la copie neuve garde des fichiers de l'ancienne construction");

    await net.regler("coupe", contexte);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForSelector("#next");
    await est("B", "sans réseau, la leçon revue depuis la mise en ligne");
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    await page.waitForSelector(".exos-q");
    await est("A", "sans réseau, les exercices vus avant la mise en ligne");
    // De l'ancienne page à la neuve, par la navigation interne, réseau coupé.
    await page.click(`.exos-barre a[href="${LECON}"]`);
    await page.waitForSelector("[data-pilote] #next", { timeout: 20000 });
    await page.waitForLoadState("load");
    await est("B", "sans réseau, de l'ancienne page d'exercices à la leçon neuve");

    // Ancienne page ouverte sans réseau, réseau revenu : le lien mène à la version en ligne.
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    await page.waitForSelector(".exos-q");
    await net.regler("ok", contexte);
    await page.click(`.exos-barre a[href="${LECON}"]`);
    await page.waitForSelector("[data-pilote] #next", { timeout: 20000 });
    await page.waitForLoadState("load");
    await est("B", "réseau revenu, d'une vieille copie à la leçon");
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    await est("B", "réseau revenu, les exercices");
    await attendreGardee(page, EXERCICES, (f) => f.construction === b.construction);
    await page.waitForTimeout(500);
    const g = await gardees(page);
    const cites = cite(g);
    verifier(g.fichiers.every((u) => cites.has(u)), `${g.fichiers.filter((u) => !cites.has(u)).length} fichier(s) de l'ancienne construction jamais effacés`);
    verifier(g.copies === g.fiches.length, `${g.copies} copies pour ${g.fiches.length} fiches`);
    dire(`deux constructions : ${[...noms(a)].filter((u) => !noms(b).has(u)).length} fichiers remplacés sur ${noms(a).size}, aucun mélange cherché en sept endroits`);
  },

  /** Une mise en ligne reçue à moitié (un fichier manque) ne détruit pas la copie d'avant. */
  async miseEnLigneCassee({ page, net, contexte, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    const a = await attendreGardee(page, LECON);
    net.vers = "B";
    net.refuse = /\/chunks\/app\/pilote\/radioactivite\/page-/;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForTimeout(4000);
    const f = (await gardees(page)).fiches.find((x) => x.chemin === LECON);
    verifier(f?.construction === a.construction, "une mise en ligne incomplète a remplacé la bonne copie");
    await net.regler("coupe", contexte);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForSelector("#next:not([disabled]), #body .opt", { timeout: 15000 }).catch(() => verifier(false, "la copie d'avant ne s'ouvre plus"));
    verifier((await construction(page)) === "A", "la copie d'avant est mélangée");
  },

  /** Un réseau qui ne répond pas : la copie s'ouvre au bout de huit secondes, et la navigation interne finit aussi. */
  async muet({ page, net, verifier, dire }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    await attendreGardee(page, EXERCICES);
    await net.regler("muet");
    let t0 = Date.now();
    await page.goto(net.base + EXERCICES, { waitUntil: "domcontentloaded", timeout: 20000 });
    await page.waitForSelector(".exos-q");
    dire(`réseau muet : copie affichée en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    t0 = Date.now();
    // un échec dit ce que la page montrait : vu une fois sur Safari le 25 décembre, sans savoir par quoi le lien avait été remplacé
    await page.click(`.exos-barre a[href="${LECON}"]`).catch(async (e) => {
      const vu = await page.evaluate(() => `${location.pathname} « ${document.title} » : ${document.body.innerText.replace(/\s+/g, " ").slice(0, 300)}`).catch((x) => `page illisible (${x.message})`);
      throw new Error(`${String(e.message).split("\n")[0]} ; la page montre ${vu}`);
    });
    await page.waitForSelector("[data-pilote] #next", { timeout: 20000 }).catch(() => verifier(false, "réseau muet : le lien interne n'aboutit jamais"));
    dire(`réseau muet : lien interne en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  },

  /** La place : au plus PAGES_MAX pages et OCTETS_MAX octets, les plus anciennes partent, rien ne traîne. */
  async place({ page, net, verifier, dire }) {
    net.sw = (code) => code.replace("const PAGES_MAX = 30;", "const PAGES_MAX = 2;");
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    for (const c of [EXERCICES, EPREUVE]) { await page.goto(net.base + c, { waitUntil: "load" }); await attendreGardee(page, c); }
    await page.waitForTimeout(2500);
    let g = await gardees(page);
    verifier(g.fiches.map((f) => f.chemin).sort().join() === [EPREUVE, EXERCICES].sort().join(), `avec deux pages au plus, restent : ${g.fiches.map((f) => f.chemin)}`);
    const cites = cite(g);
    verifier(g.fichiers.every((u) => cites.has(u)) && g.copies === g.fiches.length, "des fichiers ou des copies que plus aucune page ne réclame restent sur l'appareil");
    // La borne en octets, avec le même service : 2 Mo, moins que toutes les pages ensemble.
    net.sw = (code) => code.replace("const OCTETS_MAX = 40 *", "const OCTETS_MAX = 2 *");
    await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });
    await page.waitForTimeout(1500);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    await page.waitForTimeout(2500);
    const poids = await page.evaluate(async () => { let t = 0; for (const n of ["bac-hl-copies-1", "bac-hl-fichiers-1"]) { const c = await caches.open(n); for (const r of await c.keys()) t += (await (await c.match(r)).blob()).size; } return t; });
    g = await gardees(page);
    verifier(poids <= 2 * 1024 * 1024, `borne de 2 Mo : ${Math.round(poids / 1024)} ko occupés`);
    verifier(g.fiches.length < 3 && g.fiches.some((f) => f.chemin === LECON), "la borne en octets n'a fait partir aucune page, ou pas la bonne");
    dire(`borne tenue : ${g.fiches.length} page(s), ${Math.round(poids / 1024)} ko pesés dans le stockage`);
  },

  /** Rien d'avance : garder une leçon ne coûte que les polices des étapes suivantes, une fois par appareil. */
  async forfait({ navigateur, page, net, verifier, dire }) {
    // Témoin, sans aucun service : la page redemande un fichier qu'elle vient de charger. Si le banc le reprend au
    // serveur, ce navigateur n'a pas de cache HTTP ici, et le coût mesuré plus bas ne dirait rien d'un vrai téléphone.
    const temoin = await (await navigateur.newContext()).newPage();
    await temoin.goto(net.base + LECON, { waitUntil: "networkidle" });
    const n0 = net.journal.length;
    const cinq = await temoin.evaluate(async () => {
      const u = [...new Set([...document.querySelectorAll("script[src*='/_next/static/chunks/']")].map((s) => s.src))].slice(0, 5);
      for (const x of u) await (await fetch(x)).blob();
      return u.map((x) => new URL(x).pathname);
    });
    // seuls ces cinq fichiers comptent : une autre demande de la page tombée au même moment donnait « 6 sur 5 » (CI du 25 décembre)
    const vus = new Set(net.journal.slice(n0).map((e) => e.url.split("?")[0])), redemandes = cinq.filter((u) => vus.has(u)).length;
    verifier(cinq.length === 5, `témoin : ${cinq.length} fichier(s) à redemander, 5 attendus`);
    await temoin.context().close();
    dire(`témoin sans service : ${redemandes} fichier(s) sur 5 redemandé(s) au serveur`);
    await page.goto(net.base + LECON, { waitUntil: "networkidle" });
    const avant = net.journal.length;
    await attendreGardee(page, LECON);
    await page.waitForTimeout(3000);
    const ensuite = net.journal.slice(avant);
    const octets = ensuite.reduce((t, e) => t + e.octets, 0);
    dire(`première leçon gardée : ${ensuite.length} demandes de plus, ${Math.round(octets / 1024)} ko`);
    if (redemandes === 5) dire("COÛT NON MESURABLE ICI : ce navigateur d'essai n'a pas de cache HTTP (ADR 0056)");
    else verifier(octets <= 350 * 1024, `garder la leçon a coûté ${Math.round(octets / 1024)} ko (350 au plus) : ${ensuite.sort((a, b) => b.octets - a.octets).slice(0, 5).map((e) => `${e.url} ${e.octets}`).join(", ")}`);
    verifier(!ensuite.some((e) => /^\/(pilote|examens|notions|matieres)/.test(e.url) && !e.url.startsWith(LECON)), "une page que l'élève n'a pas ouverte a été demandée");
    const n = net.journal.length;
    await page.goto(net.base + LECON, { waitUntil: "networkidle" });
    await page.waitForTimeout(3000);
    const retour = net.journal.slice(n);
    dire(`deuxième visite : ${retour.length} demandes, ${Math.round(retour.reduce((t, e) => t + e.octets, 0) / 1024)} ko`);
  },

  /** En ligne mais lent : la copie d'abord, puis, à la visite suivante, la version en ligne même si le réseau reste lent. */
  async lent({ page, net, contexte, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    net.vers = "B";
    net.lenteur = 9000;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    verifier((await construction(page)) === "A", "réseau lent : la première visite devait montrer la copie");
    const ancienne = (await gardees(page)).fiches.find((f) => f.chemin === LECON).construction;
    await attendreGardee(page, LECON, (f) => f.construction !== ancienne).catch(() => {});
    await net.regler("coupe", contexte);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    verifier((await construction(page)) === "B", `la réponse arrivée trop tard n'a pas mis la copie à jour (demandes : ${net.journal.slice(-6).map((e) => `${e.url} ${e.octets}`).join(", ")})`);

    // La même construction qui répond trop tard : la copie garde les fichiers demandés en cours de route.
    await net.regler("ok", contexte);
    net.lenteur = 0;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForTimeout(3000);
    const fiche = async () => (await gardees(page)).fiches.find((f) => f.chemin === LECON);
    const avant = await fiche();
    net.lenteur = 9000;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForTimeout(5000);
    const apres = await fiche();
    const perdus = avant.fichiers.filter(([u]) => !apres.fichiers.some(([v]) => v === u));
    verifier(avant.fichiers.length > avant.requis && !perdus.length && !!apres.precedents, `une réponse tardive de la même construction a appauvri la copie (${perdus.length} fichiers perdus)`);

    // « Effacer mes données » pendant qu'une réponse se fait attendre : la page ne revient pas, ni par la réponse tardive, ni par
    // une demande de garder partie juste avant. Le signal que la page envoie d'elle-même 1,5 s après son chargement, lui, garderait
    // à bon droit : on le retient, au lieu de le prendre de vitesse (une machine chargée perdait la course, CI du 25 décembre).
    // On compte ce qui est gardé, pas les caches : une demande de fichier rouvre un cache vide.
    await contexte.addInitScript(() => {
      const envoyer = ServiceWorker.prototype.postMessage;
      window.__envoyer = (m, t) => envoyer.call(navigator.serviceWorker.controller, m, t);
      ServiceWorker.prototype.postMessage = function (m, t) { if (m?.type !== "garder") envoyer.call(this, m, t); };
    });
    net.lenteur = 10000;
    await page.goto(net.base + LECON, { waitUntil: "load" });
    const { avantEffacer, reste } = await page.evaluate(async (chemin) => {
      const compter = async () => {
        let n = 0;
        for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-")) n += (await (await caches.open(nom)).keys()).length;
        return n;
      };
      const avantEffacer = await compter();
      window.__envoyer({ type: "garder", chemin, construction: "", fichiers: [], economie: false }, []);
      await new Promise((ok) => { const c = new MessageChannel(); c.port1.onmessage = ok; window.__envoyer({ type: "effacer" }, [c.port2]); });
      await new Promise((ok) => setTimeout(ok, 8000));
      return { avantEffacer, reste: await compter() };
    }, LECON);
    verifier(avantEffacer > 0, "rien n'était gardé avant l'effacement : le contrôle ne mesure plus rien");
    verifier(reste === 0, `une réponse tardive fait revenir une page effacée (${reste} entrées)`);
  },

  /** Le réseau coupe au milieu du HTML : la copie entière, pas une page tronquée. */
  async coupeAuMilieu({ page, net, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    net.coupeCorps = /^\/pilote\/radioactivite$/;
    await page.goto(net.base + LECON, { waitUntil: "load", timeout: 20000 });
    verifier((await construction(page)) === "A", "HTML coupé au milieu : la page ne s'ouvre pas");
    net.coupeCorps = null;
    net.goutte = /^\/pilote\/radioactivite$/;
    const t = Date.now();
    await page.goto(net.base + LECON, { waitUntil: "load", timeout: 20000 });
    verifier((await construction(page)) === "A" && Date.now() - t < 14000, "HTML au goutte-à-goutte : la copie ne vient pas à temps");
  },

  /** Un cours écrit, la plus longue des pages : sa construction est lue, et le garder une fois suffit. */
  async cours({ page, net, contexte, verifier, dire }) {
    await page.goto(net.base + COURS, { waitUntil: "load" });
    const f = await attendreGardee(page, COURS);
    await page.waitForTimeout(3000);
    verifier((await construction(page)) === "A", "cours écrit : construction illisible dans la page");
    const n = net.journal.length;
    for (let i = 0; i < 2; i++) { await page.evaluate(() => window.dispatchEvent(new Event("online"))); await page.waitForTimeout(2500); }
    const redemandes = net.journal.slice(n).filter((e) => e.url.startsWith(COURS)).length;
    const g = (await gardees(page)).fiches.find((x) => x.chemin === COURS);
    verifier(g.copie === f.copie && !redemandes, `cours écrit recopié pour rien à chaque signal (${redemandes} demande(s))`);
    await net.regler("coupe", contexte);
    await page.goto(net.base + COURS, { waitUntil: "load" });
    verifier((await construction(page)) === "A", "le cours écrit ne se rouvre pas sans réseau");
    dire(`${Math.round((g.octets + g.fichiers.reduce((t, [, x]) => t + x, 0)) / 1024)} ko, écrit une seule fois`);
  },

  /** Un refus passager de l'hébergeur ne chasse ni n'efface la copie. */
  async refus({ page, net, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    net.refuse = /^\/pilote\/radioactivite$/;
    for (const code of [429, 403, 404]) {
      net.codeRefus = code;
      await page.goto(net.base + LECON, { waitUntil: "load" }).catch(() => {});
      if (code !== 404) verifier((await construction(page)) === "A", `refus ${code} : la copie ne sert pas`);
    }
    net.refuse = null;
    await page.goto(net.base + EXERCICES, { waitUntil: "load" });
    verifier((await gardees(page)).fiches.some((f) => f.chemin === LECON), "un 404 qui ne vient pas du site a effacé la copie");
  },

  /** « Effacer mes données » pendant qu'une page se garde : rien ne réapparaît ; et un lot abîmé se répare à la visite. */
  async effacer({ page, net, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    await page.evaluate(async () => { const c = await caches.open("bac-hl-fichiers-1"); await c.delete((await c.keys()).find((r) => /page-/.test(r.url))); });
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForTimeout(3500);
    const g = await gardees(page);
    verifier(g.fiches.every((f) => f.fichiers.every(([u]) => g.fichiers.includes(u))), "une copie à qui il manque un fichier n'est pas réparée par une visite en ligne");
    const reste = await page.evaluate(async (chemin) => {
      const s = navigator.serviceWorker.controller;
      s.postMessage({ type: "garder", chemin, fichiers: [] });
      s.postMessage({ type: "garder", chemin: "/pilote/logarithme", fichiers: [] });
      await new Promise((ok) => setTimeout(ok, 30)); // la mise en garde est lancée, pas finie
      await new Promise((ok) => { const c = new MessageChannel(); c.port1.onmessage = ok; s.postMessage({ type: "effacer" }, [c.port2]); });
      await new Promise((ok) => setTimeout(ok, 3000));
      let n = 0;
      for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-")) n += (await (await caches.open(nom)).keys()).length;
      return n;
    }, EXERCICES);
    verifier(reste === 0, `${reste} entrée(s) réapparaissent après « Effacer mes données »`);
  },

  /** Appareil plein : les vieilles pages cèdent la place à celle d'aujourd'hui. */
  async plein({ page, net, contexte, verifier, dire }) {
    if (MOTEUR !== "chromium") return dire("non joué : seul Chromium permet d'imposer un quota");
    const cdp = await contexte.newCDPSession(page);
    await cdp.send("Storage.overrideQuotaForOrigin", { origin: net.base, quotaSize: 1.9 * 1024 * 1024 });
    // Témoin : ce que ce Chromium rend du quota quand on efface une entrée, sans le service.
    await page.goto(net.base + "/sitemap.xml");
    const usage = await page.evaluate(async () => {
      const u = async () => Math.round((await navigator.storage.estimate()).usage / 1024);
      const c = await caches.open("temoin");
      await c.put("/x", new Response(new Uint8Array(1e6)));
      const plein = await u();
      await c.delete("/x");
      const aussitot = await u();
      await new Promise((ok) => setTimeout(ok, 2000));
      const ensuite = await u();
      await caches.delete("temoin");
      return `${plein} ko, puis ${aussitot} ko aussitôt effacé, ${ensuite} ko deux secondes après`;
    });
    dire(`témoin, 1 Mo écrit puis effacé : ${usage}`);
    for (const c of [LECON, "/pilote/suites", "/pilote/muscle", "/pilote/logarithme"]) {
      await page.goto(net.base + c, { waitUntil: "load" });
      await attendreGardee(page, c).catch(() => verifier(false, `appareil plein : ${c}, la page d'aujourd'hui, n'est pas gardée`));
    }
    const { fiches } = await gardees(page);
    verifier(fiches.length < 4, "le quota n'a pas été atteint : l'essai ne prouve rien");
    const e = await page.evaluate(() => navigator.storage.estimate());
    dire(`quota ${Math.round(e.quota / 1024)} ko, occupé ${Math.round(e.usage / 1024)} ko : restent ${fiches.map((f) => f.chemin).join(", ")}`);
  },

  /** L'arrêt (HORS_LIGNE éteint) : à la visite suivante, plus de service, plus de copies, et la page marche. */
  async arret({ page, net, verifier }) {
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await attendreGardee(page, LECON);
    await page.evaluate(() => localStorage.setItem("temoin", "1"));
    if (ports.arret) net.vers = "arret"; // le vrai build éteint : son client retire aussi le service
    else {
      net.sw = () => fs.readFileSync(path.join(WEB, "src/lib/hors-ligne/arret.js"), "utf8");
      await page.addInitScript(() => Object.defineProperty(window, "__bacHorsLigne", { value: false }));
    }
    await page.goto(net.base + EXERCICES, { waitUntil: "load" }); // la navigation seule fait relire /sw.js
    // C'est tout : pas de `update()` en plus. Forcé pendant que le navigateur relit déjà /sw.js, et avec Playwright attaché,
    // il laissait une fois sur dix l'arrêt en suspens et la page suivante sans réponse ; jamais sans l'un ou l'autre (ADR 0056).
    for (let i = 0; i < 75 && (await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)); i++) await page.waitForTimeout(200);
    await page.goto(net.base + LECON, { waitUntil: "load" });
    const reste = await page.evaluate(async () => ({ services: (await navigator.serviceWorker.getRegistrations()).length, copies: (await caches.keys()).filter((n) => n.startsWith("bac-hl-")), temoin: localStorage.getItem("temoin"), commande: !!navigator.serviceWorker.controller }));
    verifier(reste.services === 0 && !reste.commande && !reste.copies.length, `après l'arrêt, il reste : ${JSON.stringify(reste)}`);
    verifier(reste.temoin === "1", "l'arrêt a effacé le stockage de l'élève");
    await page.waitForSelector("#next");
  },

  /** Sur localhost sans l'interrupteur d'essai, rien ne s'installe : les autres contrôles mesurent le serveur, pas une copie. */
  async inactifEnLocal({ navigateur, net, verifier }) {
    const page = await navigateur.newPage();
    await page.goto(net.base + LECON, { waitUntil: "load" });
    await page.waitForTimeout(3000);
    verifier((await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)) === 0, "le service s'installe sur localhost sans qu'on le demande");
    verifier((await page.$eval("link[rel=manifest]", (l) => l.getAttribute("href"))) === "/manifest.webmanifest", "le manifeste n'est pas annoncé");
    const m = await page.evaluate(async () => { const j = await (await fetch("/manifest.webmanifest")).json(); return Promise.all(j.icons.map(async (i) => { const b = await createImageBitmap(await (await fetch(i.src)).blob()); return `${b.width}x${b.height}` === i.sizes; })); });
    verifier(m.length === 3 && m.every(Boolean), "une icône du manifeste manque ou n'a pas sa taille");
  },
};

// ── Lancer ────────────────────────────────────────────────────────────────────

const t0 = Date.now();
const racineB = opt("--b", null) ?? deriver(temporaire);
const racines = { A: WEB, B: racineB };
const ports = {};
await Promise.all([servir(WEB, PORT).then((p) => { ports.A = p; }), servir(racineB, PORT + 1).then((p) => { ports.B = p; }),
  ...(opt("--arret", null) ? [servir(opt("--arret"), PORT + 2).then((p) => { ports.arret = p; })] : [])]);
console.log(`deux constructions servies en ${Math.round((Date.now() - t0) / 1000)} s (${MOTEUR})`);

const navigateur = await playwright[MOTEUR].launch(MOTEUR === "chromium" ? { executablePath: process.env.PW_CHROMIUM_PATH || "/opt/pw-browsers/chromium", args: avecBanc() } : {});
const defauts = [];
async function lancer([nom, scenario]) {
  const net = await relais(ports);
  const options = { viewport: { width: 390, height: 844 }, reducedMotion: "reduce" };
  const contexte = await navigateur.newContext(options);
  await contexte.addInitScript(() => { if (window.__bacHorsLigne === undefined) window.__bacHorsLigne = true; });
  const page = await contexte.newPage();
  const erreurs = [];
  page.on("pageerror", (e) => erreurs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") erreurs.push(m.text()); });
  const lignes = [];
  let rouges = 0;
  const verifier = (ok, message) => { if (!ok) { rouges++; defauts.push(`${nom} : ${message}`); } };
  const debut = Date.now();
  try {
    await scenario({ navigateur, page, net, contexte, erreurs, verifier, dire: (l) => lignes.push(l) });
  } catch (e) {
    verifier(false, e.message.split("\n").slice(0, 3).join(" "));
  }
  await contexte.close();
  console.log([`${rouges ? "✗" : "✓"} ${nom} (${Math.round((Date.now() - debut) / 1000)} s)`, ...lignes.map((l) => `    ${l}`)].join("\n"));
}
const aFaire = Object.entries(SCENARIOS).filter(([n]) => !SEULS || SEULS.includes(n));
if (!aFaire.length) { console.error("hors-ligne : aucun scénario de ce nom"); process.exit(2); }
await Promise.all([0, 1, 2, 3].map(async () => { while (aFaire.length) await lancer(aFaire.shift()); }));
await navigateur.close();

for (const d of defauts) console.log(`  ✗ ${d}`);
console.log(`hors-ligne (${MOTEUR}) : ${defauts.length ? `${defauts.length} défaut(s)` : "aucun défaut ✓"} — ${Math.round((Date.now() - t0) / 1000)} s`);
process.exit(defauts.length && PORTE ? 1 : 0);
