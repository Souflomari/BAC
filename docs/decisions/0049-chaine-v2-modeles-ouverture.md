# ADR 0049 — Chaîne de production v2, répartition des modèles, ouverture discrète

Date : 2026-12-03. Suite de l'[audit du 3 décembre](../audits/2026-12-03-audit-processus.md). Les points 1, 5 et 7
sont des réponses du propriétaire ; il a délégué la conception du reste, avec une boussole : **le plus
d'efficacité possible, sans rien céder sur la qualité**.

## Décision

1. **Ouverture discrète vers le 20 décembre** à dix ou vingt élèves, sans compte, sur le palier 1 (les 14
   leçons existantes, le RLC libre, la génétique humaine avec l'hérédité liée au sexe). Les notions à
   l'ancien format restent visibles, en secours, pour les chapitres sans leçon nouvelle.
2. **Une leçon passe par une chaîne enregistrée**, la même pour toutes (`.claude/workflows/`) :
   `plan-lecon` (trois critiques indépendantes du plan, puis révision) et `lecon` (un seul auteur, mesures
   par code, relecture dans le navigateur, correction par un agent neuf, vérification des étapes changées,
   deux tours au plus). Une leçon par exécution ; plusieurs leçons en parallèle, jamais deux agents sur la
   même leçon.
3. **Le savoir du métier vit dans des skills** (`.claude/skills/lecon-pilote`,
   `.claude/skills/relecture-navigateur`), préchargés par les agents, et non dans les consignes.
4. **Répartition des modèles.** Fable décide et conçoit ; Opus planifie et relit ; Sonnet écrit et
   corrige ; Haiku joue le candidat aveugle. **Auteur et relecteur ne sont jamais de la même famille quand
   c'est possible.**
5. **Les modèles de Google servent là où une autre famille corrige nos faiblesses**, par l'API, depuis les
   scripts du dépôt :
   - le **solveur indépendant** : chaque question de leçon et chaque tirage d'exercice est résolu sans
     connaître notre réponse ; un désaccord désigne une clé fausse ou une question ambiguë (c'est notre
     seul contrôle externe de l'exactitude) ;
   - la **critique du plan** et un **second avis sur le texte** d'une leçon ;
   - la **relecture du mouvement sur vidéo** (à construire) : c'est la seule famille qui lit une animation
     filmée à cadence élevée ;
   - **Antigravity avec Neon** garde un rôle : écrire de premières versions en longs lots sur le quota de
     l'abonnement, relues ici par Opus. Les corrections et les plans ne passent plus par lui.
   Chaque exécution a un plafond de dépense. État au 3 décembre : la clé présente dans l'environnement est
   sur l'offre gratuite, où Neon et Carbon ont un quota nul ; ils demandent que la facturation soit activée.
6. **Deux réglages du projet** (`.claude/settings.json`) : les copies de travail des agents partent du
   commit courant et empruntent les dépendances ; `git push` est refusé tant que `scripts/verif-commit.sh`
   n'a pas réussi sur le commit de tête (`scripts/garde-push.sh`).
7. **Aucun enseignant n'est disponible.** À sa place : les corrigés officiels comme vérité de terrain, le
   solveur indépendant, et les retours des premiers élèves. Les sept points non sourcés de la carte du
   premier semestre restent marqués « à vérifier » et l'ordre suivi est celui du programme officiel.

## Pourquoi

Chaque première version sort avec 6 à 14 défauts bloquants quel que soit l'auteur, et une réparation en
crée de nouveaux : relire davantage ne suffit pas. La chaîne déplace l'effort vers le plan (où une fuite
coûte une ligne à corriger), vers des mesures par code, et vers des regards qui ne partagent pas les angles
morts de l'auteur. Le modèle principal ne surveille plus rien : la chaîne est déterministe.

## Ce que cela ne change pas

La production reste décidée par un humain. La séance supervisée de production (synchronisation,
migrations 048 à 051, fusion) reste le chemin critique du lancement, et elle attend le propriétaire.
Aucun gain de la chaîne v2 n'est encore mesuré : les deux premières leçons qui y passent servent de mesure.
