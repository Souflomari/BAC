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
proches, toutes justifiées ou aucune. Un leurre correspond à une erreur réelle et nommée ; il ne dit pas son
erreur (elle va dans sa rétroaction) ; l'écran ne le contredit pas. Pas de question oui/non.

**Les nombres.** Tout nombre vient du fichier `-outils.js` de la leçon. Le texte, la figure et le
corrigé affichent le même arrondi.

**Le mouvement.** Aucun état intermédiaire faux (un courant « continu » ne tombe pas à zéro pendant une
transition) ; une étiquette n'apparaît pas avant ce qu'elle nomme ; rien ne se chevauche ni ne sort du cadre
en route.

**La correction qui casse à côté.** Une réparation locale crée souvent un défaut voisin. Régénère l'étape
entière plutôt que de la rapiécer, puis relis-la avec ses deux voisines. Ne vise jamais un compteur : un
signalement se corrige sur le fond ou se déclare faux positif avec sa raison, jamais par un changement de
ponctuation.

**Le fond.** Notations du bac marocain. Un geste enseigné à une étape n'est pas compté faux au bilan.
Aucun fait « à vérifier » n'est affiché.

## 3. Travailler dans sa copie

Si tu es dans une copie de travail (worktree) : remets-la d'abord sur le commit qu'on t'a donné
(`git reset --hard <commit>`, dans ta copie seulement), relie les dépendances
(`ln -s /home/user/BAC/web/node_modules web/node_modules`, sans le commiter), et sers ton build sur le port
qu'on t'a attribué (`npx next build`, puis `npx next start -p <port>`). Un seul build à la fois par copie.

## 4. Les contrôles, depuis `web/`, après la dernière modification

```
npx next build
node scripts/pilotes-parcours.mjs --porte --pilote <nom>            # puis avec --ecran 390x844
node scripts/pilotes-fuites.mjs --porte --pilote <nom>              # plafond dans pilotes-fuites.plafonds.json, ne monte jamais
node scripts/pilotes-regles.mjs --porte
node scripts/pilotes-exercices.mjs --porte
node scripts/token-gate.mjs && node scripts/contrast-gate.mjs && node scripts/syntaxe-vieux-moteurs.mjs
npx tsc --noEmit
node --experimental-strip-types scripts/apprentissage-catalogue.mjs --strict
node scripts/typo-francaise.mjs --porte /pilote/<nom>
```

Un libellé d'option changé : régénère le catalogue
(`node --experimental-strip-types scripts/apprentissage-gen/gen.mjs <nom>`).

### Le second avis d'une autre famille (Gemini)

```
node scripts/gemini-plan.mjs docs/refonte/specs/<nom>.md          # avant d'écrire : le plan, question par question
node scripts/gemini-cle.mjs --pilote <nom> [--exercices 3]        # après : un solveur indépendant, sans notre clé
node scripts/gemini-relecture.mjs <nom>                           # après : relecture du texte (pas de l'écran)
```

Un **désaccord n'est pas une preuve** : refais le calcul toi-même, puis dis dans ton rapport « la clé a tort », « le modèle a tort » ou
« la question est ambiguë » (et corrige la question si elle l'est). Le modèle ne voit ni scène ni figure. Zéro désaccord ne prouve
rien sur ce qu'il n'a pas vu. Plafond de dépense par exécution : `GEMINI_BUDGET_USD` (défaut 2 $) ; rapports dans `web/.gemini-rapports/` (non suivi).

## 5. Regarder

Les contrôles ne voient pas la pédagogie. Pour chaque étape à question que tu as écrite ou touchée : une
capture avant de répondre, à 1280×800 et à 390×844, que tu **regardes** en te demandant « la réponse
est-elle lisible ici ? ». Pour chaque animation touchée : six captures à 300 ms d'intervalle à l'entrée et
à la révélation. Une capture non regardée ne compte pas.

## 6. Rendre

Un seul commit sur ta branche, message en français. Un rapport court : pour chaque point demandé,
« corrigé : ce qui a changé » ou « non corrigé : pourquoi » ; les défauts trouvés en plus ; le résultat exact
de chaque contrôle ; **ce que tu n'as pas vérifié** ; ta branche et le hash du commit.
