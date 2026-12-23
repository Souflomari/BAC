/**
 * pilotes-ecran — ce que partagent le paquet de captures (pilotes-captures.mjs) et la fuite lue dans
 * l'écran (pilotes-fuites-ecran.mjs) : le serveur, le navigateur, la lecture de ce qu'un élève a sous
 * les yeux, et le parcours d'une leçon étape par étape (réponse juste ou fausse, gestes, lignes de calcul).
 *
 * Le parcours ne prend aucune décision d'affichage : il appelle des crochets (`hooks`) aux bons moments.
 *
 *   entree(ctx)        dès que l'étape change, AVANT d'attendre la fin de l'animation (la bande d'images
 *                      de l'entrée se prend là, pendant que la scène bouge)
 *   avant(ctx)         la question est posée et ses options sont actives : rien n'est encore répondu
 *   secondEssai(ctx)   (si hooks.mauvaise) après une réponse fausse, avant la bonne
 *   apres(ctx)         juste après le clic sur la bonne réponse, la révélation commence
 *   fin(ctx)           l'étape est complète (lignes montrées, geste fait, question résolue)
 *
 * `ctx` : { i (1…n), cle, info (voir `infoEtape`), capturer (l'étape est-elle demandée ?), prec (lecture
 * finale de l'étape précédente, ou null) }.
 * Mouvement : si `hooks.mouvement` est vrai, les étapes à capturer se jouent en mouvement réel
 * (`no-preference`), les autres en mouvement réduit, donc instantanées : on peut amener une leçon
 * à l'étape 40 sans attendre 40 animations.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { avecBanc } from "./banc-navigateur.mjs";

export const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

/** La liste des douze leçons : celle de pilotes-parcours.mjs, qui fait foi. */
export const PILOTES = JSON.parse(readFileSync(path.join(WEB, "scripts/pilotes-parcours.mjs"), "utf8").match(/const PILOTES = (\[[^\]]+\])/)[1]);

export const optionArg = (args, k, d) => {
  const i = args.indexOf(k);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
};

/** `--lot 2/3` : la deuxième part de la liste, une leçon sur trois (les jobs `lecons` de la CI). Sans lot : tout. */
export const duLot = (liste, lot) => {
  if (!lot) return liste;
  const [k, n] = String(lot).split("/").map(Number);
  if (!(n >= 1 && k >= 1 && k <= n)) throw new Error(`--lot ${lot} : attendu k/n, avec 1 ≤ k ≤ n`);
  return liste.filter((_, i) => i % n === k - 1);
};

/** Sans --base : lance `next start` sur le build, sur un port libre choisi (défaut 3947), et rend de quoi l'arrêter. */
export async function obtenirServeur(base, port = 3947, sonde = "/pilote/logarithme") {
  if (base) return { base, arreter() {} };
  const { spawn } = await import("node:child_process");
  const serveur = spawn("npx", ["next", "start", "-p", String(port)], { cwd: WEB, stdio: "ignore", detached: true });
  const arreter = () => {
    try {
      process.kill(-serveur.pid);
    } catch {}
  };
  process.on("exit", arreter);
  process.on("SIGINT", () => {
    arreter();
    process.exit(130);
  });
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${url}${sonde}`, { signal: AbortSignal.timeout(2000) })).ok) return { base: url, arreter };
    } catch {
      /* pas encore prêt */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  arreter();
  throw new Error("`next start` n'a pas répondu (pas de build ? `npx next build` d'abord)");
}

export const lancerNavigateur = () =>
  chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || "/opt/pw-browsers/chromium", args: avecBanc() });

/**
 * L'horloge virtuelle (dans la page) : une image toutes les 40 ms de temps simulé, jouées les unes après les autres sans
 * attendre l'écran. Chaque état intermédiaire d'une animation est donc calculé, toujours le même d'une exécution à
 * l'autre, et une leçon se joue en quelques dizaines de secondes. La première image d'une animation porte une date
 * légèrement antérieure à l'appel, comme Chrome peut le faire (la date d'une image est celle de son début) : une
 * scène qui ne supporte pas t < 0 casse ici, au lieu de casser une fois sur deux chez l'élève.
 */
function horlogeVirtuelle() {
  const PAS = 40;
  let t = 0, id = 1, pompe = false;
  const d0 = Date.now(), images = new Map(), minuteurs = new Map();
  const canal = new MessageChannel();
  const relancer = () => { if (!pompe && (images.size || minuteurs.size)) { pompe = true; canal.port2.postMessage(0); } };
  const sur = (f, ...a) => { try { f(...a); } catch (e) { reportError(e); } };
  canal.port1.onmessage = () => {
    pompe = false;
    t += PAS;
    for (const [k, m] of [...minuteurs]) {
      if (m.a > t || !minuteurs.has(k)) continue;
      if (m.tous) m.a = t + m.tous; else minuteurs.delete(k);
      sur(m.f, ...m.args);
    }
    const file = [...images];
    for (const [k, im] of file) if (images.delete(k)) sur(im.f, im.neuve ? im.a - 3 : t);
    relancer();
  };
  let dansImage = false;
  performance.now = () => t;
  Date.now = () => d0 + t;
  window.requestAnimationFrame = (f) => {
    const k = id++;
    images.set(k, { f: (x) => { dansImage = true; try { f(x); } finally { dansImage = false; } }, neuve: !dansImage, a: t });
    relancer();
    return k;
  };
  window.cancelAnimationFrame = (k) => images.delete(k);
  const poser = (tous) => (f, d, ...args) => {
    const k = id++;
    if (typeof f === "function") minuteurs.set(k, { f, args, a: t + Math.max(0, Number(d) || 0), tous: tous ? Math.max(PAS, Number(d) || 0) : 0 });
    relancer();
    return k;
  };
  window.setTimeout = poser(false);
  window.setInterval = poser(true);
  window.clearTimeout = window.clearInterval = (k) => minuteurs.delete(k);
}

/**
 * Le relevé des textes de la scène, image par image (dans la page) : pour l'étape en cours, chaque texte lisible et le
 * nombre d'images où il l'a été. Un état intermédiaire du glissement entre deux étapes peut écrire la réponse un tiers de
 * seconde, puis l'effacer : aucune lecture de l'état d'arrivée ne le voit (leçon d'hérédité liée au sexe, 22 décembre).
 */
function releverImages() {
  const vus = (window.__vus = { i: 0, textes: new Map() });
  const propre = (s) => s.replace(/[\u200b\u00ad]/g, "").replace(/\s+/g, " ").trim();
  const relever = () => {
    const m = document.querySelector("#count")?.textContent.match(/étape (\d+)/), svg = document.querySelector("[data-pilote-scene]");
    if (!m || !svg) return;
    if (vus.i !== +m[1]) { vus.i = +m[1]; vus.textes = new Map(); }
    svg.querySelectorAll(".scene.on text").forEach((t) => {
      const x = propre(t.textContent);
      if (!x) return;
      let op = 1;
      for (let e = t; e && e !== svg && op > 0.25; e = e.parentElement) { const c = getComputedStyle(e); op *= c.display === "none" || c.visibility === "hidden" ? 0 : Number(c.opacity); }
      if (op > 0.25) vus.textes.set(x, (vus.textes.get(x) || 0) + 1);
    });
  };
  const raf = window.requestAnimationFrame;
  window.requestAnimationFrame = (f) => raf((x) => { f(x); relever(); });
}

/** Ouvre une leçon dans un contexte neuf (pas de reprise), jusqu'à l'étape 1. */
export async function ouvrirLecon(navigateur, base, nom, { largeur = 1280, hauteur = 800, theme = "clair", mouvement = "reduce", horloge = "reelle", releve = false } = {}) {
  const page = await navigateur.newPage({
    viewport: { width: largeur, height: hauteur },
    reducedMotion: mouvement,
    colorScheme: theme === "sombre" ? "dark" : "light",
  });
  if (horloge === "virtuelle") await page.addInitScript(horlogeVirtuelle);
  if (releve) await page.addInitScript(releverImages);
  page.erreurs = [];
  page.on("pageerror", (e) => page.erreurs.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") page.erreurs.push(m.text());
  });
  await page.goto(`${base}/pilote/${nom}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => /étape 1 \//.test(document.querySelector("#count")?.textContent || ""));
  return page;
}

/** La structure de la leçon telle que le noyau la tient : une entrée par étape. */
export const structure = (page) =>
  page.evaluate(() => {
    const L = document.querySelector("[data-pilote]").__lecon;
    return L.STEPS.map((st, i) => {
      const P = st.pari;
      const quiz = !!(P && P.opts.some((o) => o.ok));
      return {
        i: i + 1,
        cle: st.k,
        beat: st.beat,
        question: quiz,
        pari: !!P && !quiz,
        verifie: !!(P && P.kind === "verifie"),
        lignes: st.deriv ? st.deriv.length : 0,
        geste: !!(st.ctl || st.need),
        reveal: !!(P && P.reveal && P.reveal.length),
        // durée de la révélation en mouvement réel (le noyau ramène chaque trame à d||900 ms)
        revealMs: P && P.reveal ? P.reveal.reduce((a, f) => a + (f.d || 900), 0) : 0,
      };
    });
  });

/** L'étape affichée (1…n). */
export const etapeAffichee = (page) => page.evaluate(() => Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]));

/** Attend que le noyau note l'étape « vue » (dernière image de l'entrée). */
export const finAnimation = (page, delai = 9000) =>
  page
    .waitForFunction(
      () => {
        const L = document.querySelector("[data-pilote]").__lecon;
        const i = Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]) - 1;
        return !L || !!L.S.vu[L.STEPS[i].k];
      },
      null,
      { timeout: delai },
    )
    .catch(() => {});

/**
 * Ce que l'élève a sous les yeux, lu dans le DOM rendu (pas dans le code du moteur).
 *   scene     tous les <text> SVG visibles de la scène posée (opacité cumulée > 0,05, ni display:none ni visibility:hidden)
 *   plaque    l'étiquette HTML de la scène (#plaque), si elle est affichée
 *   titrePartie  « 03 — Le nom de la partie »
 *   panneau   le texte du panneau, HORS options, hors lignes de calcul pas encore montrées, hors phrases encore cachées
 *   options   les options telles qu'affichées, dans l'ordre : { j (index dans le moteur), t, ok (bonne ? ou null) }
 *   retour    le message sous les options (#fb), puis `apres` (#apres : la formule ou la phrase de conclusion)
 */
export const lireEcran = (page) =>
  page.evaluate(() => {
    const L = document.querySelector("[data-pilote]").__lecon;
    const i = Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]) - 1;
    const st = L.STEPS[i];
    const svg = document.querySelector("[data-pilote-scene]");
    const propre = (s) => s.replace(/[​­]/g, "").replace(/[   ]/g, " ").replace(/\s+/g, " ").trim();
    const visible = (el, fin) => {
      let op = 1;
      for (let e = el; e && e !== fin; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        op *= Number(cs.opacity);
      }
      return op > 0.05;
    };
    const vu = new Set();
    const scene = [];
    svg.querySelectorAll(".scene.on text").forEach((t) => {
      const x = propre(t.textContent);
      if (!x || !visible(t, svg) || t.getBoundingClientRect().width < 1 || vu.has(x)) return;
      vu.add(x);
      scene.push(x);
    });
    const plaqueEl = document.querySelector("#plaque");
    const plaque = plaqueEl && plaqueEl.classList.contains("on") ? propre(plaqueEl.textContent) : "";
    // le texte d'un fragment HTML : les formules KaTeX par leur rendu visible (pas le doublon MathML), un espace entre blocs
    const texte = (racine) => {
      const c = racine.cloneNode(true);
      c.querySelectorAll(".katex").forEach((k) => {
        const h = k.querySelector(".katex-html");
        k.replaceWith(document.createTextNode(" " + (h ? h.textContent : k.textContent) + " "));
      });
      c.querySelectorAll(".say.later, .deriv li.cache, .vh, .marque, kbd, script, style").forEach((n) => n.remove());
      c.querySelectorAll("p, li, div, br, h1, h2, h3, button").forEach((n) => n.after(document.createTextNode(" ")));
      return propre(c.textContent);
    };
    const corps = document.querySelector("#body");
    const horsOptions = corps.cloneNode(true);
    horsOptions.querySelectorAll(".opts, #fb, #apres, .mot-zone").forEach((n) => n.remove());
    const options = [...document.querySelectorAll("#body .opt")].map((b) => {
      const sp = [...b.children].find((c) => c.tagName === "SPAN" && !c.classList.contains("vh"));
      const j = Number(b.dataset.j);
      return { j, t: sp ? texte(sp) : "", ok: st.pari ? (st.pari.opts.some((o) => o.ok) ? !!st.pari.opts[j].ok : null) : null };
    });
    return {
      i: i + 1,
      cle: st.k,
      titrePartie: propre(document.querySelector("#kicker").textContent),
      scene,
      plaque,
      panneau: texte(horsOptions),
      options,
      retour: texte(document.querySelector("#fb") || document.createElement("i")),
      apres: texte(document.querySelector("#apres") || document.createElement("i")),
    };
  });

const etatLeger = (page) =>
  page.evaluate(() => {
    const nx = document.querySelector("#next");
    return {
      i: Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]),
      dis: nx.disabled,
      lab: nx.textContent,
      opts: document.querySelectorAll("#body .opt:not([disabled])").length,
      attend: !!document.querySelector("#body .pari.attend"),
      repondu: !!document.querySelector("#body .opt.sel, #body .opt.ok, #body .opt.ko"),
      // un bouton de geste caché (display:none, `hidden`, classe qui le masque) n'est pas un geste possible : méiose et
      // transmission gardent « Montre-moi » actif mais caché pendant vingt secondes
      gestes: [...document.querySelectorAll("#body .ctl-btn:not([disabled])")].filter((b) => b.getClientRects().length > 0 && getComputedStyle(b).visibility !== "hidden").length,
    };
  });

/** Les options actives, dans l'ordre affiché, avec leur nature (juste / fausse / pari). */
const optionsActives = (page) =>
  page.evaluate(() => {
    const L = document.querySelector("[data-pilote]").__lecon;
    const i = Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]) - 1;
    const P = L.STEPS[i].pari;
    const q = !!(P && P.opts.some((o) => o.ok));
    return [...document.querySelectorAll("#body .opt:not([disabled])")].map((b) => ({ j: +b.dataset.j, ok: q ? !!P.opts[+b.dataset.j].ok : null }));
  });

/**
 * Parcourt la leçon ouverte de l'étape courante à la dernière. `selection` : ensemble de clés d'étapes à
 * capturer (null = toutes). Rend { vues, blocages }.
 */
const ETAPE_MAX_MS = 120000;
// au-delà des vingt secondes après lesquelles plusieurs leçons offrent « Montre-moi » (dérivation, méiose, TVI…)
const IMMOBILE_MAX_MS = 35000;

/**
 * Un curseur (input range) visible et actif dans le panneau : on le pousse comme un élève, à un extrême, puis à
 * l'autre, puis au milieu (un essai par appel ; `essais` compte ce qui a été fait à cette étape). Rend vrai si un
 * curseur a été bougé. Les événements `input` puis `change` sont ceux que la main déclenche.
 */
const pousserCurseur = (page, essai) =>
  page.evaluate((essai) => {
    const rs = [...document.querySelectorAll('#body input[type="range"]:not([disabled])')].filter((r) => r.getClientRects().length > 0);
    if (!rs.length || essai >= 3 * rs.length) return false;
    const r = rs[essai % rs.length];
    const min = Number(r.min || 0), max = Number(r.max || 100);
    const cible = [max, min, (min + max) / 2][Math.floor(essai / rs.length)];
    r.value = String(cible);
    r.dispatchEvent(new Event("input", { bubbles: true }));
    r.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }, essai);

export async function parcourir(page, hooks = {}, selection = null) {
  const st = await structure(page);
  const total = st.length;
  const doit = (cle) => !selection || selection.has(cle);
  let prec = null;
  const blocages = [];
  const mouvement = async (reel) => {
    if (hooks.mouvement) await page.emulateMedia({ reducedMotion: reel ? "no-preference" : "reduce" });
  };
  let i = await etapeAffichee(page);
  await mouvement(doit(st[i - 1].cle));
  if (hooks.rejouerPremiere && doit(st[0].cle)) await page.locator("#rejouer:visible, #rejouer-tel:visible").first().click(); // au téléphone, le bouton est dans la barre du bas
  for (let garde = 0; garde < total * 60; garde++) {
    const info = st[i - 1];
    const ctx = { i, cle: info.cle, info, capturer: doit(info.cle), prec, page };
    if (hooks.entree && ctx.capturer) await hooks.entree(ctx);
    let avantFait = false;
    let derniere = null;
    let bloque = false;
    // Le budget d'une étape se compte en temps, pas en tours : en mouvement réel, un geste dure (vingt lancers de dés,
    // deux orientations de méiose à 5,7 s chacune). Un ancien budget de 80 tours de 40 ms (≈ 3 s) laissait l'étape à
    // moitié faite, puis cliquait un « Suivant » désactivé (radioactivité, méiose, transmission : décembre 2026).
    const echeance = Date.now() + ETAPE_MAX_MS;
    let immobileDepuis = null; // « Suivant » désactivé et aucun geste actif : un geste qui joue, ou un vrai blocage
    let complete = false;
    let curseurs = 0;
    while (Date.now() < echeance) {
      await page.waitForTimeout(40);
      const e = await etatLeger(page);
      if (e.i !== i) { blocages.push(`${info.cle} (étape ${i}) : la leçon a changé d'étape d'elle-même (étape ${e.i})`); bloque = true; break; }
      if (e.opts && !e.attend && (!e.repondu || e.lab.startsWith("Essaie"))) {
        if (!avantFait) {
          avantFait = true;
          if (ctx.capturer && hooks.avant) {
            await finAnimation(page);
            await hooks.avant(ctx);
          }
        }
        const opts = await optionsActives(page);
        const bonne = opts.find((o) => o.ok === true);
        const fausse = opts.find((o) => o.ok === false);
        if (hooks.mauvaise && ctx.capturer && bonne && fausse && !e.lab.startsWith("Essaie")) {
          await page.click(`#body .opt[data-j="${fausse.j}"]`);
          if (hooks.secondEssai) await hooks.secondEssai(ctx);
          continue;
        }
        await page.click(`#body .opt[data-j="${(bonne || opts[0]).j}"]`);
        if (ctx.capturer && hooks.apres) await hooks.apres(ctx);
        continue;
      }
      if (e.dis) {
        if (e.gestes) {
          immobileDepuis = null;
          // le bouton lu actif peut se désactiver avant le clic (dernier geste compté) : on relit l'étape au lieu de
          // l'attendre 30 s (transmission, CI du 22 décembre). Un bouton vraiment bloqué finit en « étape inachevée ».
          try { await page.locator("#body .ctl-btn:not([disabled]):visible").first().click({ timeout: 3000 }); } catch { continue; }
          derniere = "geste";
          // en mouvement réel, laisser le geste jouer comme un élève le regarde : un second clic pendant le glissement
          // l'interrompt (expression-genetique, « Avance d'un codon » : 700 ms, jamais compté si on reclique avant)
          // (900 ms à l'horloge de la page : avec l'horloge virtuelle, elles passent bien plus vite que chez l'élève)
          if (hooks.mouvement && ctx.capturer) {
            const fin = (await page.evaluate(() => performance.now())) + 900;
            await page.waitForFunction((f) => performance.now() >= f || !document.querySelector("#next")?.disabled, fin, { timeout: 5000 }).catch(() => {});
          }
          continue;
        }
        // Les boutons d'un geste se désactivent pendant qu'il joue (les dés roulent, la paire se retourne) : attendre
        // qu'ils reviennent ; c'est un blocage seulement si rien ne revient pendant IMMOBILE_MAX_MS.
        // un curseur à pousser (dérivation, suites, exponentielle, limites…) : l'extrême, puis l'autre, puis le milieu
        if (await pousserCurseur(page, curseurs)) {
          curseurs++;
          derniere = "geste";
          await page.waitForTimeout(300);
          continue;
        }
        immobileDepuis ??= Date.now();
        if (Date.now() - immobileDepuis < IMMOBILE_MAX_MS) continue;
        blocages.push(`${info.cle} (étape ${i}) : « Suivant » bloqué sans geste possible (${e.lab.trim()})`);
        bloque = true;
        break;
      }
      immobileDepuis = null;
      if (e.lab.startsWith("Ligne suivante")) {
        await page.click("#next");
        derniere = "ligne";
        continue;
      }
      complete = true;
      break; // l'étape est complète
    }
    if (!bloque && !complete) {
      blocages.push(`${info.cle} (étape ${i}) : étape inachevée après ${ETAPE_MAX_MS / 1000} s`);
      bloque = true;
    }
    if (bloque) break;
    await finAnimation(page);
    ctx.avantFait = avantFait;
    ctx.derniere = derniere;
    const lecture = ctx.capturer && hooks.fin ? await hooks.fin(ctx) : null;
    prec = lecture === undefined ? null : lecture;
    const e = await etatLeger(page);
    if (e.lab.startsWith("Recommencer") || i >= total) break;
    await mouvement(doit(st[i].cle));
    await page.click("#next");
    // attendre le changement d'étape (rAF : quelques ms). En mouvement réel, un premier clic pendant une animation la
    // termine sans avancer (`finir` du noyau) : on reclique, comme un élève.
    const change = (delai) => page.waitForFunction((n) => Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]) !== n, i, { timeout: delai });
    if (hooks.mouvement) await change(1500).catch(async () => { await page.click("#next"); await change(5000); });
    else await change(5000);
    i = await etapeAffichee(page);
  }
  return { total, blocages };
}
