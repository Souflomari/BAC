---
name: lecon-complete
description: Mener une notion du plan à la PR en une seule fois — planifier, écrire, se contrôler, regarder — pour une relecture par Claude
---

# Une leçon complète

Tu fais **tout le premier jet d'une notion, seul et d'une traite** : son plan, puis sa leçon, sur une
seule branche. Tu ne la relis pas toi-même et tu ne la dis pas prête : une autre famille de modèles la
relit ensuite dans le navigateur (chaîne `lecon` de Claude), parce que celui qui a écrit ne voit pas ses
propres fuites.

**Avant de commencer, lis en entier** [`.claude/skills/lecon-pilote/SKILL.md`](../../../.claude/skills/lecon-pilote/SKILL.md) :
c'est le métier, tiré de quatorze leçons relues. Il fait foi quand il est plus strict qu'un autre document.

## 1. Le plan

**Si la ligne de la file dit que le plan existe** (`docs/refonte/specs/<notion>.md`), tu ne l'écris pas et tu ne
le modifies pas : lis-le en entier, suis les décisions tranchées à la fin de son §10, et passe au §2. Ce que le
plan range sous « à vérifier » (§9.3) ne s'affiche jamais à l'élève. Si le plan te paraît faux sur un point,
écris-le dans la PR ; ne le corrige pas dans la leçon.

Sinon :

Suis [`planifier-lecon`](../planifier-lecon/SKILL.md) (format allégé : 30 à 35 étapes, 6 gabarits, scènes
réutilisées), avec deux choses en plus, obligatoires :

- **pour chaque question, un tableau « avant / après »** : ce que l'élève a sous les yeux avant de
  répondre (titre de partie, titre et sous-titre de scène, valeurs affichées, ce que la figure dessine, ce
  que l'étape précédente a laissé) et ce qui n'apparaît qu'à la révélation. Rien de la colonne « avant » ne
  donne la réponse. Les trois options ont la même forme ; chaque leurre porte une erreur réelle et nommée ;
- **trois étapes entièrement rédigées**, parmi les plus délicates, que tu imiteras en écrivant.

Si le chapitre ne tient pas en 35 étapes, coupe-le en deux leçons et ajoute la seconde à la file, à faire.

## 2. La leçon

Suis [`ecrire-lecon`](../ecrire-lecon/SKILL.md) en entier, à partir de ton plan. Avant d'écrire chaque question,
relis la ligne de son tableau « avant / après » et vérifie que la scène cache bien ce qui doit l'être.

## 3. Te contrôler

Tous les contrôles du geste de travail (AGENTS.md), plus ceux du skill, §4. `pilotes-fuites` à 0 pour ta
leçon. Puis **regarde** : une capture avant réponse de chaque question à 1280 px et à 390 px, et six
captures à 300 ms d'intervalle pour chaque animation, à l'entrée et à la révélation. Corrige ce que tu
vois ; une correction se fait en régénérant l'étape, puis en relisant ses deux voisines.

## 4. Rendre

Une seule PR brouillon vers `claude/vibrant-fermi-v1lxj5`, avec le plan et la leçon. Dans sa description :
« premier jet complet, à passer par la chaîne `lecon` de Claude », ce que tu as regardé, **ce que tu n'as
pas vérifié**, et les points du plan que tu n'as pas pu sourcer. Ne corrige pas après coup : la suite se
fait chez Claude, sans retour vers toi.
