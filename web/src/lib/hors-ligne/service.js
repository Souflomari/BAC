/**
 * Le service worker du site (ADR 0056), servi à /sw.js par src/app/sw.js/route.ts. Écrit à la main, sans dépendance.
 *
 * L'idée : une page gardée est un LOT, le HTML et tous les fichiers qu'il réclame, de la même construction. Next nomme
 * chaque fichier de /_next/static/ par son contenu : un vieux HTML retrouve ses vieux fichiers, un neuf les siens, et
 * les fichiers communs ne sont gardés qu'une fois. Un lot ne compte que lorsque sa FICHE est écrite, en dernier :
 * une copie est entière ou n'existe pas.
 *
 *   - Avec du réseau, la page vient du réseau ; la copie ne sert que s'il manque, n'a pas tout rendu en DELAI ms, ou
 *     rend une erreur passagère. Une réponse arrivée trop tard met la copie à jour pour la fois suivante.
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
const DELAI_FICHIER = 60000;
/** Une page déjà affichée peut encore demander un fichier de sa construction : on les garde une heure après son remplacement. */
const SURSIS = 60 * 60 * 1000;
/** Rempli par la route : les couleurs des deux thèmes, prises dans lib/tokens.ts. */
const COULEURS = "__COULEURS__";

const STATIQUE = "/_next/static/";
// Les polices qu'une étape plus loin peut demander (relevé sur neuf leçons jouées en entier) : environ 300 ko, une seule
// fois par appareil. Les familles sont celles de app/layout.tsx ; scripts/hors-ligne.mjs rougit si une police manque.
const POLICE_KATEX = /KaTeX_(?:Main-(?:Regular|Bold|Italic)|Math-(?:Bold)?Italic|AMS-Regular|Caligraphic-Regular|Size[1-4]-Regular)\./;
const POLICE_TEXTE = /font-family:["']?(?:archivoExt|serif(?:Latin|Grec))(?=["';}])/;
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

/**
 * Un lot est entier si sa copie et tous les fichiers réclamés par le HTML sont là (les annexes ne comptent pas). On
 * demande les clés, pas les réponses : une réponse ouverte et jamais lue retient sa place même après son effacement.
 */
async function estEntier(fiche) {
  const [copies, cache] = [await caches.open(COPIES), await caches.open(FICHIERS)];
  if (!(await copies.keys(fiche.copie)).length) return false;
  const la = await Promise.all(fiche.fichiers.slice(0, fiche.requis).map(([u]) => cache.keys(u)));
  return la.every((l) => l.length > 0);
}

// « Effacer mes données » change de génération : le travail en cours s'arrête et n'écrit plus rien.
let generation = 0;
let coupeur = new AbortController();
const estPlein = (e) => !!e && e.name === "QuotaExceededError";

/** Demande au réseau, corps compris, en un temps borné : une file bloquée ne garderait plus rien. */
async function demander(url, options, lire) {
  const minuteur = new AbortController();
  const arreter = () => minuteur.abort();
  const t = setTimeout(arreter, DELAI_FICHIER);
  const global = coupeur.signal;
  global.addEventListener("abort", arreter);
  try {
    const r = await fetch(url, { ...options, signal: minuteur.signal });
    return { r, corps: await r[lire]() };
  } finally {
    clearTimeout(t);
    global.removeEventListener("abort", arreter);
  }
}

/** Met un fichier nommé par son contenu dans le cache s'il n'y est pas ; rend sa taille. Lève si on ne peut pas l'avoir. */
async function prendreFichier(cache, url) {
  const deja = await cache.match(url);
  if (deja) {
    if (deja.body) deja.body.cancel().catch(() => {});
    return Number(deja.headers.get("x-octets")) || 0;
  }
  // La page vient de le charger : il sort en général du cache HTTP du navigateur, sans rien coûter au forfait.
  const { r, corps } = await demander(url, {}, "blob");
  const type = r.headers.get("content-type") || "";
  if (r.status !== 200 || r.redirected || /text\/html/.test(type)) throw Object.assign(new Error(`fichier refusé : ${url}`), { refuse: true });
  await cache.put(url, new Response(corps, { headers: { "content-type": type, "x-octets": String(corps.size) } }));
  return corps.size;
}
/**
 * Les annexes (polices, fichiers d'une étape) : on fait au mieux, la page s'ouvre sans elles. Au premier silence du réseau
 * on s'arrête, pour ne pas bloquer la file ; rend celles qui manquent, à redemander à la visite suivante.
 */
async function prendreAnnexes(cache, urls, tailles) {
  const voulues = [...new Set(urls)].filter((u) => !tailles.has(u));
  for (const [i, u] of voulues.entries()) {
    try {
      tailles.set(u, await prendreFichier(cache, u));
    } catch (e) {
      if (estPlein(e)) throw e;
      if (!e.refuse) return voulues.slice(i);
    }
  }
  return [];
}

/** Next coupe ses données en plusieurs scripts, parfois AU MILIEU d'un nom de fichier : on recolle avant de chercher. */
const recoller = (html) => html.replace(/"\]\)<\/script><script>self\.__next_f\.push\(\[1,"/g, "");
/** Les fichiers que le HTML réclame. Le polyfill « nomodule » n'est jamais chargé par un navigateur qui a un service worker. */
function fichiersDuHtml(html) {
  const vus = new Set();
  for (const m of recoller(html).matchAll(/static\/(?:chunks|css|media)\/[^"'\\\s<>)]+/g)) {
    if (!m[0].includes("/polyfills-")) vus.add(new URL("/_next/" + m[0], self.location.origin).href);
  }
  return [...vus];
}
/** Next 15 la nomme « b », juste après le préfixe « P », en tête de ses données. */
const constructionDuHtml = (html) => (recoller(html).match(/\\?"P\\?":(?:null|\\?"[^"\\]*\\?"),\\?"b\\?":\\?"([^"\\]+)/) || [])[1] || "";

/** Une seule écriture à la fois : deux pages ouvertes ensemble ne se marchent pas dessus. */
let file = Promise.resolve();
const aLaSuite = (travail) => (file = file.then(travail).catch(() => {}));

/**
 * `adresse` : celle que la page a vraiment demandée (avec `?…`), pour la retrouver dans le cache HTTP.
 * `html` : une réponse arrivée trop tard pour être affichée (voir ouvrirPage), déjà en main.
 */
async function garder({ chemin, adresse, construction, fichiers, economie, html }) {
  const mienne = generation;
  const verifier = () => { if (mienne !== generation) throw new Error("effacé entre-temps"); };
  const avant = await lireFiche(chemin);
  const cache = await caches.open(FICHIERS);
  const annexes = (fichiers || []).filter((u) => typeof u === "string" && u.startsWith(self.location.origin + STATIQUE));
  const noter = async (changement) => { verifier(); await ecrireFiche({ ...avant, ...changement, vue: Date.now() }); return ranger(chemin); };

  const affichee = html ? constructionDuHtml(html) : construction;
  const meme = !!avant && !!affichee && avant.construction === affichee;
  // Ce que cette construction avait déjà demandé en plus de son HTML : on ne l'oublie pas en refaisant le lot.
  if (meme) annexes.push(...avant.fichiers.slice(avant.requis).map(([u]) => u), ...(economie ? [] : avant.manque || []));

  if (avant && affichee) {
    if (meme && (await estEntier(avant))) {
      // Même construction : la copie est bonne. On note la visite, et les fichiers demandés depuis (exercices, polices).
      const connus = new Map(avant.fichiers);
      const manque = await prendreAnnexes(cache, annexes, connus);
      return noter({ fichiers: [...connus], manque: economie ? avant.manque : manque });
    }
    // La page affichée est l'ancienne copie, que sa remplaçante attend déjà : rien à redemander.
    const p = avant.precedents;
    if (!html && p && p.construction === construction && p.jusque > Date.now()) return noter({});
  }

  if (!html) {
    // Le HTML que la page vient de recevoir est encore dans le cache HTTP : on le reprend là. S'il est d'une autre
    // construction que la page affichée, on redemande au serveur.
    let x = await demander(adresse || chemin, { cache: "force-cache" }, "text");
    if (!construction || constructionDuHtml(x.corps) !== construction) x = await demander(adresse || chemin, { cache: "no-cache" }, "text");
    if (!estPage(x.r)) return;
    html = x.corps;
  }
  // La page affichée est d'une autre construction : ses fichiers n'ont rien à faire dans ce lot.
  if (construction && constructionDuHtml(html) !== construction) annexes.length = 0;
  const requis = fichiersDuHtml(html);
  if (!requis.length) return;

  const tailles = new Map();
  for (const u of requis) tailles.set(u, await prendreFichier(cache, u)); // un seul manque, et le lot n'est pas gardé
  const polices = [];
  for (const u of requis.filter((x) => x.endsWith(".css"))) {
    const css = await cache.match(u);
    if (css) polices.push(...policesDuCss(await css.text()));
  }
  const manque = await prendreAnnexes(cache, economie ? annexes : [...annexes, ...polices], tailles);
  if (economie) manque.push(...polices.filter((u) => !tailles.has(u))); // à prendre un jour sans l'économiseur

  const corps = new Blob([html], { type: "text/html; charset=utf-8" });
  if (corps.size + somme(tailles.values()) > PAGE_OCTETS_MAX) return ranger(chemin);
  const maintenant = Date.now();
  const fiche = {
    chemin,
    construction: constructionDuHtml(html),
    copie: `/__hors-ligne/copie?p=${encodeURIComponent(chemin)}&t=${maintenant}`,
    titre: ((html.match(/<title>([^<]*)/) || [])[1] || chemin).replace(/ · BAC$/, ""), // déjà échappé pour du HTML
    octets: corps.size,
    vue: maintenant,
    requis: requis.length, // les premiers de la liste : sans eux, la page ne s'ouvre pas
    fichiers: [...tailles],
    manque,
  };
  if (meme) fiche.precedents = avant.precedents;
  else if (avant && avant.construction !== fiche.construction) fiche.precedents = { construction: avant.construction, fichiers: avant.fichiers, jusque: maintenant + SURSIS };
  const copies = await caches.open(COPIES);
  verifier();
  await copies.put(fiche.copie, new Response(corps, { headers: { "content-type": "text/html; charset=utf-8", "x-content-type-options": "nosniff" } }));
  verifier();
  await ecrireFiche(fiche); // à partir d'ici, et pas avant, la nouvelle copie remplace l'ancienne
  await ranger(chemin); // efface aussi l'ancienne copie
}
const estPage = (r) => r.status === 200 && !r.redirected && /text\/html/.test(r.headers.get("content-type") || "");

/** Les pages qui n'ont pas tenu, même après que d'autres ont cédé leur place : elles ne chassent plus personne. */
const tropGrosses = new Set();
/**
 * Garde la page ; appareil plein : les plus anciennes cèdent leur place, quatre au plus, et on recommence. Le navigateur
 * rend la place un peu APRÈS l'effacement : on lui laisse un instant, au lieu de sacrifier une page de plus.
 */
async function garderOuCeder(demande) {
  for (let cedees = 0; ; cedees++) {
    try {
      return await garder(demande);
    } catch (e) {
      if (estPlein(e) && !tropGrosses.has(demande.chemin)) {
        const cede = cedees < 4 && (await cederUnePage(demande.chemin));
        if (cede || cedees < 6) {
          await attendre(cede ? 500 : 2000);
          continue;
        }
        tropGrosses.add(demande.chemin);
      }
      return ranger(demande.chemin);
    }
  }
}
async function cederUnePage(courante) {
  const fiches = (await toutesLesFiches()).sort((a, b) => a.vue - b.vue);
  const partante = fiches.find((f) => f.chemin !== courante);
  if (!partante) return false;
  await oublier(partante);
  const encore = new Set(fiches.filter((f) => f !== partante).flatMap((f) => f.fichiers.map(([u]) => u)));
  const cache = await caches.open(FICHIERS);
  for (const [u] of [...partante.fichiers, ...((partante.precedents || {}).fichiers || [])]) if (!encore.has(u)) await cache.delete(u);
  return true;
}

const somme = (nombres) => { let t = 0; for (const n of nombres) t += n; return t; };

/** Tient la place : au plus PAGES_MAX pages et OCTETS_MAX octets, les plus récentes d'abord ; puis les fichiers orphelins. */
async function ranger(courante) {
  const plafond = OCTETS_MAX;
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
  // Les fichiers d'une construction remplacée depuis moins d'une heure servent encore à un onglet ouvert, si la place le permet.
  for (const f of await toutesLesFiches()) {
    const p = f.precedents;
    if (!p || p.jusque < Date.now()) continue;
    const neufs = p.fichiers.filter(([u]) => !gardes.has(u));
    const poids = somme(neufs.map(([, n]) => n));
    if (total + poids > plafond) continue;
    total += poids;
    for (const [u, n] of neufs) gardes.set(u, n);
  }
  const cache = await caches.open(FICHIERS);
  for (const r of await cache.keys()) if (!gardes.has(r.url)) await cache.delete(r);
}

// ── Répondre ──────────────────────────────────────────────────────────────────

const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
/** Les pages dont la navigation interne vient d'expirer : Next recharge aussitôt la page, inutile d'attendre deux fois. */
const muettes = new Map();
/** Les réponses qu'on n'a pas attendues : « est-elle finalement venue ? » (voir le message « garder »). */
const tardives = new Map();

async function copieDe(chemin) {
  for (let essai = 0; essai < 2; essai++) { // la fiche a pu être remplacée entre les deux lectures
    const fiche = await lireFiche(chemin);
    if (!fiche) return null;
    if (!(await estEntier(fiche))) continue;
    const r = await (await caches.open(COPIES)).match(fiche.copie);
    if (r) return r;
  }
  return null;
}

/**
 * La réponse avec son corps en entier : une page coupée au milieu est pire que sa copie. Les chapitres (300 ko) passent
 * au fil de l'eau : attendre leur fin laisserait l'écran vide trop longtemps.
 */
async function enEntier(r, chemin) {
  if (!estPage(r) || chemin.startsWith("/notions/")) return r;
  const tetes = new Headers(r.headers);
  tetes.delete("content-encoding");
  tetes.delete("content-length");
  return new Response(await r.blob(), { status: r.status, headers: tetes });
}
/** Des refus passagers de l'hébergeur (panne, quota, pare-feu) : la copie vaut mieux. */
const estPassager = (r) => r.status >= 500 || [402, 403, 408, 429].includes(r.status);

async function ouvrirPage(evenement) {
  const chemin = cheminDe(evenement.request.url);
  const mienne = generation;
  const reseau = (async () => (await evenement.preloadResponse) || fetch(evenement.request))();
  reseau.catch(() => {});
  const copie = await copieDe(chemin).catch(() => null);
  try {
    if (!copie) return await reseau;
    // Un seul délai pour la réponse et son corps : un réseau qui lâche un octet de temps en temps finit aussi.
    const delai = Date.now() - (muettes.get(chemin) || 0) < 15000 ? 2500 : DELAI;
    const entiere = reseau.then((r) => enEntier(r, chemin));
    entiere.catch(() => {});
    const r = await Promise.race([entiere, attendre(delai)]);
    if (!r) {
      // Trop lent pour cette fois : si la réponse finit par venir, elle devient la copie de la prochaine visite.
      const economie = evenement.request.headers.get("save-data") === "on";
      // Safari abandonne la demande dès que la copie est rendue : le message « garder » de la page prend alors le relais.
      const venue = entiere.then((tard) => (estPage(tard) ? tard.text() : "")).catch(() => "");
      tardives.set(chemin, venue.then(Boolean));
      evenement.waitUntil(venue.then(async (html) => {
        if (html) await aLaSuite(() => (mienne === generation ? garderOuCeder({ chemin, html, economie }) : undefined));
      }).catch(() => {}));
      return copie;
    }
    if (estPassager(r)) return copie;
    if (r.status === 404 || r.status === 410) {
      // La page a quitté le site, et c'est bien le site qui le dit : sa copie part aussi.
      const reponse = r.clone();
      evenement.waitUntil(reponse.text().then((t) => constructionDuHtml(t) && aLaSuite(async () => { const f = await lireFiche(chemin); if (f) await oublier(f); })).catch(() => {}));
    }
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
  if (m.type === "effacer") {
    generation += 1;
    coupeur.abort();
    coupeur = new AbortController();
    evenement.waitUntil(aLaSuite(async () => {
      await caches.delete(COPIES);
      await caches.delete(FICHIERS);
    }).then(() => evenement.ports[0] && evenement.ports[0].postMessage("fait")));
    return;
  }
  if (m.type !== "garder" || typeof m.chemin !== "string") return;
  const chemin = cheminDe(m.chemin);
  const memePage = typeof m.adresse === "string" && m.adresse.startsWith(self.location.origin + "/") && cheminDe(m.adresse) === chemin;
  const demande = { chemin, adresse: memePage ? m.adresse : undefined, construction: m.construction, fichiers: m.fichiers, economie: m.economie === true };
  const envoyee = generation;
  evenement.waitUntil((async () => {
    // La page affichée est une copie, faute de réponse à temps : si la réponse n'est pas venue, on la redemande ici, hors de la file.
    const tardive = tardives.get(chemin);
    tardives.delete(chemin);
    if (tardive && !demande.economie && !(await Promise.race([tardive, attendre(4000)]))) {
      const x = await demander(demande.adresse || chemin, { cache: "no-cache" }, "text").catch(() => null);
      if (x && estPage(x.r)) demande.html = x.corps;
    }
    await aLaSuite(() => (envoyee === generation ? garderOuCeder(demande) : undefined));
  })());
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
  const fiches = [];
  try {
    for (const f of (await toutesLesFiches()).sort((a, b) => b.vue - a.vue)) if (await estEntier(f)) fiches.push(f);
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
<body><main data-hors-ligne><h1>Pas de réseau</h1><p>Cette page n’est pas gardée sur cet appareil. Avec du réseau, les pages que tu ouvres se gardent en général toutes seules, les plus récentes d’abord.</p><a class="b" href="">Réessayer</a>${corps}</main></body></html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
