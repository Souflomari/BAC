# Exemples notés — à lire avant une première relecture

> Douze défauts réels, trouvés par des relectures passées, et trois choses qui n'en sont pas. Tous viennent
> des cas `exemple` du [jeu d'étalonnage](../../../docs/revue-externe/etalon/README.md) (`dipole-rl-1`,
> `dipole-rl-2`, `complexes-1`) ; les cas `mesure` n'y figurent jamais. Ils montrent le grain attendu :
> une clé, ce que l'écran montre, pourquoi c'est un défaut. Ils ne sont pas une liste à cocher : la leçon
> que tu relis a ses propres défauts.

## Douze défauts

| # | Clé (cas) | Ce que l'écran montre | Pourquoi c'est un défaut | Gravité |
|---|---|---|---|---|
| 1 | `triangle-L` (dipole-rl-1) | Avant la question, le sous-titre de la scène affiche « E = 6 V · R = 50 Ω · r = 10 Ω · L = 0,30 H ». | L'étape demande de trouver L par la pente : la valeur cherchée est écrite sous la courbe. | bloquant |
| 2 | `uL-rupture` (dipole-rl-1) | À la révélation de l'étape précédente, la scène trace déjà u_L à la rupture, avec son saut et sa lecture, et une rétroaction dit que u_L change de signe. | La question suivante demande justement ce que fait u_L à la rupture : la révélation d'avant y a répondu. | bloquant |
| 3 | `surtension` (dipole-rl-2) | Pendant la révélation, l'instant revient de 30 ms à 0 au moment où l'interrupteur bascule : on lit i = 0,0 mA, puis i remonte à 100 mA. | L'étape enseigne que i est continu ; l'animation montre un courant qui s'annule puis saute. Il faut regarder image par image pour le voir. | bloquant |
| 4 | `surtension` (dipole-rl-2) | À l'entrée de l'étape, l'instant défile de 0 à 30 ms : le compteur lit 10 mA, puis 99,7 mA. | L'état de départ doit être posé, pas interpolé : l'élève voit une montée qui n'est pas la situation de l'étape. | à corriger |
| 5 | `bac-L` (dipole-rl-2) | L'énoncé du sujet dit « montrer que L = 1 H » ; seule la bonne option se termine par « = 1,0 H ». | On choisit l'option par simple correspondance avec l'énoncé, sans raisonner. | bloquant |
| 6 | `q3` (dipole-rl-1) | Les leurres s'écrivent « … ms : r oubliée » et « … s : mH non converti ». | Un leurre qui nomme sa propre erreur se disqualifie ; l'erreur se nomme dans la rétroaction, pas dans l'option. | bloquant |
| 7 | `bac-c` (complexes-1) | Dès l'étape `bac`, les deux cercles sont tracés dans un repère gradué et se touchent visiblement en −4. | Le point de contact est la réponse de `bac-c` : la figure la donne avant le calcul. | bloquant |
| 8 | `retour-pourquoi` (complexes-1) | La suite de l'étape précédente dit que la formule donne 4 « en osant calculer avec √−121 ». | C'est mot pour mot l'option juste de la question suivante. | bloquant |
| 9 | `retour-pourquoi` (complexes-1) | Après une mauvaise réponse, rétroaction et indice affirment que le plan complexe est venu après ce calcul. | Une chronologie historique classée « à vérifier » dans le plan est présentée comme un fait. Il faut répondre faux pour la voir. | bloquant |
| 10 | `exercice 11` (complexes-1) | Quand le coefficient de z tiré est négatif, l'énoncé s'affiche « z² (−3 − i)z + … = 0 ». | Le signe « + » disparaît : l'équation affichée est fausse pour une partie des tirages. Il faut plusieurs tirages pour la voir. | bloquant |
| 11 | `diviser` (complexes-1) | La dérivation affichée calcule déjà le numérateur multiplié par le conjugué ; un leurre propose « (2 + 3i)/5 ». | L'écran contredit le leurre avant qu'on le choisisse : il n'attrape plus aucune erreur. | à corriger |
| 12 | `deux-lampes` (dipole-rl-2) | Le halo de la lampe recouvre le mot « ohmique » de l'étiquette voisine. | Un texte recouvert ne se lit pas ; défaut de mise en page, sans fuite de réponse. | à corriger |

Les numéros 2, 3, 4, 8 et 9 ne se voient qu'en mouvement, à la révélation ou après une mauvaise réponse :
une capture fixe avant la question ne les montre pas.

## Trois choses qui ne sont pas des défauts

| Clé (cas) | Ce que l'écran montre | Pourquoi ce n'est pas un défaut |
|---|---|---|
| `ed-forme` (dipole-rl-1) | La forme di/dt + ((R + r)/L) i = E/L est écrite avant la question « On l'obtient en… ». | Le sujet du bac 2020 donne lui-même cette forme à atteindre : c'est une donnée d'énoncé. La question porte sur le geste (diviser par L), que l'écran ne donne pas. |
| `influence-E` (dipole-rl-2) | La suite de l'étape précédente a rappelé I₀ = E/(R + r) et τ = L/(R + r). | Une formule déjà apprise n'est pas la réponse : remarquer que E est absent de τ et l'appliquer au nouveau cas, c'est le raisonnement demandé. Comparer avec la première relecture (`dipole-rl-1`, point 4), où l'étape d'avant écrivait la conclusion elle-même (« … E que la hauteur … ») : là, c'était un défaut. |
| `sav-test` (dipole-rl-2) | La question porte sur la charge d'un dipôle RC alors que la scène montre le circuit RL, interrupteur ouvert. | La partie « Ce qu’il faut savoir » teste le savoir préalable, et le plan la fait porter sur RC. La scène ne donne ni n'oriente la réponse : au plus une remarque « à discuter », jamais un bloquant. |
