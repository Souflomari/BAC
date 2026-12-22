/**
 * pilotes-fuites-ecran — la réponse lisible avant la question, lue dans l'ÉCRAN RENDU.
 *
 *   node scripts/pilotes-fuites-ecran.mjs [--pilote nom[,nom…]] [--detail] [--porte]
 *        [--base http://localhost:3333]   (sans --base : lance `next start` sur le build, port --port, défaut 3947)
 *        [--parallele 4] [--json fichier] [--lot 1/3]
 *
 * Complète pilotes-fuites.mjs, qui lit le code du moteur et ne voit pas ce que la scène dessine. Ici on
 * parcourt la leçon dans un vrai navigateur (mouvement réduit : l'état d'arrivée de chaque animation) et,
 * pour chaque question, AVANT la réponse, on compare le texte visible HORS OPTIONS (tous les <text> SVG de
 * la scène, l'étiquette de scène, le titre de partie, le texte du panneau) à la bonne option :
 *   E1  un nombre distinctif de la bonne option (dans elle, dans aucun leurre) est écrit à l'écran ;
 *   E2  la bonne option entière, ou un segment de 12 caractères ou plus qui lui est propre, est écrit à l'écran ;
 *   E3  (information, hors porte) un leurre est éliminé par l'écran : son nombre distinctif n'y est écrit
 *       nulle part alors que ceux des autres options y sont.
 * Le but n'est pas zéro faux positif : c'est un tri. Un nombre qui est une donnée d'énoncé (« U = 12 V »
 * puis « I = 3 A ») se justifie en une phrase ; une valeur lue sur la figure, ou un résultat écrit dans
 * un sous-titre, se corrige.
 *
 * --porte : échoue si une leçon dépasse son plafond de E1 + E2 (pilotes-fuites-ecran.plafonds.json ;
 * cliquet : le compte ne peut que baisser ; leçon absente = plafond 0).
 */
import fs from "node:fs";
import path from "node:path";
import { PILOTES, WEB, duLot, lancerNavigateur, lireEcran, obtenirServeur, optionArg, ouvrirLecon, parcourir } from "./lib/pilotes-ecran.mjs";
import { analyserQuestion } from "./lib/fuites-ecran-analyse.mjs";

const args = process.argv.slice(2);
const PORTE = args.includes("--porte");
const DETAIL = args.includes("--detail");
const SEUL = optionArg(args, "--pilote", null);
const PARALLELE = Number(optionArg(args, "--parallele", "4"));
const JSON_SORTIE = optionArg(args, "--json", null);
const PLAFONDS = JSON.parse(fs.readFileSync(path.join(WEB, "scripts/pilotes-fuites-ecran.plafonds.json"), "utf8"));
const GRADUATION = /^[−–-]?\d+(?:[.,]\d+)?$/;
const SEULS = SEUL ? SEUL.split(",").map((s) => s.trim()).filter(Boolean) : null; // --pilote a,b : plusieurs leçons
for (const n of SEULS || []) if (!PILOTES.includes(n)) { console.error(`pilotes-fuites-ecran : leçon inconnue « ${n} »`); process.exit(2); }
const lecons = duLot(PILOTES.filter((p) => !SEULS || SEULS.includes(p)), optionArg(args, "--lot", null));

const t0 = Date.now();
const serveur = await obtenirServeur(optionArg(args, "--base", null), Number(optionArg(args, "--port", "3947")));
const navigateur = await lancerNavigateur();

async function analyserLecon(nom) {
  const page = await ouvrirLecon(navigateur, serveur.base, nom);
  const trouves = [];
  let questions = 0;
  const { total, blocages } = await parcourir(page, {
    avant: async (ctx) => {
      // l'état d'arrivée : deux lectures identiques à 100 ms d'intervalle (un fondu CSS en cours, ou une machine
      // chargée, ne doit pas faire lire un état intermédiaire)
      let e = await lireEcran(page);
      for (let k = 0; k < 8; k++) {
        await page.waitForTimeout(100);
        const f = await lireEcran(page);
        const stable = JSON.stringify([f.scene, f.panneau, f.plaque]) === JSON.stringify([e.scene, e.panneau, e.plaque]);
        e = f;
        if (stable) break;
      }
      if (!e.options.some((o) => o.ok)) return; // un pari : pas de bonne réponse
      questions++;
      const zones = [
        { nom: "scène", texte: [...e.scene.filter((x) => !GRADUATION.test(x)), e.plaque].filter(Boolean).join(" · ") },
        { nom: "graduations", texte: e.scene.filter((x) => GRADUATION.test(x)).join(" · ") },
        { nom: "titre de partie", texte: e.titrePartie.replace(/^\d+\s*[—-]\s*/, "") },
        { nom: "panneau", texte: e.panneau },
      ];
      for (const r of analyserQuestion({ zones, options: e.options.map((o) => ({ t: o.t, ok: !!o.ok })) })) {
        trouves.push({ ...r, cle: e.cle, i: ctx.i, ecran: DETAIL || JSON_SORTIE ? { scene: e.scene, plaque: e.plaque, titre: e.titrePartie, panneau: e.panneau, options: e.options } : undefined });
      }
    },
  });
  await page.close();
  return { nom, total, questions, trouves, blocages };
}

const resultats = [];
const file = [...lecons];
const aRejouer = [];
await Promise.all(
  Array.from({ length: Math.min(PARALLELE, file.length) }, async () => {
    while (file.length) {
      const nom = file.shift();
      try {
        resultats.push(await analyserLecon(nom));
      } catch (e) {
        aRejouer.push({ nom, premier: String(e.message).split("\n")[0] });
      }
    }
  }),
);
// Un parcours qui échoue pendant que d'autres leçons tournent à côté (un clic qui dépasse son délai sur une machine
// chargée : vu deux fois sur la méiose, le 5 décembre en local et le 6 en CI) est rejoué une fois, seul. Il doit alors
// passer en entier ; un second échec est un vrai blocage. La ligne de la leçon dit qu'elle a été rejouée.
for (const { nom, premier } of aRejouer) {
  try {
    resultats.push({ ...(await analyserLecon(nom)), rejoue: premier });
  } catch (e) {
    resultats.push({ nom, total: 0, questions: 0, trouves: [], blocages: [`le parcours a échoué deux fois : ${premier} ; puis, rejoué seul : ${String(e.message).split("\n")[0]}`] });
  }
}
await navigateur.close();
serveur.arreter();

resultats.sort((a, b) => lecons.indexOf(a.nom) - lecons.indexOf(b.nom));
let rouge = false;
let totalPorte = 0;
for (const r of resultats) {
  const porte = r.trouves.filter((t) => t.niveau === "porte");
  const infos = r.trouves.filter((t) => t.niveau === "info");
  const plafond = PLAFONDS[r.nom] ?? 0;
  const etat = porte.length > plafond ? "✗" : porte.length < plafond ? "↓" : "✓";
  if (porte.length > plafond || r.blocages.length) rouge = true;
  totalPorte += porte.length;
  const par = {};
  porte.forEach((t) => (par[t.code] = (par[t.code] || 0) + 1));
  console.log(
    `${etat} ${r.nom} : ${porte.length} signalement(s) (plafond ${plafond}) ${Object.entries(par).map(([k, v]) => `${k}×${v}`).join(" ")} · ${r.questions} question(s) lue(s) sur ${r.total} étapes${infos.length ? ` · info ×${infos.length}` : ""}`,
  );
  if (r.rejoue) console.log(`    · rejoué seul après un premier échec (${r.rejoue})`);
  for (const b of r.blocages) console.log(`    ✗ ${b}`);
  if (DETAIL || porte.length > plafond) porte.forEach((t) => console.log(`    ${t.code} ${t.cle} (étape ${t.i}) — ${t.msg}`));
  if (DETAIL) infos.forEach((t) => console.log(`    ${t.code} ${t.cle} (étape ${t.i}) · info — ${t.msg}`));
}
if (JSON_SORTIE) fs.writeFileSync(JSON_SORTIE, JSON.stringify(resultats, null, 1));
console.log(`pilotes-fuites-ecran : ${totalPorte} signalement(s) E1/E2 sur ${resultats.length} leçon(s), ${Math.round((Date.now() - t0) / 1000)} s`);
if (PORTE && rouge) {
  console.log("pilotes-fuites-ecran : une leçon dépasse son plafond ou son parcours est bloqué ✗ (corriger, ou justifier puis relever le plafond dans scripts/pilotes-fuites-ecran.plafonds.json)");
  process.exit(1);
}
process.exit(0);
