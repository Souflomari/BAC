/**
 * pilotes-exercices-captures — les exercices générés d'une leçon pilote, vus dans le navigateur.
 *
 *   node scripts/pilotes-exercices-captures.mjs --pilote dipole-rl
 *        [--base http://localhost:3333]   (le serveur doit tourner : `npx next build` puis `npx next start -p 3333`)
 *        [--ecran 390x844|1280x800]       (défaut 390x844 : c'est au téléphone que les défauts se voient)
 *        [--theme clair|sombre] [--sortie dossier] [--exercices 1,3,8] [--tirages 2] [--porte]
 *
 * Pourquoi : les lecteurs « science » et « exercices » travaillent sur le code et par tirages, sans navigateur. Ils ne
 * voient ni une figure dont les étiquettes font 5 px au téléphone, ni une figure posée avant la mauvaise question, ni une
 * correction coupée à droite, ni un titre qui donne la réponse quand on le lit à côté de la question (trois défauts
 * trouvés ainsi le 2026-12-05 dans dipôle RL et RLC libre).
 *
 * Pour chaque exercice (page /pilote/<leçon>/exercices) et chaque tirage :
 *   exNN-tK-enonce.png       la page entière : titre, énoncé, figure, questions
 *   exNN-tK-correction.png   la correction déroulée jusqu'au bout
 *   index.json               par exercice et tirage : le titre, le numéro de tirage, le texte affiché, puis trois mesures :
 *     figurePlusPetitTexte   la hauteur en pixels du plus petit texte d'une figure (sous 9 px : illisible) ;
 *     debordements           les éléments qui dépassent la largeur de l'écran, énoncé puis correction ;
 *     texteBrut              ce qui ressemble à du TeX ou à une valeur non rendue ($, \frac, undefined, NaN).
 * --porte : code 1 si une des trois mesures relève un défaut. Le reste se regarde : ouvrir les images.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PILOTES, lancerNavigateur, optionArg } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const NOM = optionArg(args, "--pilote", null);
if (!NOM || !PILOTES.includes(NOM)) {
  console.error(`usage : node scripts/pilotes-exercices-captures.mjs --pilote <${PILOTES.join("|")}> [--base …] [--ecran 390x844|1280x800] [--theme clair|sombre] [--sortie dossier] [--exercices 1,3] [--tirages 2] [--porte]`);
  process.exit(2);
}
const BASE = optionArg(args, "--base", "http://localhost:3333");
const ECRAN = optionArg(args, "--ecran", "390x844");
const [LARGEUR, HAUTEUR] = ECRAN.split("x").map(Number);
const THEME = optionArg(args, "--theme", "clair");
const SORTIE = optionArg(args, "--sortie", path.join(os.tmpdir(), "pilotes-exercices-captures", `${NOM}-${ECRAN}-${THEME}`));
const CHOIX = optionArg(args, "--exercices", null);
const TIRAGES = Number(optionArg(args, "--tirages", "1"));
const PORTE = args.includes("--porte");
const SEUIL_TEXTE = 9; // px : en dessous, une étiquette de figure ne se lit pas au téléphone

fs.mkdirSync(SORTIE, { recursive: true });
const navigateur = await lancerNavigateur();
const page = await navigateur.newPage({ viewport: { width: LARGEUR, height: HAUTEUR }, reducedMotion: "reduce", colorScheme: THEME === "sombre" ? "dark" : "light" });
const erreurs = [];
page.on("pageerror", (e) => erreurs.push(e.message));
await page.goto(`${BASE}/pilote/${NOM}/exercices`, { waitUntil: "networkidle" });
await page.waitForSelector(".exos-suivi");

const boutons = page.locator('.exos-suivi [aria-label^="Exercice "]');
const total = await boutons.count();
const voulus = CHOIX ? CHOIX.split(",").map(Number) : Array.from({ length: total }, (_, i) => i + 1);

/** Les trois mesures, prises dans la page telle qu'elle est affichée. */
const mesurer = () =>
  page.evaluate(() => {
    const col = document.querySelector(".exos-col") || document.body;
    let petit = null;
    for (const t of col.querySelectorAll(".exos-figure svg text")) {
      if (!t.textContent.trim()) continue;
      const h = t.getBoundingClientRect().height;
      if (h > 0 && (petit === null || h < petit.h)) petit = { h: Math.round(h * 10) / 10, texte: t.textContent.trim().slice(0, 24) };
    }
    const largeur = document.documentElement.clientWidth;
    const debords = [];
    for (const e of col.querySelectorAll("p, li, .katex-display, .exos-figure, .exos-enonce, table, svg")) {
      const r = e.getBoundingClientRect();
      if (r.width > 0 && r.right > largeur + 1) debords.push(`${e.tagName.toLowerCase()}${e.className && typeof e.className === "string" ? "." + e.className.split(" ")[0] : ""} : ${Math.round(r.right - largeur)} px de trop (« ${(e.textContent || "").trim().slice(0, 40)} »)`);
    }
    // une formule plus large que son bloc : le bloc défile de côté et la fin de la ligne reste cachée
    // (limites, exercice 8, le 8 décembre : deux limites côte à côte dans une ligne de correction, coupées à 390 px)
    for (const e of col.querySelectorAll(".exos-f, .katex-display")) {
      if (e.matches(".katex-display") && e.closest(".exos-f")) continue;
      if (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1) debords.push(`formule plus large que son bloc de ${e.scrollWidth - e.clientWidth} px, sa fin est cachée : à couper en lignes (« ${(e.querySelector("annotation")?.textContent || e.textContent || "").trim().slice(0, 60)} »)`);
    }
    // la page entière : un en-tête trop large la fait défiler de côté sans qu'aucun élément de l'exercice dépasse
    // (transmission, le 6 décembre : le titre de la leçon et son badge sur une seule ligne, 455 px pour un écran de 390)
    if (document.documentElement.scrollWidth > largeur + 1) debords.push(`page : ${document.documentElement.scrollWidth - largeur} px de trop en largeur, elle défile de côté`);
    // le texte hors des formules rendues (KaTeX garde sa source dans une annotation : on l'écarte)
    const clone = col.cloneNode(true);
    clone.querySelectorAll(".katex, annotation, svg").forEach((n) => n.remove());
    const brut = (clone.textContent.match(/\$[^$]{0,30}|\\(?:frac|dfrac|text|mathrm|times|sqrt)\b.{0,20}|\bundefined\b|\bNaN\b/g) || []).slice(0, 5);
    return { petit, debords: debords.slice(0, 6), brut, texte: col.innerText };
  });

const index = [];
const defauts = [];
for (const n of voulus) {
  const bouton = page.locator(`.exos-suivi [aria-label^="Exercice ${n} :"]`).first();
  if (!(await bouton.count())) { console.error(`exercice ${n} : absent (la leçon en a ${total})`); continue; }
  await bouton.click();
  await page.waitForTimeout(400);
  for (let k = 1; k <= TIRAGES; k++) {
    if (k > 1) { await page.getByRole("button", { name: /Nouveaux nombres|Autre tirage/ }).first().click(); await page.waitForTimeout(400); }
    const nn = String(n).padStart(2, "0"), base = `ex${nn}-t${k}`;
    const titre = ((await bouton.getAttribute("aria-label")) || "").replace(/ — .*$/, "");
    const tirage = (await page.locator(".exos-graine").first().innerText().catch(() => "")).replace(/\D+/g, "");
    await page.screenshot({ path: path.join(SORTIE, `${base}-enonce.png`), fullPage: true });
    const avant = await mesurer();
    // la correction, déroulée jusqu'au bout
    const voir = page.getByRole("button", { name: /Voir la correction/ }).first();
    let apres = { debords: [], brut: [] };
    if (await voir.count()) {
      await voir.click();
      for (let i = 0; i < 40; i++) { const suite = page.getByRole("button", { name: /Ligne suivante/ }).first(); if (!(await suite.count())) break; await suite.click(); }
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(SORTIE, `${base}-correction.png`), fullPage: true });
      apres = await mesurer();
    }
    const fiche = { exercice: n, titre, tirage, figurePlusPetitTexte: avant.petit, debordements: [...avant.debords, ...apres.debords.filter((d) => !avant.debords.includes(d)).map((d) => `correction · ${d}`)], texteBrut: [...new Set([...avant.brut, ...apres.brut])], texte: avant.texte };
    index.push(fiche);
    const d = [];
    if (LARGEUR <= 480 && avant.petit && avant.petit.h < SEUIL_TEXTE) d.push(`texte de figure de ${avant.petit.h} px (« ${avant.petit.texte} »)`);
    if (fiche.debordements.length) d.push(`${fiche.debordements.length} débordement(s) : ${fiche.debordements[0]}`);
    if (fiche.texteBrut.length) d.push(`texte brut : ${fiche.texteBrut.join(" | ")}`);
    if (d.length) defauts.push(`exercice ${n}, tirage ${tirage} : ${d.join(" ; ")}`);
  }
}
await navigateur.close();
fs.writeFileSync(path.join(SORTIE, "index.json"), JSON.stringify({ pilote: NOM, ecran: ECRAN, theme: THEME, exercices: total, erreursPage: erreurs, fiches: index }, null, 1));
for (const d of defauts) console.log(`  ✗ ${d}`);
if (erreurs.length) console.log(`  ✗ erreurs de page : ${erreurs.slice(0, 3).join(" | ")}`);
console.log(`pilotes-exercices-captures : ${NOM} ${ECRAN} ${THEME} — ${index.length} tirage(s) de ${voulus.length} exercice(s) sur ${total}, ${defauts.length} défaut(s) mesuré(s), images dans ${SORTIE}`);
if (PORTE && (defauts.length || erreurs.length)) process.exit(1);
