/* « Explique-moi autrement » : par clé de question, la même idée par un autre chemin. Règles d'écriture : docs/refonte/08-kit-de-lecon.md. */
export const AUTREMENT = {
  "savoir": "Imagine dix fiches de match : une à 0 but, trois à 1 but, quatre à 2 buts, deux à 3 buts. Garde celles où l’équipe a marqué un but, ou moins. Combien de fiches as-tu en main ?",
  "cote": "Tu ramasses des pièces posées sur un chemin. Une pièce est posée juste au pas numéro 3. Quand tu es sur ce pas, l’as-tu déjà ramassée ? Compte ce que tu as en main.",
  "crochets": "Essaie avec des nombres précis. Que vaut F en 0 ? En 0,5 ? En 0,99 ? Et en 1 tout juste ? Garde seulement les nombres où la réponse est 1/10.",
  "crochets-2": "Avance avec un panier. En 0, tu y mets 1/10. En 1, tu ajoutes 6/10, sans vider le panier. Combien pèse-t-il juste après ? Et que se passe-t-il quand tu poses le pied sur 2 ?",
  "difference": "Un compteur affiche un total à chaque arrêt. Pour savoir ce qui est entré entre deux arrêts, tu fais une soustraction. Ici, les valeurs gardées sont 3 et 4. À quel arrêt faut-il lire le compteur avant elles ?",
  "rappel": "Pose ton doigt sur le palier de gauche et avance vers 2. Juste avant 2, tu es encore en bas. Au moment où tu touches 2, la nouvelle colonne s’ajoute. À quelle hauteur est ton doigt ?",
  "n-boules": "Prends un cas concret : cinq blanches et deux noires. Écris la chance de la première blanche, puis de la seconde. Remplace ensuite chaque nombre par ce qu’il est : 5, c’est <i>n</i>. Et 7 ? Et 6 ?",
  "bac-variance": "Prends deux notes, 0 et 4. La moyenne est 2, la moyenne des carrés est 8. Chaque note est à 2 du centre : la variance vaut 4. Quel calcul avec 8 et 2 donne 4 ?",
  "freq-valeurs": "Une équipe joue dix matchs, et on note la part de matchs gagnés. Si elle en gagne 7, on écrit 7/10. Que peut-on écrire dans le pire des cas ? Et dans le meilleur ?",
  "seul-suite": "Scotche ensemble les boules 1, 2 et 3 : elles ne font plus qu’un objet. Pose cet objet à côté des autres boules. Compte tous les objets devant toi : il reste à les mettre en file.",
  "seul-valeurs": "Imagine le tirage le plus chanceux : combien de boules as-tu sorties quand tu as enfin 1, 2 et 3 ? Imagine maintenant le plus malchanceux : la boule 3 est tout au fond.",
  "seul-traduire": "Tu attends trois amis à la gare. Tu quittes le quai quand le dernier arrive. Dire « je suis parti au train numéro 5 », qu’est-ce que cela dit du train numéro 5 ?",
  "seul-rang": "Reprends un petit cas : six places, et on finit au tirage 5. La place 5 est prise d’office. Combien de places restent à choisir, et parmi combien ? Remplace ensuite 5 par <i>k</i>.",
};

/** Les questions où l'élève tape un nombre : proposé après deux erreurs. */
export const AUTREMENT_CALC = {
  "saut": "Tu montes un escalier. Tu es à 7 marches du sol, et le dernier étage est à 10. De combien vas-tu monter ? Compare avec la dernière colonne du haut.",
  "lire": "Pose une main sur le palier juste avant 3, l’autre sur le palier juste après. L’écart entre tes deux mains est ce que la valeur 3 a apporté.",
  "bloc": "Scotche 1, 2 et 3 ensemble. Sur la table, tu as maintenant un gros objet et trois boules. Combien de choix pour le premier de la file ? Et pour le deuxième ? Continue, puis multiplie.",
  "ordre": "Regroupe les 720 ordres en paquets. Dans un paquet, 4, 5 et 6 ne bougent pas : seules 1, 2 et 3 échangent leurs places. Combien d’ordres dans un paquet ? Combien conviennent dans chaque paquet ?",
  "rang": "Écris les places de 1 à 6. Entoure la 5. Barre la 6 : on a déjà fini. Il faut encore entourer deux places parmi celles qui restent. Écris toutes les paires.",
  "bac-carres": "Imagine que l’on joue 66 fois, sans surprise : 55 fois X vaut 1, 10 fois 2, 1 fois 3. Remplace chaque valeur par son carré. Fais la somme de tous ces carrés, puis partage-la entre les 66 parties.",
  "bac-f": "Imagine que l’on joue 66 parties, sans surprise. 55 finissent au premier tirage, 10 au deuxième, une au troisième. Combien sont déjà finies après deux tirages ?",
  "freq-moitie": "X = 1/2 veut dire : la moitié des dix lancers. Combien de « pile » ? Choisis leurs rangs parmi dix. Compare ce nombre à toutes les listes possibles de dix lancers.",
  "freq-neuf": "Écris une liste de dix lancers, tous « pile ». Change un seul lancer en « face ». Combien de listes différentes peux-tu obtenir ? N’oublie pas la liste de départ.",
  "seul-ordre": "Oublie toutes les autres boules : elles ne changent rien. Écris sur une feuille tous les ordres possibles de 1, 2 et 3. Combien en as-tu écrit ? Combien conviennent ?",
  "enigme-fin": "Dix places en ligne. Trois jetons à poser au hasard. Barre les deux dernières places. Combien de façons de poser les trois jetons sur les places qui restent ? Compare aux 120 façons.",
};
