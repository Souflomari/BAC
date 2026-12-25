/**
 * Le service worker du site (ADR 0056), servi à /sw.js par src/app/sw.js/route.ts. Écrit à la main, sans dépendance.
 *
 * L'idée : une page gardée est un LOT, le HTML et tous les fichiers qu'il réclame, de la même construction. Next nomme
 * chaque fichier de /_next/static/ par son contenu : un vieux HTML retrouve ses vieux fichiers, un neuf les siens, et
 * les fichiers communs ne sont gardés qu'une fois. Un lot ne compte que lorsque sa FICHE est écrite, en dernier :
 * une copie est entière ou n'existe pas.
 *
 *   - Avec du réseau, la page vient TOUJOURS du réseau ; la copie ne sert que s'il manque, se tait DELAI ms, ou rend 5xx.
 *   - Une page n'est gardée que quand l'élève l'ouvre (message « garder » de components/ui/HorsLigne.tsx).
 *   - La navigation interne de Next (RSC) n'est jamais gardée : sans réseau elle échoue, Next recharge alors la page
 *     entière, qui vient de sa copie. C'est ce qui empêche une page d'une construction de recevoir les données d'une autre.
 *   - La place est bornée par PAGES_MAX et OCTETS_MAX : la page vue il y a le plus longtemps part la première.
 */
/* eslint-disable no-restricted-globals */
const COPIES = "bac-hl-copies-1";
const FICHIERS = "bac-hl-fichiers-1";
const PAGES_MAX = 30;
const OCTETS_MAX = 40 * 1024 * 1024;
const PAGE_OCTETS_MAX = 12 * 1024 * 1024;
const DELAI = 8000;
/** Rempli par la route : les couleurs des deux thèmes, prises dans lib/tokens.ts. */
const COULEURS = "__COULEURS__";

const STATIQUE = "/_next/static/";
// Les polices qu'une étape plus loin peut demander (relevé sur neuf leçons jouées en entier) : environ 300 ko, une seule
// fois par appareil. Les familles sont celles de app/layout.tsx ; scripts/hors-ligne.mjs rougit si une police manque.
const POLICE_KATEX = /KaTeX_(?:Main-(?:Regular|Bold|Italic)|Math-(?:Bold)?Italic|AMS-Regular|Caligraphic-Regular|Size[1-4]-Regular)\./;
const POLICE_TEXTE = /font-family:["']?__(?:archivoExt|serif(?:Latin|Grec))_/;
function policesDuCss(css) {
  return (css.match(/@font-face\s*\{[^}]*\}/g) || []).flatMap((bloc) => {
    const u = (bloc.match(/\/_next\/static\/media\/[^"')\s]+\.woff2/) || [])[0];
    const utile = u && (POLICE_KATEX.test(u) || (POLICE_TEXTE.test(bloc) && (bloc.includes("archivoExt") || bloc.includes("italic"))));
    return utile ? [self.location.origin + u] : [];
  });
}

// ── Lire et écrire les lots ───────────────────────────────────────────────────

const cleFiche = (chemin) => `/__hors-ligne/fiche?p=${encodeURIComponent(chemin)}`;
const cheminDe = (adresse) => {
  const p = new URL(adresse, self.location.origin).pathname;
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
};

async function lireFiche(chemin) {
  const r = await (await caches.open(COPIES)).match(cleFiche(chemin));
  return r ? r.json() : null;
}
async function ecrireFiche(fiche) {
  await (await caches.open(COPIES)).put(cleFiche(fiche.chemin), new Response(JSON.stringify(fiche), { headers: { "content-type": "application/json" } }));
}
async function toutesLesFiches() {
  const c = await caches.open(COPIES);
  const cles = (await c.keys()).filter((r) => new URL(r.url).pathname === "/__hors-ligne/fiche");
  const fiches = await Promise.all(cles.map(async (r) => { const x = await c.match(r); return x ? x.json() : null; }));
  return fiches.filter(Boolean);
}
async function oublier(fiche) {
  const c = await caches.open(COPIES);
  await c.delete(cleFiche(fiche.chemin));
  await c.delete(fiche.copie);
}

/** Met un fichier nommé par son contenu dans le cache s'il n'y est pas ; rend sa taille. Lève si on ne peut pas l'avoir. */
async function prendreFichier(cache, url) {
  const deja = await cache.match(url);
  if (deja) return Number(deja.headers.get("x-octets")) || 0;
  // La page vient de le charger : il sort en général du cache HTTP du navigateur, sans rien coûter au forfait.
  const r = await fetch(url);
  const type = r.headers.get("content-type") || "";
  if (r.status !== 200 || r.redirected || /text\/html/.test(type)) throw new Error(`fichier refusé : ${url}`);
  const corps = await r.blob();
  await cache.put(url, new Response(corps, { headers: { "content-type": type, "x-octets": String(corps.size) } }));
  return corps.size;
}

/** Les fichiers que le HTML réclame. Le polyfill « nomodule » n'est jamais chargé par un navigateur qui a un service worker. */
function fichiersDuHtml(html) {
  const vus = new Set();
  for (const m of html.matchAll(/static\/(?:chunks|css|media)\/[^"'\\\s<>)]+/g)) {
    if (!m[0].includes("/polyfills-")) vus.add(new URL("/_next/" + m[0], self.location.origin).href);
  }
  return [...vus];
}
const constructionDuHtml = (html) => (html.match(/\\?"buildId\\?":\\?"([^"\\]+)/) || [])[1] || "";

/** Une seule écriture à la fois : deux pages ouvertes ensemble ne se marchent pas dessus. */
let file = Promise.resolve();
const aLaSuite = (travail) => (file = file.then(travail).catch(() => {}));

async function garder({ chemin, construction, fichiers }) {
  const avant = await lireFiche(chemin);
  const cache = await caches.open(FICHIERS);
  const annexes = (fichiers || []).filter((u) => typeof u === "string" && u.startsWith(self.location.origin + STATIQUE));

  if (avant && construction && avant.construction === construction) {
    // Même construction : la copie est bonne. On note la visite, et les fichiers demandés depuis (exercices, polices).
    const connus = new Map(avant.fichiers);
    for (const u of annexes) if (!connus.has(u)) await prendreFichier(cache, u).then((n) => connus.set(u, n), () => {});
    await ecrireFiche({ ...avant, vue: Date.now(), fichiers: [...connus] });
    return ranger(chemin);
  }

  // Le HTML que la page vient de recevoir est encore dans le cache HTTP : on le reprend là. S'il est d'une autre
  // construction que la page affichée, on redemande au serveur.
  let r = await fetch(chemin, { cache: "force-cache" });
  let html = await r.text();
  if (!construction || constructionDuHtml(html) !== construction) {
    r = await fetch(chemin, { cache: "no-cache" });
    html = await r.text();
  }
  if (r.status !== 200 || r.redirected || !/text\/html/.test(r.headers.get("content-type") || "")) return;
  const requis = fichiersDuHtml(html);
  if (!requis.length) return;

  const tailles = new Map();
  for (const u of requis) tailles.set(u, await prendreFichier(cache, u)); // un seul manque, et le lot n'est pas gardé
  // Les annexes ne bloquent pas : la page s'ouvre sans elles.
  for (const u of requis.filter((x) => x.endsWith(".css"))) {
    const css = await (await cache.match(u)).text();
    annexes.push(...policesDuCss(css));
  }
  for (const u of annexes) if (!tailles.has(u)) await prendreFichier(cache, u).then((n) => tailles.set(u, n), () => {});

  const corps = new Blob([html], { type: "text/html; charset=utf-8" });
  if (corps.size + somme(tailles.values()) > PAGE_OCTETS_MAX) return;
  const maintenant = Date.now();
  const fiche = {
    chemin,
    construction: constructionDuHtml(html),
    copie: `/__hors-ligne/copie?p=${encodeURIComponent(chemin)}&t=${maintenant}`,
    titre: ((html.match(/<title>([^<]*)/) || [])[1] || chemin).replace(/ · BAC$/, ""), // déjà échappé pour du HTML
    octets: corps.size,
    vue: maintenant,
    fichiers: [...tailles],
  };
  const copies = await caches.open(COPIES);
  await copies.put(fiche.copie, new Response(corps, { headers: { "content-type": "text/html; charset=utf-8", "x-content-type-options": "nosniff" } }));
  await ecrireFiche(fiche); // à partir d'ici, et pas avant, la nouvelle copie remplace l'ancienne
  if (avant && avant.copie !== fiche.copie) await copies.delete(avant.copie);
  await ranger(chemin);
}

const somme = (nombres) => { let t = 0; for (const n of nombres) t += n; return t; };

/** Tient la place : au plus PAGES_MAX pages et OCTETS_MAX octets, les plus récentes d'abord ; puis les fichiers orphelins. */
async function ranger(courante, plafond = OCTETS_MAX) {
  const fiches = (await toutesLesFiches()).sort((a, b) => (b.chemin === courante) - (a.chemin === courante) || b.vue - a.vue);
  const gardes = new Map();
  let total = 0;
  let pages = 0;
  for (const f of fiches) {
    const neufs = f.fichiers.filter(([u]) => !gardes.has(u));
    const poids = f.octets + somme(neufs.map(([, n]) => n));
    if (pages < PAGES_MAX && total + poids <= plafond) {
      pages += 1;
      total += poids;
      for (const [u, n] of neufs) gardes.set(u, n);
    } else await oublier(f);
  }
  const copies = await caches.open(COPIES);
  const vivantes = new Set((await toutesLesFiches()).map((f) => new URL(f.copie, self.location.origin).href));
  for (const r of await copies.keys()) if (new URL(r.url).pathname === "/__hors-ligne/copie" && !vivantes.has(r.url)) await copies.delete(r);
  // Un autre onglet peut encore vivre sur l'ancienne construction : ses fichiers partent quand il ne reste qu'une page ouverte.
  const ouvertes = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  const cache = await caches.open(FICHIERS);
  const orphelins = (await cache.keys()).filter((r) => !gardes.has(r.url));
  if (ouvertes.length <= 1 || orphelins.length > 60) for (const r of orphelins) await cache.delete(r);
}

// ── Répondre ──────────────────────────────────────────────────────────────────

const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
/** Les pages dont la navigation interne vient d'expirer : Next recharge aussitôt la page, inutile d'attendre deux fois. */
const muettes = new Map();

async function copieDe(chemin) {
  for (let essai = 0; essai < 2; essai++) { // la fiche a pu être remplacée entre les deux lectures
    const fiche = await lireFiche(chemin);
    if (!fiche) return null;
    const r = await (await caches.open(COPIES)).match(fiche.copie);
    if (r) return r;
  }
  return null;
}

async function ouvrirPage(evenement) {
  const chemin = cheminDe(evenement.request.url);
  const reseau = (async () => (await evenement.preloadResponse) || fetch(evenement.request))();
  reseau.catch(() => {});
  const copie = await copieDe(chemin).catch(() => null);
  try {
    if (!copie) return await reseau;
    const delai = Date.now() - (muettes.get(chemin) || 0) < 15000 ? 500 : DELAI;
    const r = await Promise.race([reseau, attendre(delai)]);
    if (!r) return copie; // réseau muet
    if (r.status >= 500) return copie;
    if (r.status === 404 || r.status === 410) evenement.waitUntil(aLaSuite(async () => { const f = await lireFiche(chemin); if (f) await oublier(f); }));
    return r;
  } catch {
    return copie || pageHorsLigne();
  }
}

async function fichierStatique(requete) {
  const garde = await caches.open(FICHIERS).then((c) => c.match(requete.url)).catch(() => null);
  return garde || fetch(requete);
}

/** Navigation interne vers une page dont on a la copie : un réseau muet doit finir par échouer, pour que Next la recharge. */
async function donneesDePage(requete) {
  const chemin = cheminDe(requete.url);
  const reseau = fetch(requete);
  reseau.catch(() => {});
  if (!(await lireFiche(chemin).catch(() => null))) return reseau;
  const r = await Promise.race([reseau, attendre(DELAI)]);
  if (r) return r;
  muettes.set(chemin, Date.now());
  return Response.error();
}

self.addEventListener("fetch", (evenement) => {
  const requete = evenement.request;
  if (requete.method !== "GET") return;
  const url = new URL(requete.url);
  if (url.origin !== self.location.origin) return;
  if (requete.mode === "navigate") evenement.respondWith(ouvrirPage(evenement));
  else if (url.pathname.startsWith(STATIQUE)) evenement.respondWith(fichierStatique(requete));
  else if (requete.headers.get("RSC") === "1") evenement.respondWith(donneesDePage(requete));
});

self.addEventListener("message", (evenement) => {
  const m = evenement.data || {};
  if (m.type !== "garder" || typeof m.chemin !== "string") return;
  const demande = { ...m, chemin: cheminDe(m.chemin) };
  evenement.waitUntil(aLaSuite(() => garder(demande).catch(async (e) => {
    // Appareil plein : on rend la moitié de la place, et la page se gardera à la prochaine visite.
    if (e && e.name === "QuotaExceededError") await ranger(demande.chemin, OCTETS_MAX / 2);
    else await ranger(demande.chemin);
  })));
});

self.addEventListener("install", () => self.skipWaiting()); // sans risque : les lots ne dépendent pas de la version du service
self.addEventListener("activate", (evenement) => {
  evenement.waitUntil((async () => {
    for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-") && nom !== COPIES && nom !== FICHIERS) await caches.delete(nom);
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable().catch(() => {});
    await self.clients.claim();
  })());
});

// ── La page « hors ligne » : écrite ici, sans aucun fichier à charger ─────────

const GROUPES = [
  ["Leçons", (p) => /^\/(pilote\/[^/]+|notions\/.+)$/.test(p)],
  ["Exercices", (p) => /^\/pilote\/[^/]+\/exercices$/.test(p)],
  ["Épreuves", (p) => /^\/examens\/.+$/.test(p)],
  ["Autres pages", () => true],
];

async function pageHorsLigne() {
  // Seulement ce qui s'ouvrira vraiment : la copie est là, et tous ses fichiers aussi.
  let fiches = [];
  try {
    const presents = new Set((await (await caches.open(FICHIERS)).keys()).map((r) => r.url));
    const copies = new Set((await (await caches.open(COPIES)).keys()).map((r) => r.url));
    fiches = (await toutesLesFiches())
      .filter((f) => copies.has(new URL(f.copie, self.location.origin).href) && f.fichiers.every(([u]) => presents.has(u)))
      .sort((a, b) => b.vue - a.vue);
  } catch { /* stockage refusé : la liste reste vide */ }
  const reste = new Set(fiches);
  const listes = GROUPES.map(([nom, est]) => {
    const l = [...reste].filter((f) => est(f.chemin));
    l.forEach((f) => reste.delete(f));
    return l.length ? `<h3>${nom}</h3><ul>${l.map((f) => `<li><a href="${f.chemin}">${f.titre}</a></li>`).join("")}</ul>` : "";
  }).join("");
  const corps = listes
    ? `<h2>Ce que tu peux ouvrir maintenant</h2>${listes}`
    : "<p>Aucune page n’est gardée sur cet appareil pour l’instant.</p>";
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Hors ligne · BAC</title><style>${COULEURS}
*{box-sizing:border-box}body{margin:0;background:var(--color-surface-base);color:var(--color-text-primary);font:1.0625rem/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:40rem;margin:0 auto;padding:2.5rem 1.25rem 4rem}h1{font-size:2rem;line-height:1.15;margin:0 0 1rem}h2{font-size:1.25rem;margin:2.5rem 0 0}h3{font-size:1rem;margin:1.5rem 0 0;color:var(--color-text-secondary)}
ul{list-style:none;margin:0;padding:0}li{border-bottom:1px solid var(--color-border-subtle)}li a{display:flex;align-items:center;min-height:48px;padding:.5rem 0;color:inherit;text-underline-offset:4px}
.b{display:inline-flex;align-items:center;min-height:48px;margin-top:.5rem;padding:0 1.25rem;background:var(--color-accent);color:var(--color-text-on-accent);font-weight:600;text-decoration:none}a:focus-visible{outline:2px solid var(--color-text-primary);outline-offset:2px}</style>
<script>try{var t=localStorage.getItem("bac-theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}addEventListener("online",function(){location.reload()})</script></head>
<body><main data-hors-ligne><h1>Pas de réseau</h1><p>Cette page n’est pas gardée sur cet appareil. Une page que tu ouvres avec du réseau se garde ensuite toute seule, tant qu’il reste de la place.</p><a class="b" href="">Réessayer</a>${corps}</main></body></html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
