# ADR 0051 — Une chaîne de leçon peut être payée par le crédit de l'API

Date : 2026-12-08. Décidé par le propriétaire (« deux leçons maintenant »), sur proposition de la séance
principale. Complète le point 1 de l'[ADR 0050](0050-postes-de-la-chaine-credits-outils-google.md), qui
laissait cet emploi à l'essai.

## Décision

1. **Le crédit de l'API peut payer l'écriture d'une leçon entière** par la chaîne `lecon`. Un processus
   détaché, lancé par le SDK d'agents, reçoit la clé pour lui seul et fait tourner le workflow ; la séance qui le lance ne fait
   que le lancer, l'attendre, pousser sa branche et ouvrir la PR. Le lanceur est
   [`scripts/lecon-par-credit-api.sh`](../../scripts/lecon-par-credit-api.sh).
2. **Trois garde-fous, tous dans le lanceur** : la clé `BAC_CLE_API` n'est passée qu'à ce processus (elle ne
   porte le nom `ANTHROPIC_API_KEY` nulle part ailleurs, et n'est écrite dans aucun fichier) ; le processus
   tourne en mode de permission « auto », comme une séance fille, jamais sans contrôle des permissions ; sa
   dépense est plafonnée (`--max-budget-usd`) et sa durée bornée.
3. **Une leçon par conteneur** : chaque lancement se fait dans une séance fille à lui, sur sa branche
   `lecon/<nom>`.
4. La relecture et la fusion dans la branche de travail restent à la séance principale, comme pour toute
   séance fille.

## Pourquoi

Cent dollars de crédit expiraient le 9 décembre, et 14 seulement avaient trouvé preneur dans les appels directs
(le solveur indépendant). Une leçon coûte une nuit d'usage de l'abonnement, qui est la ressource rare (limite
hebdomadaire en alerte depuis le 7 décembre) : l'équivalent mesuré pour la leçon « limites » est de 45 $.
Deux plans étaient prêts et n'avaient pas d'auteur (Neon n'avait pas encore tourné).

## Ce qui a été vérifié, et ce qui ne l'est pas

Vérifié le 8 décembre, dans le conteneur de la séance principale : un processus lancé ainsi annonce
`apiKeySource : ANTHROPIC_API_KEY`, voit les agents, les compétences et les crochets du projet, lance un
workflow et attend sa fin ; quatre essais, 0,36 $. Un lancement sans contrôle des permissions a été refusé par
le classeur du mode auto, et n'a pas été contourné.

Non vérifié : la page du programme dit que ces crédits couvrent l'API, le SDK d'agents et les agents hébergés,
et pas Claude Code (`claude -p` compris). Le lanceur passe donc par le SDK d'agents ; les appels d'essai sont
passés avec la clé, mais seule la console du propriétaire dit quel solde a payé. Le rechargement automatique
doit y rester coupé. Le plafond de dépense se vérifie entre deux tours du processus : un workflow en
cours n'est pas coupé au milieu.

## Deux pannes du premier jour, et ce qui les tient

- Une consigne donnée d'un bloc finit avec son premier tour, qui ne fait que lancer le workflow : deux
  lancements se sont arrêtés à 0,13 $ sans leçon. Le lanceur garde la séance ouverte jusqu'à la marque de fin.
- Le conteneur d'une séance au repos est repris en quelques minutes, et le processus détaché meurt avec lui :
  une leçon a été coupée à deux heures, pendant son premier tour de correction. La séance qui lance garde une
  tâche de fond vivante (`attend`, relancée à chaque limite de deux heures) jusqu'à la fin. Le travail déjà
  commité survit ; la reprise se fait par une consigne de reprise, sans relancer le workflow entier.

## Constaté le 8 décembre au soir

La console du propriétaire montre 81,25 $ pris sur le crédit qui expire le 6 janvier, et non sur celui qui
expirait le 9 décembre, que ce lancement visait. Avant tout nouveau lancement : lire dans la console quel crédit
la clé consomme, et ce que couvre l'autre.
