# ADR 0052 — Fusion de la nuit du 11 décembre, décisions des plans, rôle de Neon

Date : 2026-12-11. Le propriétaire a délégué ces décisions à la séance (« For all those décisions you decide »).
Chaque choix ci-dessous reprend la recommandation du plan ou de la mesure qui le documente : les leçons ont été
écrites sur ces choix, et les changer demanderait de les réécrire.

## Décision

1. **Fusion d'un seul bloc.** La branche `integration/lecons-10-dec` (PR 54) réunit les PR 35, 37, 38 et 51 à 59, un
   commit de fusion par PR. Elle entre dans `claude/vibrant-fermi-v1lxj5` après une batterie verte et une CI verte.
   Les PR 30, 31, 35, 37, 38 et 51 à 59 se ferment ensuite. Ce n'est pas la production (`main`).
2. **Ondes périodiques (plan, §10)** :
   - `strobo-pari` est gardée ;
   - l'état de vibration de deux points (d = kλ, (2k + 1)λ/2) reste réservé à la SVT, comme dans le cadre ;
   - la ligne O2 l. 318 de la bible est à corriger par une autre séance ;
   - notation N ;
   - les poids de tirage des gabarits suivent la répartition R / E / P de l'examen.
3. **Complexes 3 (plan, §10)** :
   - la partie SM est coupée dans une leçon `complexes-4`, à écrire, réservée à SM ;
   - la scène `onde` est une copie adaptée de `lim`, pas un type nouveau ;
   - l'angle moitié et les ensembles par un argument vont dans `complexes-4`, avec des fiches « pour aller plus loin » montrées à tous ;
   - le sujet SM 2023, question 1, est montré à toutes les filières ;
   - mélange des niveaux 50 / 35 / 15.
4. **Équations différentielles, partie 6** (`sm 1.3.20`, changement de fonction) : gardée pour toutes les
   filières, sous « Programme SM (utile pour tous) », avec le bouton « Passer à la suite » pour PC et SVT. On ne
   masque rien par filière tant que le moteur commun n'a pas de variable de filière. Ce choix est le même que pour
   `complexes-3`.
5. **Neon relit, Claude écrit.** Mesurée sur le jeu d'étalonnage
   ([`revue-externe/etalon/`](../revue-externe/etalon/README.md)), une passe de Neon retrouve 73 % des bloquants
   connus, contre 50 % pour notre relecteur seul. Son avance est la plus nette sur la science et les exercices. Il voit
   aussi les animations en mouvement. Comme auteur, ses deux jets (PR 30 et 31) ont dû repasser par toute la chaîne
   `lecon` (job `rendu` rouge, bloquants à chaque tour). Neon devient donc le second relecteur de chaque leçon
   écrite par la chaîne, avant la fusion, sur le poste du propriétaire. Ses constats hors liste se vérifient à la
   main avant d'être corrigés.

## Conséquences

- La file d'Antigravity passe de l'écriture à la relecture : une relecture Neon par leçon livrée.
- `complexes-4` entre dans la liste des leçons à planifier.
- La variable de filière dans `noyau.js` reste une demande ouverte. Elle fermerait les points 2, 3 et 4.
