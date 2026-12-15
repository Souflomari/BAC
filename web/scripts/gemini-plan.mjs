/**
 * gemini-plan — la critique d'un plan de leçon AVANT l'écriture, par un modèle d'une autre famille.
 *
 *   node scripts/gemini-plan.mjs docs/refonte/specs/<nom>.md [--modele m[,m2]] [--sortie dossier]
 *
 * C'est l'endroit le moins cher pour tuer une fuite (docs/audits/2026-12-03-audit-processus.md §9, étape 2). Le modèle reçoit :
 * le skill lecon-pilote (les défauts qui reviennent), les règles du format (docs/refonte/07-regles-du-format.md), les capacités
 * officielles que le plan cite (docs/referentiel/*.yaml, mot pour mot) et le plan. Il juge, pour chaque question prévue :
 * la réponse sera-t-elle lisible à l'écran ou donnée par l'étape précédente ? les trois options auront-elles la même forme ?
 * l'ordre construit-il chaque notion avant de l'utiliser ? y a-t-il une erreur de science ? y a-t-il du hors-programme ?
 * Sortie : Bloquant / À corriger / À discuter. Un point n'est pas une preuve : le rapport demande la vérification.
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { demander } from "./gemini.mjs";
import { SCHEMA_POINTS, markdownPoints, ecrire, echec } from "./lib/gemini-points.mjs";
import { RACINE } from "./lib/pilote-etapes.mjs";

const args = process.argv.slice(2);
const val = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const fichiers = args.filter((a, i) => !a.startsWith("--") && !["--modele", "--sortie"].includes(args[i - 1]));
if (!fichiers.length) { console.error("usage : node scripts/gemini-plan.mjs docs/refonte/specs/<nom>.md"); process.exit(64); }
const cherche = (f) => [path.resolve(f), path.join(RACINE, f)].find(existsSync);
const planChemin = cherche(fichiers[0]);
if (!planChemin) { console.error(`plan introuvable : ${fichiers[0]}`); process.exit(66); }
const plan = readFileSync(planChemin, "utf8");

/** Les capacités du référentiel que le plan cite : « pc-pc 1.3.2.5 », ou « 1.3.2.5 » avec le cadre nommé quelque part dans le plan. */
function capacites(texte) {
  const REF = path.join(RACINE, "docs/referentiel");
  const docs = readdirSync(REF).filter((f) => f.endsWith(".yaml") && f !== "examen.yaml").map((f) => f.replace(/\.yaml$/, ""));
  const nommes = docs.filter((d) => new RegExp(`(^|[^\\w-])${d}(?![\\w-])`).test(texte));
  const ids = new Set(texte.match(/\b\d+(?:\.\d+){2,3}\b/g) || []);
  const trouvees = [];
  for (const d of nommes.length ? nommes : docs) {
    const marcher = (n) => {
      if (Array.isArray(n)) return n.forEach(marcher);
      if (n && typeof n === "object") {
        if (n.id && n.libelle && ids.has(String(n.id))) trouvees.push(`${d} ${n.id} — ${String(n.libelle).replace(/\s+/g, " ")}`);
        Object.values(n).forEach(marcher);
      }
    };
    marcher(yaml.load(readFileSync(path.join(REF, `${d}.yaml`), "utf8")));
  }
  return { docs: nommes, lignes: trouvees };
}
const cap = capacites(plan);

const SYSTEME = `Tu es un relecteur pédagogique indépendant : professeur de lycée marocain (2ème Bac sciences, programme officiel en français) et concepteur de questions à choix multiple. Tu critiques le PLAN d'une leçon animée AVANT qu'elle soit écrite. Les leçons sont des suites d'étapes (~50) : texte, scène animée, question à trois options. La grille, dans cet ordre :
1. Pour CHAQUE question prévue : la bonne réponse sera-t-elle LISIBLE à l'écran avant qu'on ait répondu (titre, sous-titre, légende, valeur affichée, figure) ou DONNÉE par l'étape précédente (texte, suite, rétroactions, révélation) ? Cite l'étape du plan et ce qui la donne.
2. Les trois options auront-elles la même forme (longueur, chiffrage, justification, précision) ? Un leurre s'annonce-t-il, ou n'attrape-t-il aucune erreur réelle d'élève ?
3. L'ordre construit-il chaque notion AVANT de l'utiliser ? Cite la notion et l'étape qui l'emploie trop tôt.
4. Erreurs de science, de notation ou de calcul : refais les calculs que le plan donne, et dis lesquels tu as refaits.
5. Ce qui sort du programme officiel (compare aux capacités fournies) ; capacités officielles non couvertes.
Règles du rapport : « Bloquant » = faux, ou réponse donnée avant la question, ou notion employée avant d'être construite ; « À corriger » = défaut réel mais non faux ; « À discuter » = question de choix pédagogique. Chaque point cite l'étape du plan, la phrase précise du plan qui le prouve, et la correction EN UNE PHRASE. Pas de compliment, pas de point flou : si tu ne peux pas citer le plan, ne le signale pas. Dis dans « non_verifie » ce que ce texte ne permet pas de juger (l'écran réel, les animations).`;

const parties = [
  `# Défauts qui reviennent (skill lecon-pilote)\n\n${readFileSync(path.join(RACINE, ".claude/skills/lecon-pilote/SKILL.md"), "utf8")}`,
  `# Règles du format de leçon (docs/refonte/07-regles-du-format.md)\n\n${readFileSync(path.join(RACINE, "docs/refonte/07-regles-du-format.md"), "utf8")}`,
  `# Capacités officielles citées par le plan (docs/referentiel/, mot pour mot)\n\n${cap.lignes.length ? cap.lignes.join("\n") : "(le plan ne cite aucun identifiant du référentiel que le script ait retrouvé)"}`,
  `# Le plan à critiquer (${path.relative(RACINE, planChemin)})\n\n${plan}`,
];

try {
  const rep = await demander({ script: "gemini-plan", systeme: SYSTEME, parties, schema: SCHEMA_POINTS, temperature: 0.2 });
  const nom = path.basename(planChemin, ".md");
  const md = markdownPoints({
    titre: `Second avis sur le plan « ${nom} » (Gemini, avant écriture)`,
    intro: `Plan : ${path.relative(RACINE, planChemin)} · modèle ${rep.modele} · ${(rep.usage.duree_ms / 1000).toFixed(0)} s · capacités retrouvées dans le référentiel : ${cap.lignes.length}.`,
    avertissement: "Un point n'est pas une preuve : chaque « Bloquant » demande une vérification contre le plan et contre le programme avant d'être suivi. Le modèle n'a lu que le texte : ni l'écran ni le mouvement.",
    rep,
  });
  const base = ecrire(val("--sortie"), `plan-${nom}`, md, { plan: path.relative(RACINE, planChemin), modele: rep.modele, usage: rep.usage, capacites: cap, ...rep.json });
  console.log(md);
  console.error(`[plan] rapport : ${base}.md et .json`);
} catch (e) {
  process.exit(echec(e));
}
