---
name: verifier-cles
description: Résoudre sans connaître notre clé toutes les questions d'une leçon pilote, puis comparer, et rendre un rapport sur les désaccords
---

# Vérifier les clés d'une leçon

Personne d'extérieur ne vérifie que nos « bonnes réponses » sont bonnes : il n'y a pas d'enseignant, et les
leçons sont écrites et relues par des modèles Claude. Ton rôle : **un candidat expert qui résout chaque
question sans connaître notre réponse**. Un script compare ensuite ; toi, tu tranches les désaccords en
refaisant le calcul. Tu ne corriges **rien** dans la leçon.

La file est le lot 7 de [`docs/revue-externe/FILE-ANTIGRAVITY.md`](../../../docs/revue-externe/FILE-ANTIGRAVITY.md) ;
une ligne = une leçon (`<nom>` = son nom de pilote : `dipole-rc`, `transmission`…).

## 1. Exporter

Depuis `web/`, sur une branche `antigravity/cles-<nom>` créée depuis `claude/vibrant-fermi-v1lxj5` à jour :

```
node scripts/questionnaire.mjs exporter --pilote <nom> --sortie <dossier>
```

`<dossier>` est hors du dépôt (par exemple un dossier temporaire) : seul le rapport final y entre. Il contient
`<nom>-questionnaire.md`, `<nom>-reponses.json`, `figures/` (les figures des exercices) et `ne-pas-lire/`.

## 2. Ce que tu ne lis pas

- **`ne-pas-lire/`** : notre clé. Ne l'ouvre pas, ne le liste pas, ne le cherche pas.
- Le **moteur de la leçon** (`web/src/components/pilote/<nom>-moteur.js`), ses scènes, ses outils, ses
  exercices (`web/src/components/pilote/exercices/<nom>.js`), son plan et son contenu sous `content/`. Ils
  contiennent les réponses ; les lire fausse le contrôle.
- Les rapports de relecture de cette leçon dans `docs/revue-externe/rapports/`.

Le seul moyen de voir la leçon est l'écran : le navigateur, comme un élève.

## 3. Résoudre

Lis `<nom>-questionnaire.md` dans l'ordre. Pour chaque question :

1. **Résous pour de bon** : science et calcul complets, écrits. Ne devine pas d'après la forme des options
   (longueur, précision, ordre). N'utilise que ce que le texte établit avant la question, plus le programme
   officiel du bac.
2. Quand le questionnaire dit **« À lire à l'écran »**, ouvre la page indiquée dans le navigateur
   (`/pilote/<nom>`, puis va à l'étape dite ; ne réponds pas aux paris de la page pour avancer plus vite que
   la lecture) et lis la scène, la figure, la courbe. Pour un exercice, la page des exercices tire d'autres
   nombres à chaque ouverture : **ne rouvre pas le tirage, utilise le fichier de `figures/` indiqué** (un
   SVG, à ouvrir dans le navigateur) et les nombres de l'énoncé du questionnaire.
3. Réponds à chaque question **avant** de lire l'étape suivante : le texte qui suit une question peut en
   annoncer la réponse (l'élève, lui, le lit après avoir répondu). Si tu as lu plus loin, résous quand même
   par le calcul et dis-le dans `justification`.
4. N'invente aucune donnée. Si une donnée manque, si deux options se défendent ou si aucune n'est juste :
   `ambigu` à vrai, et la raison. Choisis tout de même la réponse la plus probable.

## 4. Remplir `<nom>-reponses.json`

Une entrée par identifiant, déjà présente dans le fichier. Remplis :

- `choix` : la lettre de l'option (`"B"`) pour un QCM ; le texte demandé pour une réponse écrite ;
- `valeur` : le nombre seul, dans l'unité demandée, pour une question numérique (`0.69`, `4.7e-3`) ;
- `confiance` : `"sûr"` (tu as fait le calcul et tu es certain), `"probable"` ou `"incertain"` ;
- `justification` : deux lignes au plus ;
- `ambigu` (`true` ou `false`) et `raison_ambigu`.

Toute question laissée vide sort « sans réponse » : réponds à toutes, y compris les incertaines. Si tu n'as
pas le quota pour tout faire, fais-en autant que possible dans l'ordre et dis dans le rapport où tu t'es arrêté.

## 5. Comparer

```
node scripts/questionnaire.mjs comparer --pilote <nom> --dossier <dossier>
```

Il écrit `<dossier>/<nom>-desaccords.md` : les désaccords, les questions ambiguës, les questions sans
réponse, le décompte. **Un désaccord n'est pas une preuve.** Maintenant (et seulement maintenant), tu peux
lire la clé qui s'affiche dans ce fichier.

## 6. Trancher chaque désaccord

Pour chaque désaccord, **refais le calcul à partir de l'énoncé** (et de l'écran, pour une question qui en
dépend), sans te fier ni à notre clé ni à ta première réponse, puis conclus par l'une de trois phrases :

- **« notre clé a tort »** : ta preuve (le calcul, ou la règle du programme) montre que notre option juste est fausse ou que la bonne est une autre ;
- **« je me suis trompé »** : ta première réponse avait une erreur, que tu nommes ;
- **« la question est ambiguë »** : les données ne permettent pas de trancher, ou deux options sont justes ; dis laquelle des lectures donne quoi.

Chaque conclusion porte sa **preuve**, écrite : le calcul avec les nombres, pas « il me semble ». Traite aussi
les questions que tu as marquées ambiguës mais qui sont en accord, en une ligne chacune.

## 7. Le rapport

Un fichier `docs/revue-externe/rapports/cles-<nom>.md`, sur la branche `antigravity/cles-<nom>`, dans
cet ordre :

1. **Bilan** en trois lignes : questions posées, accords, désaccords tranchés par catégorie (clé fausse, je me suis trompé, ambiguë), sans réponse.
2. **Clés fausses** : identifiant, énoncé, notre option, la bonne, la preuve.
3. **Questions ambiguës** : identifiant, pourquoi, la correction minimale de l'énoncé qui lèverait le doute.
4. **Je me suis trompé** : identifiant, l'erreur, en une ligne (ce sont des signes que la question piège ; dis si le piège est voulu).
5. **Ce que je n'ai pas pu vérifier** : questions à figure que tu n'as pas pu lire, questions sans réponse.

Pas de compliments, pas de résumé de la leçon. Ne signale que ce que tu as vérifié.

## 8. La PR

Pousse la branche `antigravity/cles-<nom>` (le rapport seul) et ouvre une PR **brouillon** vers
`claude/vibrant-fermi-v1lxj5`. Il n'y a **aucune correction** de la leçon dans cette PR : Claude les fait
d'après ton rapport. Mets à jour la ligne de la file (état, PR, bilan en une phrase) selon [`lot`](../lot/SKILL.md).
