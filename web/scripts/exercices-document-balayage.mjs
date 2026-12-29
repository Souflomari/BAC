/**
 * exercices-document-balayage — N tirages de chaque exercice « sur le document », à 390 et 1280 px.
 *
 *   node scripts/exercices-document-balayage.mjs [--base http://localhost:3333] [--tirages 20] [--porte]
 *        [--exo 1,s1,g2]  [--largeurs 390,1280]  [--parallele 4]
 *
 * Les exercices : ceux de la page /pilote/maquettes/exercices (?notion=&exo=&graine=) — dipôle RC (1, 2, 3), suites
 * (s1, s2), génétique (g1, g2) — qui contient aussi tous ceux de exercices-document/registre.ts ; le script vérifie
 * que chaque composant déclaré au registre est bien dans cette liste (sinon : défaut « non couvert »), et ouvre
 * les pages /pilote/<leçon>/exercices des leçons du registre pour y chercher un défilement horizontal.
 *
 * Pour chaque tirage, trois états : départ ; tout juste (s1, s2, g1, g2, joués par script) ; tout faux (deux essais
 * puis correction ; pour 1, 2, 3 : un parcours générique « premières options, 0,5 »). À chaque état :
 *   - défilement horizontal de la page ;
 *   - texte de figure sous 11 px réels, étiquette hors de la figure, étiquettes qui se chevauchent,
 *     pointillé de correction sous une étiquette de terme ;
 *   - texte HTML sous 11 px réels ;
 *   - case de grille dont le texte déborde ou se coupe au milieu d'un mot ;
 *   - document collant qui rogne son contenu ;
 *   - typographie des retours (espace avant « ; : ? ! », « sans espace fine, % sans espace, apostrophe droite).
 * --porte : code 1 si un défaut est relevé. En CI : --tirages 5.
 */
import fs from "node:fs";
import path from "node:path";
import { WEB, lancerNavigateur, obtenirServeur, optionArg } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const PORTE = args.includes("--porte");
const N = Number(optionArg(args, "--tirages", "20"));
const LARGEURS = optionArg(args, "--largeurs", "390,1280").split(",").map(Number);
const PARALLELE = Number(optionArg(args, "--parallele", "4"));
const SEUL = optionArg(args, "--exo", null)?.split(",");

/** cle → [notion, exo] sur la maquette. */
const EXOS = { 1: [0, 0], 2: [0, 1], 3: [0, 2], s1: [1, 0], s2: [1, 1], g1: [2, 0], g2: [2, 1] };
const COMPOSANT_VERS_CLE = { Ex1: "1", Ex2: "2", Ex3: "3", ExS1: "s1", ExS2: "s2" };
const cles = Object.keys(EXOS).filter((c) => !SEUL || SEUL.includes(c));
const graines = Array.from({ length: N }, (_, i) => 101 + i * 37);

const t0 = Date.now();
const defauts = [];
// Les défauts déjà connus (cliquet) : exercices-document-balayage.connus.json, une signature par ligne
// (« exercice | message sans état ni chiffres »). Un défaut connu s'affiche mais ne fait pas échouer la porte ;
// un défaut nouveau, si. Une signature qui n'apparaît plus se retire du fichier.
const signature = (cle, message) => `${cle} | ${message.replace(/^\[[^\]]*\] /, "").replace(/\d+/g, "#").replace(/\s+/g, " ")}`;
const CONNUS = new Set(JSON.parse(fs.readFileSync(path.join(WEB, "scripts/exercices-document-balayage.connus.json"), "utf8")));
const vusConnus = new Set();

// ---- le registre : chaque exercice déclaré est couvert, chaque leçon déclarée a sa page -------------------------
const registre = fs.readFileSync(path.join(WEB, "src/components/pilote/exercices-document/registre.ts"), "utf8");
const lecons = (registre.match(/REGISTRE_DOCUMENT[^=]*=\s*\{([^}]*)\}/)?.[1] ?? "")
  .split(",")
  .map((x) => x.split(":")[0].replace(/["\s]/g, ""))
  .filter(Boolean);
if (!lecons.length) throw new Error("registre.ts : REGISTRE_DOCUMENT illisible");
const dossiers = [...registre.matchAll(/from "\.\/([a-z-]+)";/g)].map((m) => m[1]);
for (const d of dossiers) {
  const index = fs.readFileSync(path.join(WEB, `src/components/pilote/exercices-document/${d}/index.ts`), "utf8");
  for (const [, c] of index.matchAll(/composant:\s*(\w+)/g)) {
    if (!COMPOSANT_VERS_CLE[c]) defauts.push(`registre : le composant ${c} (${d}) n'est pas dans la liste du balayage (EXOS) : l'ajouter à la maquette et au script`);
  }
}

// La maquette est fermée en production : le serveur lancé ici l'ouvre (avec --base, le lancer avec PAGES_DE_TRAVAIL=1).
process.env.PAGES_DE_TRAVAIL = "1";
const serveur = await obtenirServeur(optionArg(args, "--base", null), Number(optionArg(args, "--port", "3947")), "/pilote/maquettes/exercices");
const navigateur = await lancerNavigateur();

/* ---------- les mesures ---------- */
async function mesurer(page, root, etat) {
  return page.evaluate(
    ([root, etat]) => {
      const pb = [];
      const R = document.querySelector(root);
      const vu = (e) => !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
      if (document.documentElement.scrollWidth > document.documentElement.clientWidth) pb.push(`défilement horizontal ${document.documentElement.scrollWidth} > ${document.documentElement.clientWidth}`);
      for (const svg of R.querySelectorAll("svg.ex-svg")) {
        const sc = svg.getScreenCTM()?.a ?? 1;
        const sr = svg.getBoundingClientRect();
        const boites = [...svg.querySelectorAll("text")]
          .filter((t) => t.textContent.trim())
          .map((t) => ({ t: t.textContent.trim(), r: t.getBoundingClientRect(), fs: parseFloat(getComputedStyle(t).fontSize) * sc }));
        for (const b of boites) {
          if (b.fs < 10.99) pb.push(`texte de figure ${b.fs.toFixed(1)} px : « ${b.t} »`);
          if (b.r.left < sr.left - 1 || b.r.right > sr.right + 1 || b.r.top < sr.top - 1 || b.r.bottom > sr.bottom + 1) pb.push(`étiquette hors de la figure : « ${b.t} »`);
        }
        for (let i = 0; i < boites.length; i++)
          for (let j = i + 1; j < boites.length; j++) {
            const a = boites[i].r, b = boites[j].r;
            const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (w > 2 && h > 2 && (w * h) / Math.min(a.width * a.height, b.width * b.height) > 0.12) pb.push(`étiquettes qui se chevauchent : « ${boites[i].t} » / « ${boites[j].t} »`);
          }
        const traits = [...svg.querySelectorAll("line.ex-corr-trait")].map((l) => l.getBoundingClientRect());
        for (const b of boites.filter((x) => /^u\d?$/.test(x.t.replace(/\s/g, "")) || /^u.$/.test(x.t))) {
          for (const l of traits) {
            const w = Math.min(b.r.right, l.right) - Math.max(b.r.left, l.left);
            const h = Math.min(b.r.bottom, l.bottom) - Math.max(b.r.top, l.top);
            if (w > 1.5 && h > 3) {
              pb.push(`pointillé sous l’étiquette « ${b.t} »`);
              break;
            }
          }
        }
      }
      const marche = document.createTreeWalker(R, NodeFilter.SHOW_TEXT);
      const vus = new Set();
      for (let n = marche.nextNode(); n; n = marche.nextNode()) {
        const e = n.parentElement;
        if (!n.textContent.replace(/[\s\u200b]/g, "") || !e || vus.has(e) || e.closest("svg") || e.closest("[hidden]") || !vu(e)) continue;
        vus.add(e);
        const fs = parseFloat(getComputedStyle(e).fontSize);
        if (fs < 10.99) pb.push(`texte ${fs.toFixed(1)} px : « ${n.textContent.trim().slice(0, 30)} »`);
      }
      for (const c of R.querySelectorAll(".ex-gcase")) {
        for (const f of c.children) {
          if (f.scrollWidth > c.clientWidth + 1 || f.getBoundingClientRect().right > c.getBoundingClientRect().right + 1) {
            pb.push(`case qui déborde : « ${f.textContent.trim()} »`);
            break;
          }
        }
      }
      for (const e of R.querySelectorAll(".ex-retour, .ex-corr-ligne, .ex-indice, .ex-copie, .ex-palette-ind")) {
        const c = e.cloneNode(true);
        c.querySelectorAll(".katex").forEach((k) => k.remove());
        const t = c.textContent;
        const m = t.match(/\S [;:?!»]|« |\d %|'/);
        if (m) pb.push(`typographie : « ${t.slice(Math.max(0, m.index - 15), m.index + 15)} »`);
      }
      for (const f of R.querySelectorAll(".ex-gcase span")) {
        const lh = parseFloat(getComputedStyle(f).lineHeight) || parseFloat(getComputedStyle(f).fontSize) * 1.2;
        if (f.getBoundingClientRect().height > lh * 1.6) pb.push(`texte de case coupé : « ${f.textContent.trim()} »`);
      }
      const doc = R.querySelector(".ex-doc");
      if (doc && doc.scrollHeight > doc.clientHeight + 2 && getComputedStyle(doc).overflow === "hidden") pb.push(`document rogné (${doc.scrollHeight} > ${doc.clientHeight})`);
      return pb.map((p) => `[${etat}] ${p}`);
    },
    [root, etat],
  );
}

/* ---------- jouer ---------- */
const clicSvg = async (page, root, X, Y) => {
  await page.evaluate(() => window.scrollTo(0, 400));
  const p = await page.evaluate(([X, Y, root]) => {
    const svg = document.querySelector(`${root} svg.ex-svg`);
    const m = svg.getScreenCTM();
    const [x0, x1, yt, yb] = svg.dataset.plot.split(",").map(Number);
    const d = Number(document.querySelector(root).dataset.d);
    const px = x0 + (X / d) * (x1 - x0), py = yb - (Y / d) * (yb - yt);
    return { x: m.a * px + m.e, y: m.d * py + m.f };
  }, [X, Y, root]);
  await page.mouse.click(p.x, p.y);
};
const prim = (page, root, q) => page.locator(`${root} li[data-q="${q}"] .ex-btn-primaire`);

async function jouerS1(page, root, juste, mes) {
  const d = await page.evaluate((r) => ({ ...document.querySelector(r).dataset }), root);
  const u = d.u.split(",").map(Number);
  const D = Number(d.d);
  for (let n = 0; n < 3; n++) {
    const q = `s1-${n}`;
    if (juste) {
      for (const [x, y] of [[u[n], u[n + 1]], [u[n + 1], u[n + 1]], [u[n + 1], 0]]) {
        await page.locator(`${root} li[data-q="${q}"][data-etat="ouverte"]`).scrollIntoViewIfNeeded();
        await clicSvg(page, root, x, y);
        await prim(page, root, q).click();
      }
    } else {
      for (let k = 0; k < 2; k++) {
        await clicSvg(page, root, D * (0.9 - 0.2 * k), D * 0.1);
        await prim(page, root, q).click();
      }
    }
  }
  await mes("milieu");
  const champ = page.locator(`${root} #s1-ell`);
  for (let k = 0; k < (juste ? 1 : 2); k++) {
    await champ.fill(juste ? d.l.replace(".", ",") : "0,01");
    await prim(page, root, "s1-l").click();
  }
  const opts = page.locator(`${root} li[data-q="s1-eq"] .ex-opt`);
  const textes = await opts.evaluateAll((els) => els.map((e) => e.textContent.replace(/[\s\u200b]/g, "")));
  const ok = textes.findIndex((t) => /f\(ℓ\)=ℓ/.test(t) && !/0|u/.test(t.replace(/f\(ℓ\)=ℓ/, "")));
  for (let k = 0; k < (juste ? 1 : 2); k++) {
    await opts.nth(juste ? ok : (ok + 1 + k) % textes.length).click();
    await prim(page, root, "s1-eq").click();
  }
}
async function jouerS2(page, root, juste) {
  const d = await page.evaluate((r) => ({ ...document.querySelector(r).dataset }), root);
  const b = d.bonnes.split(",").map(Number);
  for (let i = 0; i < 3; i++) {
    const q = `s2-${i + 1}`;
    const opts = page.locator(`${root} li[data-q="${q}"] .ex-opt`);
    for (let k = 0; k < (juste ? 1 : 2); k++) {
      await opts.nth(juste ? b[i] : (b[i] + 1 + k) % 5).click();
      await prim(page, root, q).click();
    }
  }
  const ch = page.locator(`${root} #s2-ell`);
  for (let k = 0; k < (juste ? 1 : 2); k++) {
    await ch.fill(juste ? d.l.replace(".", ",") : "0,5");
    await prim(page, root, "s2-4").click();
  }
}
const pal = (page, root, label) =>
  page.locator(`${root} .ex-palette button:not(:disabled)`).filter({ hasText: new RegExp("^" + label.replace(/[\[\]\/]/g, "\\$&").replace(/, /g, ",\\s") + "$") }).first().click();
const cell = (page, root, cle, l, c) => page.locator(`${root} [data-grille="${cle}"] [data-cle="${l}:${c}"]`);
async function jouerG1(page, root, juste) {
  const info = await page.evaluate((r) => { const d = document.querySelector(r).dataset; return { dom: d.dom.split(","), rec: d.rec.split(","), comptes: d.comptes.split(",") }; }, root);
  const G = [[info.dom[0], info.dom[1]], [info.dom[0], info.rec[1]], [info.rec[0], info.dom[1]], [info.rec[0], info.rec[1]]];
  const lab = (g) => `${g[0]}/ ${g[1]}/`;
  for (let c = 0; c < 4; c++) { await cell(page, root, "g1", -1, c).click(); await pal(page, root, lab(juste ? G[c] : G[0])); }
  for (let l = 0; l < 4; l++) { await cell(page, root, "g1", l, -1).click(); await pal(page, root, lab(G[l])); }
  await prim(page, root, "g1-1").click();
  if (!juste) await prim(page, root, "g1-1").click();
  for (let l = 0; l < 4; l++) {
    if (!juste && (await page.locator(`${root} li[data-q="g1-2"][data-etat="revelee"]`).count())) break;
    for (let c = 0; c < 4; c++) {
      const geno = await cell(page, root, "g1", l, c).locator(".ex-gtexte").innerText();
      const p = geno.split(" ").map((x) => x.split("//")).map((pp, i) => (pp[0] === info.dom[i] || pp[1] === info.dom[i] ? info.dom[i] : info.rec[i]));
      await cell(page, root, "g1", l, c).click();
      await pal(page, root, juste ? `[${p[0]}, ${p[1]}]` : `[${info.rec[0]}, ${info.rec[1]}]`);
    }
    await prim(page, root, "g1-2").click();
    if (!juste) await prim(page, root, "g1-2").click().catch(() => {});
  }
  for (let i = 0; i < 4; i++) await page.locator(`${root} #g1-p${i}`).fill(juste ? info.comptes[i] : "5");
  await prim(page, root, "g1-3").click();
  if (!juste) { await page.locator(`${root} #g1-p0`).fill("0"); await prim(page, root, "g1-3").click(); }
}
async function jouerG2(page, root, juste) {
  const d = await page.evaluate((r) => ({ ...document.querySelector(r).dataset }), root);
  const dom = d.dom.split(","), rec = d.rec.split(",");
  const G = [[dom[0], dom[1]], [dom[0], rec[1]], [rec[0], dom[1]], [rec[0], rec[1]]];
  const lab = (g) => (d.mode === "lie" ? `${g[0]} ${g[1]}` : `${g[0]}/ ${g[1]}/`);
  const radios = page.locator(`${root} li[data-q="g2-1"] .ex-opt`);
  const bon = Number(d.qcm);
  for (let k = 0; k < (juste ? 1 : 2); k++) { await radios.nth(juste ? bon : (bon + 1 + k) % 5).click(); await prim(page, root, "g2-1").click(); }
  for (let c = 0; c < 4; c++) { await cell(page, root, "g2", -1, c).click(); await pal(page, root, lab(juste ? G[c] : G[0])); }
  await prim(page, root, "g2-2").click();
  if (!juste) await prim(page, root, "g2-2").click();
  for (let c = 0; c < 4; c++) { await cell(page, root, "g2", 0, c).click(); await pal(page, root, juste ? `[${G[c][0]}, ${G[c][1]}]` : `[${rec[0]}, ${rec[1]}]`); }
  await prim(page, root, "g2-3").click();
  if (!juste) await prim(page, root, "g2-3").click();
  for (let k = 0; k < (juste ? 1 : 2); k++) { await page.locator(`${root} #g2-rec`).fill(juste ? d.pctrec.replace(".", ",") : "3"); await prim(page, root, "g2-4").click(); }
}
/** Pour les exercices du dipôle RC (aucun script dédié) : la première option, ou 0,5, deux fois par question, puis la correction. */
async function jouerGenerique(page, root) {
  for (let tour = 0; tour < 40; tour++) {
    const li = page.locator(`${root} li.ex-q[data-etat="ouverte"]`).first();
    if (!(await li.count())) return;
    const radio = li.locator(".ex-opt").first();
    if (await radio.count()) await radio.click();
    const champ = li.locator("input[type=text]").first();
    if (await champ.count()) await champ.fill("0,5");
    const valider = li.locator(".ex-btn-primaire");
    if (!(await valider.isEnabled())) return;
    await valider.click();
    const voir = li.getByRole("button", { name: "Voir la correction" });
    if (await voir.count()) await voir.click();
  }
}

/* ---------- le balayage ---------- */
const travaux = [];
for (const L of LARGEURS) for (const cle of cles) for (const g of graines) for (const mode of ["depart", "juste", "faux"]) {
  if (mode === "juste" && !["s1", "s2", "g1", "g2"].includes(cle)) continue;
  travaux.push({ L, cle, g, mode });
}
let fait = 0;
async function faire({ L, cle, g, mode }) {
  const [notion, exo] = EXOS[cle];
  const root = `[data-exo="${cle}"]`;
  const ctx = await navigateur.newContext({ viewport: { width: L, height: L < 640 ? 844 : 800 }, colorScheme: L < 640 ? "dark" : "light" });
  const page = await ctx.newPage();
  const pb = [];
  try {
    await page.goto(`${serveur.base}/pilote/maquettes/exercices?notion=${notion}&exo=${exo}&graine=${g}`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(`${root} svg.ex-svg, ${root} .ex-doc`, { state: "visible" });
    const mes = async (e) => pb.push(...(await mesurer(page, root, e)));
    await mes("départ");
    if (mode !== "depart") {
      const j = mode === "juste";
      if (cle === "s1") await jouerS1(page, root, j, mes);
      else if (cle === "s2") await jouerS2(page, root, j);
      else if (cle === "g1") await jouerG1(page, root, j);
      else if (cle === "g2") await jouerG2(page, root, j);
      else await jouerGenerique(page, root);
      await page.waitForTimeout(150); // la correction se dessine
      await mes(mode === "juste" ? "tout juste" : "tout faux");
    }
  } catch (e) {
    pb.push(`[${mode}] le script n'a pas pu jouer : ${String(e.message).split("\n")[0].slice(0, 160)}`);
  }
  const uniques = [...new Set(pb)];
  const nouveaux = uniques.filter((m) => !CONNUS.has(signature(cle, m)));
  for (const m of uniques) if (CONNUS.has(signature(cle, m))) vusConnus.add(signature(cle, m));
  if (nouveaux.length) defauts.push(`${cle} graine ${g} ${L} px ${mode} : ${nouveaux.join(" | ")}`);
  await ctx.close();
  fait++;
}
const file = [...travaux];
await Promise.all(Array.from({ length: PARALLELE }, async () => { while (file.length) await faire(file.shift()); }));

// les pages d'exercices des leçons du registre : un défilement horizontal les rendrait inutilisables au téléphone
for (const L of LARGEURS) for (const nom of lecons) {
  const page = await navigateur.newPage({ viewport: { width: L, height: 844 } });
  const rep = await page.goto(`${serveur.base}/pilote/${nom}/exercices`, { waitUntil: "networkidle" });
  if (!rep || !rep.ok()) defauts.push(`/pilote/${nom}/exercices (${L} px) : la page ne répond pas`);
  else {
    await page.waitForSelector(".exos-q, .exos-bilan", { state: "attached", timeout: 15000 }).catch(() => {});
    const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    if (sw[0] > sw[1]) defauts.push(`/pilote/${nom}/exercices (${L} px) : défilement horizontal ${sw[0]} > ${sw[1]}`);
  }
  await page.close();
}
await navigateur.close();
serveur.arreter();

for (const d of defauts) console.log(`  ✗ ${d}`);
for (const c of vusConnus) console.log(`  · connu : ${c}`);
for (const c of CONNUS) if (!vusConnus.has(c) && N >= 20) console.log(`  ↓ connu mais plus vu (à retirer du fichier) : ${c}`);
console.log(`exercices-document-balayage : ${cles.length} exercice(s) × ${N} tirage(s) × ${LARGEURS.join(" et ")} px, ${fait} parcours, ${defauts.length} défaut(s), ${Math.round((Date.now() - t0) / 1000)} s`);
if (PORTE && defauts.length) process.exit(1);
process.exit(0);
