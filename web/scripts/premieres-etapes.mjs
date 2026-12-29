/**
 * premieres-etapes.mjs — le texte de la première étape de chaque leçon, servi par le serveur.
 *
 * Le moteur d'une leçon écrit son texte après l'hydratation : au téléphone, l'élève regardait une page vide environ quatre
 * secondes (audit du 25 décembre). La page sert donc le texte de l'étape 1 tel que le moteur l'écrit ; il le retrouve en
 * prenant la main. Ce fichier-ci relit les pages rendues et range ces textes dans `src/lib/premieres-etapes.json`.
 *
 *   node scripts/premieres-etapes.mjs --base http://127.0.0.1:3000 --ecrire
 *   node scripts/premieres-etapes.mjs --porte [--base …]      (sans --base : lance le site construit, puis l'arrête)
 */
import { chromium } from "playwright-core";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const FICHIER = path.join(WEB, "src/lib/premieres-etapes.json");
const arg = (n) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : undefined);
const PORT = 3571;
let base = arg("--base");
let serveur;
if (!base) {
  base = `http://127.0.0.1:${PORT}`;
  serveur = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT), "-H", "127.0.0.1"], { cwd: WEB, stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 500));
    if (await fetch(base).then((r) => r.ok, () => false)) break;
  }
}
const lecons = readdirSync(path.join(WEB, "src/app/pilote")).filter((d) => d !== "maquettes" && existsSync(path.join(WEB, "src/app/pilote", d, "exercices")));
const exe = process.env.PW_CHROMIUM_PATH ?? "/opt/pw-browsers/chromium";
const nav = await chromium.launch(existsSync(exe) ? { executablePath: exe } : {});
const file = [...lecons];
const lu = {};
await Promise.all(
  [1, 2, 3, 4].map(async () => {
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    for (let l; (l = file.shift()); ) {
      await p.goto(`${base}/pilote/${l}`, { waitUntil: "load" });
      await p.waitForFunction(() => /étape 1 \//.test(document.querySelector("#count")?.textContent ?? ""), { timeout: 15000 }).catch(async () => { throw new Error(`${l} : ${await p.evaluate(() => (document.querySelector("#count")?.textContent ?? "pas de compteur") + " · " + document.title)}`); });
      lu[l] = await p.evaluate(() => {
        // les phrases d'origine : avant que l'animation ne les montre une à une
        const dit = document.querySelector("#body .dit").cloneNode(true);
        for (const b of dit.querySelectorAll("button.mot")) {
          // un bouton servi sans son moteur ne répondrait pas (ADR 0032) : un mot, simplement
          const s = document.createElement("span");
          s.className = "mot";
          s.innerHTML = b.innerHTML;
          b.replaceWith(s);
        }
        for (const s of dit.querySelectorAll(".say")) s.className = `say${+s.dataset.a >= 0 ? " later" : ""}${s.classList.contains("fort") ? " fort" : ""}`;
        const k = document.querySelector("#kicker");
        return { partie: k.textContent, tag: k.dataset.tag ?? "", html: dit.outerHTML };
      });
      await p.evaluate(() => localStorage.clear());
    }
    await ctx.close();
  })
);
await nav.close();
serveur?.kill();
const texte = JSON.stringify(Object.fromEntries(lecons.sort().map((l) => [l, lu[l]])), null, 1) + "\n";
if (process.argv.includes("--ecrire")) {
  writeFileSync(FICHIER, texte);
  console.log(`premieres-etapes : ${lecons.length} leçon(s) écrites`);
} else {
  const avant = JSON.parse(readFileSync(FICHIER, "utf8"));
  const ecarts = lecons.filter((l) => JSON.stringify(avant[l]) !== JSON.stringify(lu[l]));
  for (const l of ecarts) console.log(`  ${l}\n    servi : ${avant[l]?.html ?? "rien"}\n    écrit : ${lu[l].html}`);
  console.log(ecarts.length ? `premieres-etapes : ${ecarts.length} texte(s) périmé(s), relancer avec --ecrire ✗` : `premieres-etapes : ${lecons.length} leçon(s) à jour ✓`);
  if (ecarts.length && process.argv.includes("--porte")) process.exitCode = 1;
}
