# AGENTS.md — règles pour tout agent qui travaille dans ce dépôt (Antigravity, Gemini, autre)

> Lu automatiquement par Antigravity. Les règles de Claude sont dans [`.claude/CLAUDE.md`](.claude/CLAUDE.md) :
> elles valent pour toi aussi (production décidée par un humain, jamais de travail sur `main`).
> Les rôles sont partagés : chaque fichier de [`.claude/agents/`](.claude/agents/) est une consigne en
> texte ; quand un flux de travail te donne un rôle, lis ce fichier et tiens-le.

## Le projet, en trois lignes

Préparation au bac marocain (2ème Bac, en français). Le but : un tuteur patient et exact, qui mène un
élève en difficulté jusqu'à la réussite. La vision : [`docs/product/VISION.md`](docs/product/VISION.md).
L'état courant et le périmètre du lancement : [`docs/ETAT.md`](docs/ETAT.md).

## Ce que tu ne fais jamais

- Toucher à `main`, fusionner une PR, pousser en production, écrire une migration.
- Modifier `web/src/components/pilote/noyau.js` (le lecteur), ni `web/src/lib/tokens.ts`.
- Importer une scène d'une leçon dans une autre : on copie et on adapte.
- Écrire un nombre à la main dans un texte de leçon : il vient du fichier d'outils de la leçon.
- Afficher comme un fait ce qu'un plan marque « à vérifier ».
- Citer comme chemin un fichier qui n'existe pas.
- Nommer un modèle d'IA dans le code, un commit, une PR ou un document.

## Le geste de travail

1. Une branche `antigravity/<nom>` par chantier, créée depuis `claude/vibrant-fermi-v1lxj5`.
2. Une PR **brouillon** vers `claude/vibrant-fermi-v1lxj5`. Jamais vers `main`.
3. Avant de pousser, depuis `web/` : `npx next build`, `npx tsc --noEmit`,
   `node scripts/pilotes-regles.mjs --porte`, `node scripts/pilotes-exercices.mjs --porte`,
   `node scripts/pilotes-fuites.mjs --porte --detail`,
   `node scripts/token-gate.mjs`, `node scripts/contrast-gate.mjs`,
   `node scripts/syntaxe-vieux-moteurs.mjs` (« lookbehind dans src/ » reste à 0) ; à la racine :
   `scripts/verif-commit.sh` et `node web/scripts/liens-fichiers.mjs --porte`. Un contrôle rouge ne se pousse pas.
4. Tu termines par : ce qui est fait, ce que tu n'as pas pu vérifier, ce qui reste.

## La règle qui coûte le plus cher quand on l'oublie

**La réponse ne se lit nulle part avant la question.** Aucun contrôle automatique ne le voit ; trois
leçons de suite sont sorties avec 7, 9 et 8 défauts de ce type malgré tous les contrôles verts. La
grille est dans [`docs/revue-externe/rapports/16-relectures-pedagogiques.md`](docs/revue-externe/rapports/16-relectures-pedagogiques.md).
Pour chaque étape à question : rien à l'écran (titre de partie, titre et sous-titre de scène, légende,
lecture, figure) ni dans l'étape précédente (texte, note, rétroactions) ne donne la réponse ; les options
ont la même forme ; aucun leurre n'annonce sa propre erreur ; une leçon n'enseigne pas un geste qu'elle
compte faux ailleurs.

`node scripts/pilotes-fuites.mjs --detail` cherche une partie de ces défauts dans le texte des étapes
(option seule chiffrée, plus longue, seule justifiée ; leurre qui s'annonce ; question oui/non ; réponse
écrite à l'étape précédente). **Une leçon neuve part d'un plafond de 0** dans
`web/scripts/pilotes-fuites.plafonds.json` : chaque signalement se corrige, ou se justifie en une phrase
dans la PR avant de relever le plafond. Le script ne voit pas ce que la scène dessine.

**Une leçon n'est jamais « finie » par celui qui l'a écrite.** Elle passe par
[`.agents/workflows/relire-lecon.md`](.agents/workflows/relire-lecon.md), dans une conversation neuve,
puis par [`.agents/workflows/corriger-lecon.md`](.agents/workflows/corriger-lecon.md).

## Un second avis d'une autre famille de modèles (Gemini, par API)

Des relecteurs de la même famille partagent leurs angles morts, et personne d'extérieur ne vérifie qu'une bonne
réponse est la bonne. Trois scripts (sur le module `web/scripts/gemini.mjs`), depuis `web/`, avec `GEMINI_API_KEY` dans l'environnement (jamais dans un fichier) :

```
node scripts/gemini-cle.mjs --pilote <nom> [--exercices 3] [--modele m]   # un modèle RÉSOUT nos questions sans voir la clé
node scripts/gemini-plan.mjs docs/refonte/specs/<nom>.md                  # critique du plan, avant l'écriture
node scripts/gemini-relecture.mjs <nom>                                   # second avis sur la leçon écrite (texte seulement)
```

- **Un désaccord n'est pas une preuve.** Le rapport (`web/.gemini-rapports/`, non suivi) liste les désaccords d'abord ; chacun se
  vérifie à la main (calcul refait) : la clé peut avoir tort, le modèle aussi, ou la question être ambiguë. Le modèle ne voit
  ni les scènes, ni les figures, ni le mouvement : une question qui en dépend sort « ambiguë ». Aucun point signalé n'est un feu vert.
- **Plafond de dépense par exécution** : `GEMINI_BUDGET_USD` (défaut 2 $). L'exécution s'arrête et le dit. Chaque appel est inscrit dans
  `web/scripts/.gemini-journal.jsonl` (jetons, coût estimé d'après `web/scripts/gemini-prix.json`, prix rapportés à revérifier).
- **Chaîne de modèles** `gemini-4-neon → gemini-4-hydrogen → gemini-3.8-flash` (`--modele a,b` ou `GEMINI_MODELE`). Un « quota gratuit à
  zéro » ou « épuisé pour le jour » (offre gratuite) passe tout de suite au suivant ; une surcharge (503) est réessayée à intervalles.
  Pour une vraie vérification, la facturation du projet doit être activée : l'offre gratuite ne donne pas Neon, et ~20 requêtes par jour sur Hydrogen.

## Les flux de travail

| Flux | Pour |
|---|---|
| [`ecrire-lecon`](.agents/workflows/ecrire-lecon.md) | écrire une leçon à partir de son plan de `docs/refonte/specs/` |
| [`relire-lecon`](.agents/workflows/relire-lecon.md) | relire une leçon livrée, sans la modifier |
| [`corriger-lecon`](.agents/workflows/corriger-lecon.md) | corriger une leçon d'après sa relecture |
| [`planifier-lecon`](.agents/workflows/planifier-lecon.md) | écrire le plan d'une leçon (format allégé) |
| [`lot`](.agents/workflows/lot.md) | traiter d'affilée, sans s'arrêter, les lignes de la file [`docs/revue-externe/FILE-ANTIGRAVITY.md`](docs/revue-externe/FILE-ANTIGRAVITY.md) |
