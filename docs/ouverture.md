# L'ouverture du site : la séance, pas à pas

> **Proposition**, écrite le 25 décembre pour une ouverture le 30. Le 29, le propriétaire l'a décalée à la
> **mi-janvier** (jour proposé, à confirmer par lui : le vendredi 15). Il décide et valide chaque geste en direct.
> Rien ici ne se fait sans lui.

## Ce qui a été constaté le 25 décembre

- `main` est un ancêtre de la branche de travail (2 277 commits d'avance, 0 de retard) : la fusion n'aurait pas de conflit.
- Vercel sert déjà la branche de travail sous https://bac-pink.vercel.app, qu'il classe en « Production ».
- Sans compte, le site ne parle qu'à lui-même : sept pages ouvertes en local (accueil, matières, une leçon, épreuves, révision,
  connexion, confidentialité), 129 requêtes, aucune vers Supabase ni un autre hôte. **L'ouverture n'a donc pas besoin de la base.**
- Les migrations 048 à 051 n'ont jamais été appliquées en production ; elles ne servent qu'aux comptes.

## Deux façons d'ouvrir

| | A. Ouvrir ce qui est déjà en ligne (conseillé) | B. Fusionner aussi vers `main` |
|---|---|---|
| Geste | un commit sur la branche : `SITE_OUVERT = true`, l'adresse du site | A, puis la PR 2 |
| Base de données | intouchée | à protéger : 048 à 051 entrent dans `main` |
| Avant | la liste ci-dessous | en plus : [séance de synchronisation](pipeline/production-sync-session.md) et `scripts/branch-test.ps1` vert contre staging |
| Retour en arrière | remettre `false`, ou « Rollback » dans Vercel | plus long |

B peut attendre l'ouverture des comptes. À vérifier avant B, dans les tableaux de bord : que rien (intégration GitHub de
Supabase, réglage de Vercel) ne se déclenche tout seul sur `main`.

## Avant la séance

- [ ] CI verte sur le commit choisi, Safari compris.
- [ ] Le propriétaire a fait une leçon entière et un corrigé d'épreuve sur son téléphone ; ce qui l'a gêné est réglé.
- [ ] Une adresse de contact au nom du site, posée dans la page Confidentialité.
- [ ] Le nom du site et son adresse (rester sur `bac-pink.vercel.app` est possible).
- [ ] La visibilité du dépôt est décidée.
- [ ] Dernier jour pour une nouveauté : la veille. Le jour même, on ne corrige que ce qui bloque.

## Pendant (une demi-heure)

1. Relire ensemble le commit d'ouverture : `web/src/lib/site.ts`, rien d'autre.
2. Le propriétaire dit oui ; la batterie, la pousse, la CI.
3. Sur l'adresse publique, depuis un téléphone : accueil, une leçon jusqu'à une question, un corrigé d'épreuve, la révision,
   une page déjà ouverte rouverte sans réseau.
4. `robots.txt` autorise les moteurs, et le `noindex` a disparu des pages.
5. Noter le commit et l'heure dans `docs/ETAT.md`.

## Si quelque chose casse

- Une page : corriger sur la branche, batterie, pousse. Compter environ 40 minutes, dont 18 de construction chez Vercel
  (mesuré le 25 décembre) : pour une panne visible, revenir d'abord en arrière.
- Le site : « Rollback » vers le déploiement précédent dans Vercel.
- Le mode hors ligne : `HORS_LIGNE` à `false`, ou `NEXT_PUBLIC_HORS_LIGNE=0` dans Vercel puis remettre en ligne.

## Non vérifié

Le plan Vercel tient-il l'affluence d'un partage dans des groupes d'élèves (à lire dans le tableau de bord) ; l'état réel de la
base de production ; un vrai iPhone et un vrai Android d'entrée de gamme.
