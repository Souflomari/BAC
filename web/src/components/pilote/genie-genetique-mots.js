/* eslint-disable */
// @ts-nocheck
/**
 * Les fiches de mots de la leçon « Le génie génétique » : chaque mot technique s'explique à sa première
 * apparition. Une fiche = un titre et une définition au niveau du 2ᵉ Bac. Le cadre officiel (svt-svt 2.3) ne
 * cite ni « enzyme de restriction », ni « ligase », ni « plasmide » (sauf l'examen lui-même, SVT 2024 R) : les mots
 * de cette leçon sont ceux du cours ; un mot « pour aller plus loin » le dit dans sa fiche.
 *
 * Les séquences affichées sont calculées (genie-genetique-outils.js).
 */
import { SITES, bouts } from "./genie-genetique-outils";

const eco = SITES.EcoRI.seq, B = bouts("EcoRI");

export const mots = {
  galle: { t: "galle", d: "Une grosseur de la plante, formée de cellules qui se divisent sans arrêt. Celle dont parle la leçon pousse au collet d’une tige, là où la bactérie Agrobacterium est entrée par une blessure. Elle touche plus de 140 espèces de plantes à fleurs." },
  agrobacterium: { t: "Agrobacterium tumefaciens", d: "Une bactérie du sol, qui entre dans une plante par une blessure. Elle y transfère un segment de son ADN : c’est un transfert de gène naturel. Les chercheurs s’en servent ensuite comme d’un outil." },
  plasmide: { t: "plasmide", d: "Une molécule d’ADN circulaire, indépendante du chromosome de la bactérie. La bactérie la copie avant de se diviser, et lit ses gènes. Un plasmide porte souvent des gènes utiles, comme la résistance à un antibiotique." },
  "plasmide-ti": { t: "plasmide Ti", d: "Le plasmide d’Agrobacterium qui provoque la galle (Ti : inducteur de tumeur). Il porte un segment, l’ADN-T, que la bactérie transfère dans la cellule de plante." },
  "adn-t": { t: "ADN-T", d: "Le segment du plasmide Ti qui passe dans la cellule de plante, entre dans son noyau et s’intègre à son ADN. Il porte des gènes qui font fabriquer deux hormones de croissance, l’auxine et les cytokinines : la cellule se divise sans arrêt. Les documents en anglais l’appellent T-DNA." },
  "modification-genetique": { t: "modification génétique", d: "Une cellule dont l’ADN porte un gène venu d’un autre être vivant, qu’elle exprime. Elle le transmet à ses cellules filles. (Formulation indicative : le cadre ne la donne pas mot pour mot.)" },
  ogm: { t: "OGM", d: "Un organisme dont l’ADN a été modifié par génie génétique : une plante Bt, une bactérie à insuline humaine. Pour aller plus loin, hors programme du bac : la consommation des OGM est une question de société, qu’on ne traite pas ici." },
  vecteur: { t: "vecteur", d: "Une molécule qui transporte un gène d’une cellule à une autre et que la cellule copie. Dans la leçon, le vecteur est un plasmide." },
  "enzyme-restriction": { t: "enzyme de restriction", d: `Une enzyme que fabriquent les bactéries : elle coupe l’ADN à une séquence précise, son site. Elle sert aux bactéries à détruire l’ADN des virus qui les attaquent. Les chercheurs s’en servent comme de ciseaux. Terme du cours, non cité par le cadre officiel.` },
  site: { t: "site de reconnaissance", d: `La séquence que reconnaît une enzyme de restriction, et où elle coupe. EcoRI reconnaît 5′-${eco}-3′. L’énoncé du bac donne toujours la séquence : aucun site n’est à savoir par cœur.` },
  palindromique: { t: "séquence palindromique", d: "Pour aller plus loin, le mot n’est pas exigé : un site qui se lit pareil, de 5′ vers 3′, sur les deux brins. C’est ce qui donne deux bouts identiques de chaque côté de la coupure." },
  "bouts-collants": { t: "bouts collants", d: `Les bases libres qui dépassent de chaque côté d’une coupure en décalé. Avec EcoRI, chaque bout porte ${B}. Deux bouts de même enzyme s’apparient base à base, comme deux morceaux d’un même puzzle.` },
  ligase: { t: "ligase", d: "Une enzyme qui relie deux nucléotides voisins d’un même brin. Après l’appariement des bouts collants, il reste une coupure par brin à chaque jonction : la ligase les referme. Terme du cours, non cité par le cadre officiel." },
  "adn-recombine": { t: "ADN recombiné", d: "Une molécule d’ADN faite de morceaux d’origines différentes : ici, un plasmide qui porte un gène étranger. Terme du cours, non cité par le cadre officiel." },
  transformation: { t: "transformation", d: "L’entrée d’un plasmide dans une bactérie. Une partie seulement des bactéries mises au contact des plasmides en reçoit un. Terme du cours, non cité par le cadre officiel." },
  "gene-resistance": { t: "gène de résistance", d: "Un gène porté par le plasmide, qui rend la bactérie capable de pousser en présence d’un antibiotique. Il voyage avec le gène utile : c’est lui qui permet de trier." },
  antibiotique: { t: "antibiotique", d: "Une substance qui arrête la croissance des bactéries, ou les tue. Une bactérie qui porte un gène de résistance à cet antibiotique y survit." },
  insuline: { t: "insuline", d: "Une petite protéine qui fait baisser la quantité de sucre dans le sang. Avant le génie génétique, on soignait les diabétiques avec l’insuline du pancréas de porcs ou de bovins (dès 1922). Une insuline humaine fabriquée par une bactérie apparaît en 1978 ; elle est mise sur le marché au début des années 1980. Pour aller plus loin : on part d’une copie de la partie codante du gène, non du gène entier." },
  "partie-codante": { t: "partie codante", d: "Les nucléotides d’un gène qui sont traduits en acides aminés, du codon d’initiation jusqu’au codon stop, qui termine la lecture sans donner d’acide aminé. La leçon dit « la partie codante du gène » : c’est elle qu’on transfère." },
  bt: { t: "Bacillus thuringiensis (Bt)", d: "Une bactérie du sol, découverte chez des vers à soie. Elle fabrique une protéine toxique pour certains insectes. Un maïs qui porte son gène fabrique cette protéine lui-même. Pour aller plus loin : la protéine se fixe à un récepteur de l’intestin de l’insecte." },
  desarme: { t: "plasmide désarmé", d: "Un plasmide Ti dont on a retiré les gènes qui font la galle, et où l’on a placé un gène utile. La bactérie reste capable de transférer son segment, sans rendre la plante malade." },
};
