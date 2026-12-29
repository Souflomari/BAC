# ADR 0050 — Les postes de la chaîne : crédits de l'API, Antigravity sans présence, NotebookLM

Date : 2026-12-04. Décisions prises par délégation du propriétaire (« le dessin de la chaîne est à toi ;
efficacité maximale, qualité intacte »), révisables par lui. La marche à suivre est dans
[`docs/PIPELINE.md`](../PIPELINE.md).

## Décision

1. **Les crédits mensuels de l'API paient le travail de masse, pas les agents de Claude Code.** D'après la
   page du programme, ils couvrent l'API, le SDK d'agents et les agents hébergés, et ne couvrent pas Claude
   Code. Ils vont donc d'abord à deux outils par appels directs : un solveur indépendant sur les captures
   « avant » de chaque question, et la lecture citée des PDF officiels. Faire tourner relecteur et
   correcteur par le SDK d'agents reste un essai, à mesurer avant d'y compter.
2. **La clé ne porte jamais le nom `ANTHROPIC_API_KEY` dans un environnement où tourne Claude Code.** Elle
   s'appelle `BAC_CLE_API`, le propriétaire la saisit lui-même, le rechargement automatique reste coupé.
3. **Antigravity se pilote par sa file, pas par l'écran.** Le fichier de file est la télécommande : Claude y
   écrit les lots, Neon les lit à chaque lancement. Le lancement se fait à la main, par la ligne de commande
   `agy -p`, ou par une automatisation de l'application. Une session Claude reliée au poste du propriétaire
   peut lancer `agy` ; elle ne pilote pas la fenêtre.
4. **NotebookLM est le second lecteur des sources, côté propriétaire.** Trois carnets (maths,
   physique-chimie, SVT) avec les cadres et les sujets. Une session dans le nuage ne peut pas s'y connecter ;
   les questions partent du poste du propriétaire. Une réserve « à vérifier » ne se lève que sur une citation.
5. **Une nuit suit un ordre fixe** (fusionner le prêt, chaîne sur les plans approuvés, PR d'Antigravity,
   plans suivants, bilan), par unités qui se fusionnent seules.

## Pourquoi

L'usage de l'abonnement Claude est la ressource rare : le 3 décembre, le travail s'est arrêté faute d'usage,
pas faute de tâches. Trois autres ressources étaient inemployées : le quota de Neon, les crédits de l'API,
NotebookLM. Chacune reçoit le travail qu'elle fait sans cette session.

## Ce qui n'est pas vérifié

Rien de ce qui suit n'a tourné une fois : `agy -p` sur le poste du propriétaire (deux signalements publics
de blocage hors terminal), Neon dans une automatisation, Remote Control sur son système, la couverture du
SDK d'agents par les crédits, le coût réel d'un solveur par leçon.

## Ce que cela ne change pas

La production reste décidée par un humain. La relecture dans le navigateur reste chez Claude : le contrôle
des fuites à l'écran n'a retrouvé aucune des sept fuites connues sur lesquelles il a été étalonné.

## Complément du même jour : après l'audit contre l'état de l'art

[Audit du 4 décembre](../audits/2026-12-04-audit-chaine-sota.md). Trois décisions s'ajoutent.

6. **Un garde-fou par code ne se crée que pour une erreur déjà commise**, et il en existe désormais un pour
   chacune des nôtres : attribution des commits, pousse pendant la CI, plafond relevé, état perdu au résumé.
   Pas de mémoire d'agent, pas de hooks par agent, pas de règles par dossier tant qu'aucune erreur ne les demande.
7. **Le poste du propriétaire ne se relie pas à la séance, et la chaîne n'en dépend plus.** GitHub est le
   lien : la ligne « Lot courant » de la file commande Neon, un lanceur local (`scripts/neon.ps1`,
   `scripts/neon.sh`) le démarre quand la file a du travail. Le point 3 ci-dessus est remplacé sur ce point.
   Les flux d'Antigravity deviennent des skills (`.agents/skills/`), le dossier `workflows` étant déprécié.
8. **Les juges se mesurent avant qu'on leur confie un poste.** Un jeu d'étalonnage tiré de nos propres
   rapports (défauts connus, sur des commits connus) dira qui, de notre relecteur ou de Neon, relit en
   première ligne, et quels contrôles automatiques méritent leur place. Neon rend des constats avec
   preuve, jamais une approbation.
