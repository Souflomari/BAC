/**
 * pilotes-couverts — sur grand écran, l'étiquette de l'étape (#plaque) ou le bouton « Rejouer l'étape » couvre-t-il un texte de la scène ?
 *
 *   node scripts/pilotes-couverts.mjs --base http://127.0.0.1:3981 [--pilote nom[,nom…]] [--lot 1/3] [--porte]
 *
 * POURQUOI. Ces deux éléments sont posés par-dessus la figure. Un titre long ou un bilan de sept lignes passe dessous. La
 * relecture de `rotation` par l'autre famille de modèles l'a vu (26 décembre 2026) ; aucun contrôle ne le voyait, et treize
 * leçons étaient touchées. Au téléphone, les deux sont hors de la figure : rien à mesurer.
 *
 * COMMENT. Chaque étape est ouverte à 1280 × 800, animations réduites, et l'on compare les boîtes. Ce que montre une réponse
 * n'est pas mesuré.
 */
import { PILOTES, duLot, lancerNavigateur, obtenirServeur, optionArg, ouvrirLecon } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2), SEULS = optionArg(args, "--pilote", null)?.split(",") ?? null;
for (const n of SEULS || []) if (!PILOTES.includes(n)) { console.error(`pilotes-couverts : leçon inconnue « ${n} »`); process.exit(2); }
const lecons = duLot(PILOTES, optionArg(args, "--lot", null)).filter((p) => !SEULS || SEULS.includes(p));

/** Dans la page : les textes visibles de la scène que l'étiquette ou le bouton recouvre d'au moins 3 × 4 px. */
function couverts() {
  const vu = (e) => { for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === "none" || c.visibility === "hidden" || Number(c.opacity) < 0.3) return false; } return true; };
  const R = new Set();
  for (const id of ["plaque", "rejouer"]) {
    const e = document.getElementById(id), a = e?.getBoundingClientRect();
    if (!e || !a.width || !e.textContent.trim() || !vu(e)) continue;
    for (const t of document.querySelectorAll("[data-pilote-scene] text")) {
      const b = t.getBoundingClientRect(), x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (x > 3 && y > 4 && t.textContent.trim() && vu(t)) R.add(`« ${e.textContent.trim()} » couvre « ${t.textContent.slice(0, 50)} » (${Math.round(x)} × ${Math.round(y)} px)`);
    }
  }
  return [...R];
}

const t0 = Date.now(), serveur = await obtenirServeur(optionArg(args, "--base", null)), navigateur = await lancerNavigateur();
const defauts = [], file = [...lecons];
let etapes = 0;
await Promise.all(Array.from({ length: Math.min(Number(optionArg(args, "--parallele", "4")), file.length) }, async () => {
  while (file.length) {
    const nom = file.shift();
    let page;
    try {
      page = await ouvrirLecon(navigateur, serveur.base, nom);
      const cles = await page.evaluate(() => document.querySelector("[data-pilote]").__lecon.STEPS.map((s) => s.cle));
      for (const cle of cles) {
        await page.evaluate((h) => { location.hash = h; }, cle);
        await page.waitForTimeout(cle === cles.at(-1) ? 1500 : 500);   // l'étiquette met 0,4 s à paraître
        for (const d of await page.evaluate(couverts)) defauts.push(`${nom}/${cle} : ${d}`);
        etapes++;
      }
    } catch (e) {
      defauts.push(`${nom} : non mesurée (${String(e.message).split("\n")[0]})`);
    } finally {
      await page?.close();
    }
  }
}));
await navigateur.close();
serveur.arreter();
for (const d of defauts.sort()) console.log(`  ✗ ${d}`);
console.log(`pilotes-couverts : ${lecons.length} leçon(s), ${etapes} étape(s), ${defauts.length} texte(s) couvert(s), ${Math.round((Date.now() - t0) / 1000)} s`);
process.exit(args.includes("--porte") && defauts.length ? 1 : 0);
