/**
 * gemini-relecture — un second avis, d'une autre famille de modèles, sur une leçon ÉCRITE, sur le texte seulement.
 *
 *   node scripts/gemini-relecture.mjs <nom> [--modele m[,m2]] [--sortie dossier]
 *
 * Le modèle reçoit le code source de la leçon : son moteur (<nom>-moteur.js : étapes, textes, options, rétroactions), ses outils
 * (<nom>-outils.js : données et calculs) et ses scènes (<nom>-scenes-*.js : ce que l'écran affiche). Il applique la grille du skill
 * `.claude/skills/relecture-navigateur/SKILL.md` §2, points 1 (la réponse donnée avant la question), 2 (les options) et 4 (le fond).
 * Sortie au même format que la relecture dans le navigateur : Bloquant / À corriger / À discuter.
 * Il n'a VU NI l'écran NI le mouvement : le point 3 (mouvement) et le point 6 (téléphone) restent au relecteur dans le navigateur,
 * et une réponse « donnée à l'écran » ne se lit ici que si le code la dessine en toutes lettres.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { demander } from "./gemini.mjs";
import { SCHEMA_POINTS, markdownPoints, ecrire, echec } from "./lib/gemini-points.mjs";
import { PILOTE, RACINE } from "./lib/pilote-etapes.mjs";

const args = process.argv.slice(2);
const val = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const nom = args.find((a, i) => !a.startsWith("--") && !["--modele", "--sortie"].includes(args[i - 1]));
if (!nom || !existsSync(path.join(PILOTE, `${nom}-moteur.js`))) { console.error(`usage : node scripts/gemini-relecture.mjs <nom>   (moteur introuvable : ${nom || "?"}-moteur.js)`); process.exit(64); }

const fichiers = readdirSync(PILOTE)
  .filter((f) => f === `${nom}-moteur.js` || f === `${nom}-outils.js` || (f.startsWith(`${nom}-scenes-`) && f.endsWith(".js")))
  .sort((a, b) => (a.endsWith("moteur.js") ? -1 : b.endsWith("moteur.js") ? 1 : a.localeCompare(b)));

const SYSTEME = `Tu es un relecteur indépendant : professeur de lycée marocain (2ème Bac sciences, programme officiel en français) et expert des questions à choix multiple. On te donne le CODE SOURCE d'une leçon animée (un moteur d'étapes avec des questions à options, des fichiers d'outils avec les données et les calculs, des fichiers de scènes qui dessinent l'écran). Tu ne vois ni l'écran ni le mouvement : tu lis le texte. Grille, dans cet ordre :
1. LA RÉPONSE DONNÉE AVANT LA QUESTION : à l'écran (titre de partie, titre et sous-titre de scène, légende, valeur affichée, figure : seulement ce que le code écrit en toutes lettres) ou par l'étape précédente (texte, suite, rétroactions, révélation).
2. LES OPTIONS : bonne réponse seule chiffrée, la plus longue, seule justifiée ; leurre qui s'annonce, que l'écran contredit, ou qui n'attrape aucune erreur réelle d'élève.
4. LE FOND : erreur de science ou de notation ; un geste enseigné ici et compté faux ailleurs ; un nombre qui diffère entre le texte et la figure ou les outils. REFAIS les calculs des étapes à question avec les données des outils.
Les étapes sont des objets {cle, beat, scene, text, verifie|pari:{opts:[{t, ok, fb}]}}. Les nombres affichés viennent souvent de variables des outils : calcule-les. Chaque point cite la clé de l'étape, le fichier et la phrase ou la ligne qui le prouve, et la correction EN UNE PHRASE. Niveaux : « Bloquant » = faux, ou réponse donnée ; « À corriger » ; « À discuter ». Pas de compliment ; si tu ne peux pas citer le code, ne signale pas. Dans « non_verifie » : dis ce que le texte seul ne permet pas de juger, en commençant par « l'écran et le mouvement n'ont pas été vus ».`;

const parties = fichiers.map((f) => `===== ${f} =====\n${readFileSync(path.join(PILOTE, f), "utf8")}`);

try {
  const rep = await demander({ script: "gemini-relecture", systeme: SYSTEME, parties: [`Leçon « ${nom} » : ${fichiers.length} fichiers.`, ...parties], schema: SCHEMA_POINTS, temperature: 0.2 });
  const md = markdownPoints({
    titre: `Second avis sur la leçon « ${nom} » (Gemini, texte seulement)`,
    intro: `Fichiers lus : ${fichiers.join(", ")} · modèle ${rep.modele} · ${(rep.usage.duree_ms / 1000).toFixed(0)} s. Grille : relecture-navigateur §2, points 1, 2 et 4.`,
    avertissement: "L'écran et le mouvement n'ont pas été vus (points 3 et 6 de la grille non couverts). Un point n'est pas une preuve : chaque « Bloquant » se vérifie dans le code et dans le navigateur avant d'être suivi.",
    rep,
  });
  const base = ecrire(val("--sortie"), `relecture-${nom}`, md, { pilote: nom, fichiers, modele: rep.modele, usage: rep.usage, ...rep.json });
  console.log(md);
  console.error(`[relecture] rapport : ${base}.md et .json`);
} catch (e) {
  process.exit(echec(e));
}
