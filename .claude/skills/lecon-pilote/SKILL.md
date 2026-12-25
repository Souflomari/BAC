---
name: lecon-pilote
description: Le métier d'une leçon pilote (/pilote/<nom>) — où sont les fichiers, ce qu'on ne touche jamais, les défauts qui reviennent, les contrôles à passer, comment regarder son travail et comment le rendre. À charger avant d'écrire, de corriger ou de retoucher une leçon, ses scènes ou ses exercices.
---

# lecon-pilote — écrire ou corriger une leçon sans refaire les défauts connus

Le détail du format est dans `docs/refonte/07-regles-du-format.md` (les règles) et
`docs/refonte/08-kit-de-lecon.md` (les fichiers, les champs d'une étape, les commandes). Ce skill porte ce
que quatorze leçons relues nous ont appris ; il fait foi quand il est plus strict.

## 1. Ce qu'on ne touche jamais

- `web/src/components/pilote/noyau.js` (le lecteur commun) et les fichiers des autres leçons.
- L'énoncé d'un sujet de bac cité : on ne le reformule pas, même pour faire taire un contrôle.
- La production, `main`, les migrations. Pas de `git push` : tu rends un commit sur ta branche.
- La vérification TLS, les variables de proxy. Un serveur s'arrête par son numéro de processus
  (`ss -ltnp | grep ':<port> '` puis `kill <pid>`), jamais par `pkill -f`.

## 2. Les défauts qui reviennent (chaque première version en a 6 à 14)

**La réponse lisible avant la question.** Avant d'écrire une question, liste tout ce que l'élève a sous les
yeux à cet instant : titre de partie, titre et sous-titre de scène, légendes, valeurs que la figure affiche,
ce que la figure dessine, texte de l'étape, et ce que l'étape précédente a laissé (son texte, sa suite
`apres`, ses rétroactions, sa révélation). Rien de cela ne doit donner la réponse. Ce qui la donne se
déplace à la révélation.

**Les options.** Trois options de même forme : toutes chiffrées ou aucune, même notation, longueurs
proches, toutes justifiées ou aucune. Les questions d'un exercice sont à l'écran ensemble : l'intitulé de l'une
ne contient pas la réponse d'une autre. Un leurre correspond à une erreur réelle et nommée ; il ne dit pas son
erreur (elle va dans sa rétroaction) ; l'écran ne le contredit pas. Pas de question oui/non.

**Les nombres.** Tout nombre vient du fichier `-outils.js` de la leçon. Le texte, la figure et le
corrigé affichent le même arrondi.

**Le mouvement.** Aucun état intermédiaire faux (un courant « continu » ne tombe pas à zéro pendant une
transition) ; une étiquette n'apparaît pas avant ce qu'elle nomme ; rien ne se chevauche ni ne sort du cadre
en route. Une scène se dessine juste pour toute valeur intermédiaire de ses paramètres, y compris un peu avant le
départ (la première image d'une animation peut porter une date antérieure) : jamais de division qui passe par zéro.

**La correction qui casse à côté.** Une réparation locale crée souvent un défaut voisin. Régénère l'étape
entière plutôt que de la rapiécer, puis relis-la avec ses deux voisines. Ne vise jamais un compteur : un
signalement se corrige sur le fond ou se déclare faux positif avec sa raison, jamais par un changement de
ponctuation.

**Le fond.** Notations du bac marocain. Un geste enseigné à une étape n'est pas compté faux au bilan.
Aucun fait « à vérifier » n'est affiché.

**Un geste au doigt** (vitrine, `gestes.js`). Le bouton tenu ne bouge pas et rien ne paraît sous le doigt : un bouton
qui prend sa place reçoit le clic du relâchement. Le foyer ne passe à « Suivant » qu'après le relâchement (`lache`),
sinon une touche encore enfoncée saute l'étape. Chaque geste a un `.ctl-btn` de secours. Ce que l'élève a fait de ses
mains se garde : la leçon rend `etat()` et `retablir(o)`, et l'on recharge la page au milieu pour le vérifier. Un état
atteint par un geste se déclare dans `etats:[{p:{…}}]`, sinon le cadrage ne le mesure pas.

**La question qui suit une figure.** Ce que la figure de l'étape d'avant écrivait en symboles (« N₀/8 ») répond à la
question suivante : demander un cas qu'aucune étape n'a montré.

**Faire faire, pas montrer** (critique pédagogique de la première vitrine, 25 décembre).
- Un calcul que le bac demande se tape : l'élève donne sa valeur, l'erreur connue est nommée (`CALC` et `ctl:'calc'` dans
  `radioactivite-moteur.js`). Une ligne clé d'une démonstration se choisit (« La ligne suivante ? »).
- La question sur papier est neuve : l'exemple commenté porte sur un sujet, la rédaction sur un autre. Ni la figure ni une étape
  d'avant ne donne sa réponse. La grille accepte les écritures équivalentes.
- Une idée fausse se réfute par ce que l'élève a vu sur la figure, jamais par autorité.
- Un symbole nouveau arrive avec un nombre que l'élève vient de manipuler.
- L'erreur à trouver : on désigne la ligne fausse, et l'étape d'avant n'a pas donné la correction.
- La fin de l'énigme demande la notion : une question à laquelle le cours répond.
- Un bouton « passer » ne saute aucune notion utilisée plus loin.

## 3. Travailler dans sa copie

Si tu es dans une copie de travail (worktree) : remets-la d'abord sur le commit qu'on t'a donné
(`git reset --hard <commit>`, dans ta copie seulement), relie les dépendances
(`ln -s /home/user/BAC/web/node_modules web/node_modules`, sans le commiter), et sers ton build sur le port
qu'on t'a attribué (`npx next build`, puis `npx next start -p <port>`). Un seul build à la fois par copie.

## 4. Les contrôles, depuis `web/`, après la dernière modification

```
npx next build
node scripts/pilotes-parcours.mjs --porte --pilote <nom>            # puis avec --ecran 390x844
node --no-warnings scripts/pilotes-paris.mjs --porte --pilote <nom>   # chaque pari marque l'option vraie, ou écrit pourquoi pas
node scripts/pilotes-fuites.mjs --porte --pilote <nom>              # plafond dans pilotes-fuites.plafonds.json, ne monte jamais
node scripts/pilotes-regles.mjs --porte
node scripts/pilotes-mouvement.mjs --porte --pilote <nom>         # animations jouées image par image : aucune erreur de page (NaN, élément retiré)
node scripts/pilotes-exercices.mjs --porte
node scripts/pilotes-exercices-ruses.mjs --porte --pilote <nom>   # un élève qui ne sait rien réussit-il ? --detail montre aussi R1
node scripts/pilotes-exercices-captures.mjs --pilote <nom> --base http://localhost:<port> --porte   # les exercices à 390 px : étiquettes de figure, débordements, texte non rendu
node scripts/token-gate.mjs && node scripts/contrast-gate.mjs && node scripts/syntaxe-vieux-moteurs.mjs
npx tsc --noEmit
node --experimental-strip-types scripts/apprentissage-catalogue.mjs --strict
node scripts/typo-francaise.mjs --porte /pilote/<nom>
```

Un libellé d'option changé : régénère le catalogue
(`node --experimental-strip-types scripts/apprentissage-gen/gen.mjs <nom>`). Si la génération s'arrête sur un libellé qui
« passerait de X à Y », ta correction a changé l'ordre dans lequel les libellés d'erreur apparaissent, et le
tableau du spec, lu par position, décalait les étiquettes : écris cette table en `{ "libellé": "étiquette" }`.

## 5. Regarder

Les contrôles ne voient pas la pédagogie. Pour chaque étape à question que tu as écrite ou touchée : une
capture avant de répondre, à 1280×800 et à 390×844, que tu **regardes** en te demandant « la réponse
est-elle lisible ici ? ». Pour chaque animation touchée : six captures à 300 ms d'intervalle à l'entrée et
à la révélation. Une capture non regardée ne compte pas.

Pour chaque exercice écrit ou touché : sa capture à 390×844 (`pilotes-exercices-captures`, images
`exNN-t1-enonce.png` et `-correction.png`), que tu regardes avec trois questions. Les étiquettes de la figure
se lisent-elles (plusieurs petits dessins : une rangée `<div class="exos-rang">` d'un `<svg>` par dessin, qui
passe à la ligne au téléphone) ? La figure, affichée entre l'énoncé et la première question, concerne-t-elle
tout l'exercice, ou l'énoncé l'annonce-t-il ? Le titre, lu à côté des questions, donne-t-il une réponse ou
une méthode ? Un titre ne contient pas de formule entre `$` : il n'est pas rendu.

Une valeur que l'élève lit sur une figure (une demi-vie, une constante de temps) : la figure porte un
quadrillage, et la tolérance est celle d'une lecture au téléphone (10 à 15 %). Toute question qui se calcule
à partir de cette lecture hérite de la même tolérance, sinon une lecture acceptée est refusée deux lignes plus
bas. On ne règle jamais cela en redonnant la valeur dans une question suivante (« On prendra t½ = … ») :
toutes les questions d'un exercice sont à l'écran ensemble, la réponse se lirait avant sa question. Et dans
une correction, un même nombre s'arrondit une seule fois : |ΔE| reprend la valeur écrite pour ΔE.

Une formule détachée tient dans le panneau à 390 px. Le lecteur commun la réduit un peu si elle dépasse,
jamais sous la taille du texte ; au-delà, `pilotes-parcours` la refuse (« formule plus large que le panneau »).
On la coupe alors à un signe : une rangée de plus dans `tex`, ou un `\begin{aligned}` dans une ligne de calcul
(`deriv`), sans changer un nombre. Dans un intervalle, le moins de −∞ est un signe : `\left]-\infty` ou
`]{-\infty}`, jamais `]-\infty` (KaTeX le compose comme une soustraction et coupe la ligne à cet endroit).

## 6. Rendre

Un seul commit sur ta branche, message en français. Un rapport court : pour chaque point demandé,
« corrigé : ce qui a changé » ou « non corrigé : pourquoi » ; les défauts trouvés en plus ; le résultat exact
de chaque contrôle ; **ce que tu n'as pas vérifié** ; ta branche et le hash du commit.
