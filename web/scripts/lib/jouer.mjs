/**
 * jouer — jouer une page comme un élève pressé, pour les essais qui ne jugent pas la leçon elle-même mais ce qui
 * l'entoure (scripts/hors-ligne.mjs, scripts/safari.mjs). Le contrôle complet d'une leçon reste pilotes-parcours.mjs.
 * Marche avec tous les moteurs de Playwright. Chaque fonction rend la liste de ses défauts (chaînes), vide si tout va.
 */

/** Une leçon pilote de la première à la dernière étape. `aChaque(page, etape)` : une mesure par étape, une fois. */
export async function jouerLecon(page, { aChaque } = {}) {
  const defauts = [];
  await page.waitForFunction(() => /étape \d+ \//.test(document.querySelector("#count")?.textContent || ""), null, { timeout: 20000 });
  const total = Number((await page.textContent("#count")).match(/\/ (\d+)/)[1]);
  // Une séance peut reprendre au milieu : on repart du début.
  const vues = new Set();
  for (let garde = 0; garde < total * 40; garde++) {
    const e = await page.evaluate(() => {
      const nx = document.querySelector("#next");
      const L = document.querySelector("[data-pilote]").__lecon;
      const i = Number(document.querySelector("#count").textContent.match(/étape (\d+)/)[1]);
      const P = L?.STEPS[i - 1].pari;
      const libres = [...document.querySelectorAll("#body .opt:not([disabled])")].map((b) => +b.dataset.j);
      return {
        i, dis: nx.disabled, lab: nx.textContent.trim(), cachees: document.querySelectorAll("#body .say.later").length,
        repondu: !!document.querySelector("#body .opt.sel, #body .opt.ok, #body .opt.ko"),
        choix: libres.find((k) => P?.opts[k]?.ok) ?? libres[0],
        gestes: document.querySelectorAll("#body .ctl-btn:not([disabled])").length,
        katex: document.querySelectorAll("#body .katex-error").length,
      };
    });
    if (e.dis) {
      // Une animation peut éteindre le bouton entre la lecture et l'appui : on relit et on recommence.
      const appuyer = (s) => page.click(s, { timeout: 1500 }).catch(() => {});
      if (e.choix !== undefined && (!e.repondu || e.lab.startsWith("Essaie"))) await appuyer(`#body .opt[data-j="${e.choix}"]`);
      else if (e.gestes) await appuyer("#body .ctl-btn:not([disabled])");
      else {
        await page.waitForTimeout(400);
        if (await page.evaluate((i) => document.querySelector("#next").disabled && document.querySelector("#count").textContent.includes(`étape ${i} `) && !document.querySelector("#body .ctl-btn:not([disabled]), #body .opt:not([disabled])"), e.i)) {
          defauts.push(`étape ${e.i} : « Suivant » bloqué sans geste possible`);
          break;
        }
      }
      continue;
    }
    if (!vues.has(e.i)) {
      vues.add(e.i);
      if (e.katex) defauts.push(`étape ${e.i} : ${e.katex} formule(s) non rendue(s)`);
      if (aChaque) for (const d of (await aChaque(page, e.i)) || []) defauts.push(`étape ${e.i} : ${d}`);
    }
    if (e.lab.startsWith("Recommencer")) break;
    await page.click("#next");
    await page.waitForTimeout(30);
  }
  if (vues.size !== total) defauts.push(`${vues.size} étape(s) jouée(s) sur ${total}`);
  return { defauts, etapes: vues.size };
}

/** Le premier exercice d'une page d'exercices : chaque question reçoit une réponse, la correction se déroule. */
export async function jouerExercice(page) {
  const defauts = [];
  await page.waitForSelector(".exos-q", { timeout: 20000 });
  const n = await page.$$eval(".exos-questions > li", (l) => l.length);
  for (let j = 1; j <= n; j++) {
    const li = `.exos-questions > li:nth-child(${j})`;
    if (await page.$(`${li} .exos-opt input`)) await page.check(`${li} .exos-opt input`);
    else await page.fill(`${li} input[type=text]`, "123456,789");
    await page.click(`${li} .exos-q-actions button:first-child`);
    if (!(await page.$eval(`${li} .exos-retour`, (e) => e.textContent.trim()).catch(() => ""))) defauts.push(`question ${j} : aucun retour après une réponse`);
  }
  for (let g = 0; g < 20 && (await page.$(".exos-correction button")); g++) await page.click(".exos-correction button");
  if (await page.$(".exos .katex-error")) defauts.push("formule non rendue");
  return { defauts, etapes: n };
}

/** Une épreuve : commencer, terminer, lire la correction. */
export async function jouerEpreuve(page) {
  const defauts = [];
  await page.click("button:has-text(\"Commencer l’épreuve\")", { timeout: 20000 });
  await page.waitForSelector("button:has-text(\"Terminer l’épreuve\")", { timeout: 20000 });
  if (!(await page.$(".katex, figure, main p"))) defauts.push("le sujet ne s'affiche pas");
  await page.click("button:has-text(\"Terminer l’épreuve\")");
  await page.waitForSelector("[data-note-indicative]", { timeout: 30000 })
    .catch(() => defauts.push("« Terminer » n'ouvre pas la correction"));
  if (await page.$(".katex-error")) defauts.push("formule non rendue");
  return { defauts, etapes: 1 };
}
