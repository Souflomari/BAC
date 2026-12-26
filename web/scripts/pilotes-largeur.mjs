/**
 * pilotes-largeur.mjs — une leçon ne dépasse jamais la largeur d'un petit téléphone.
 *
 *   node scripts/pilotes-largeur.mjs --porte [--base http://127.0.0.1:3981] [--pilote nom[,nom…]]
 *
 * Sur un vrai téléphone, une page trop large ne défile pas : le navigateur l'élargit et rapetisse tout. `innerWidth` grandit
 * avec elle, donc `scrollWidth > innerWidth` ne voit rien. On compare ici à la largeur de l'appareil. Trouvé le 25 décembre :
 * la barre des parties élargissait à 360 px les leçons de douze parties et plus.
 */
import { PILOTES, lancerNavigateur, obtenirServeur, optionArg } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const seuls = optionArg(args, "--pilote", null)?.split(",");
const file = PILOTES.filter((p) => !seuls || seuls.includes(p)), total = file.length;
const { base, arreter } = await obtenirServeur(optionArg(args, "--base", null), 3951);
const nav = await lancerNavigateur();
let defauts = 0;
await Promise.all([1, 2, 3, 4].map(async () => {
  const page = await (await nav.newContext({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true })).newPage();
  for (let nom; (nom = file.shift()); )
    for (const largeur of [360, 320]) {
      await page.setViewportSize({ width: largeur, height: 800 });
      await page.goto(`${base}/pilote/${nom}`, { waitUntil: "load" });
      await page.waitForFunction(() => /étape \d/.test(document.querySelector("#count")?.textContent ?? ""), null, { timeout: 30000 });
      const { page: l, barre } = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth,
        barre: Math.round([...document.querySelectorAll(".beat")].at(-1).getBoundingClientRect().right),
      }));
      if (l > largeur || barre > largeur) { defauts++; console.log(`  ✗ ${nom} à ${largeur} px : page ${l} px, barre des parties jusqu'à ${barre} px`); }
    }
}));
await nav.close();
arreter();
console.log(`pilotes-largeur : ${total} leçon(s) à 360 et 320 px, ${defauts} défaut(s) ${defauts ? "✗" : "✓"}`);
process.exit(defauts && args.includes("--porte") ? 1 : 0);
