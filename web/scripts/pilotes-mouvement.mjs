/**
 * pilotes-mouvement — chaque leçon pilote parcourue EN MOUVEMENT RÉEL, comme un élève la voit : aucune erreur
 * de page, aucun blocage.
 *
 *   node scripts/pilotes-mouvement.mjs [--pilote nom[,nom…]] [--lot 1/3] [--porte] [--parallele 4] [--presse]
 *        [--base http://localhost:3333]   (sans --base : lance `next start` sur le build, port --port, défaut 3949)
 *
 * POURQUOI. `pilotes-parcours` et `pilotes-fuites-ecran` tournent en mouvement réduit : chaque animation saute à
 * sa dernière image. Un calcul qui passe par NaN en chemin, une animation qui écrit dans un élément que l'étape
 * suivante a retiré, ne se voyaient donc jamais en CI (audit du 22 décembre 2026 : logarithme, exponentielle,
 * primitives, mouvement plan). L'horloge est virtuelle : toutes les images sont calculées, toujours les mêmes
 * (lib/pilotes-ecran.mjs). --presse : à la vitesse réelle, « Suivant » cliqué dès qu'il s'allume, donc souvent
 * pendant une animation ; plus lent, et pas identique d'une fois à l'autre (hebdo.yml). Chaque erreur est rendue avec la clé de l'étape où elle survient.
 *
 * Sous l'horloge virtuelle, il relève aussi les textes de la scène image par image : une réponse qui passe à l'écran
 * juste avant sa question, puis disparaît, est un défaut (`eclairs`, lib/fuites-ecran-analyse.mjs).
 */
import { eclairs } from "./lib/fuites-ecran-analyse.mjs";
import { PILOTES, duLot, lancerNavigateur, lireEcran, obtenirServeur, optionArg, ouvrirLecon, parcourir } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const SEULS = optionArg(args, "--pilote", null)?.split(",") ?? null;
for (const n of SEULS || []) if (!PILOTES.includes(n)) { console.error(`pilotes-mouvement : leçon inconnue « ${n} »`); process.exit(2); }
const lecons = duLot(PILOTES.filter((p) => !SEULS || SEULS.includes(p)), optionArg(args, "--lot", null));
const PRESSE = args.includes("--presse");
const t0 = Date.now();
const serveur = await obtenirServeur(optionArg(args, "--base", null), Number(optionArg(args, "--port", "3949")));
const navigateur = await lancerNavigateur();

async function jouer(nom) {
  const debut = Date.now();
  const page = await ouvrirLecon(navigateur, serveur.base, nom, { mouvement: "no-preference", horloge: PRESSE ? "reelle" : "virtuelle", releve: !PRESSE });
  const defauts = new Map();
  let cle = "chargement";
  const relever = () => { for (const m of page.erreurs.splice(0)) { const l = `${cle} : ${m.split("\n")[0].slice(0, 200)}`; defauts.set(l, (defauts.get(l) || 0) + 1); } };
  let vuAvant = [];
  const { total, blocages } = await parcourir(page, {
    mouvement: true,
    ...(PRESSE ? {} : {
      avant: async (ctx) => {
        const e = await lireEcran(page);
        const { textes, justes } = await page.evaluate((i) => {
          const P = document.querySelector("[data-pilote]").__lecon.STEPS[i].pari;
          return { textes: [...window.__vus.textes], justes: P ? P.opts.map((o) => !!(o.ok || o.vrai)) : [] };
        }, ctx.i - 1);
        for (const m of eclairs({ textes, restent: [...e.scene, ...vuAvant], options: e.options.map((o) => ({ t: o.t, ok: justes[o.j] })) })) defauts.set(`${ctx.cle} : ${m}`, 1);
      },
      fin: async () => { vuAvant = (await lireEcran(page)).scene; },
    }),
    entree: async (ctx) => { relever(); cle = ctx.cle; },
  });
  relever();
  await page.close();
  return { nom, debut, total, defauts: [...defauts].map(([l, n]) => (n > 1 ? `${l} (×${n})` : l)), blocages };
}

let n = 0;
/** Une leçon finie s'affiche tout de suite : un lot coupé dit au moins jusqu'où il est allé. */
const rendre = (r) => {
  resultats.push(r);
  const l = [...r.defauts, ...r.blocages];
  n += l.length;
  console.log(`${l.length ? "✗" : "✓"} ${r.nom} : ${r.total} étapes, ${l.length} défaut(s), ${Math.round((Date.now() - r.debut) / 1000)} s`);
  for (const x of l) console.log(`    ✗ ${x}`);
};
const resultats = [], file = [...lecons], aRejouer = [];
await Promise.all(Array.from({ length: Math.min(Number(optionArg(args, "--parallele", "4")), file.length) }, async () => {
  while (file.length) {
    const nom = file.shift();
    try { rendre(await jouer(nom)); } catch (e) { aRejouer.push([nom, String(e.message).split("\n")[0]]); }
  }
}));
// un parcours coupé par une machine chargée est rejoué une fois, seul (même règle que pilotes-fuites-ecran)
for (const [nom, premier] of aRejouer) {
  try { rendre(await jouer(nom)); } catch (e) { rendre({ nom, debut: Date.now(), total: 0, defauts: [], blocages: [`le parcours a échoué deux fois : ${premier} ; puis ${String(e.message).split("\n")[0]}`] }); }
}
await navigateur.close();
serveur.arreter();

console.log(`pilotes-mouvement : ${n} défaut(s) sur ${resultats.length} leçon(s), ${Math.round((Date.now() - t0) / 1000)} s`);
process.exit(args.includes("--porte") && n ? 1 : 0);
