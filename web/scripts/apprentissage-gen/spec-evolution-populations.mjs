import { entete } from "./entete.mjs";
const AGIR = ["svt-svt 4.2.1", "svt-sma 2.2.4"], EFFET = ["svt-svt 4.2.2", "svt-sma 2.2.5"], ESPECE = ["svt-svt 4.3.1", "svt-sma 2.2.6"];
export const NOUVELLES = [
  "ep.individu-adapte", "ep.milieu-cree-allele", "ep.hasard-cree", "ep.derive-selection", "ep.cause-facteur", "ep.fondateur-migration", "ep.sens-retourne",
  "ep.sans-avantage", "ep.migration-moyenne", "ep.reproduction-oubliee", "ep.bon-partout", "ep.recessif-elimine", "ep.tri-sans-effet", "ep.elimines-comptes",
  "ep.individus-alleles", "ep.taille-inversee", "ep.diversite-revient", "ep.parts-migration", "ep.expliquer-decrire", "ep.periode-sautee", "ep.description-vague",
  "ep.espece-ressemblance", "ep.fertile-oublie", "ep.espece-population",
];
export default {
  nom: "EVOLUTION_POPULATIONS", matiere: "svt", entete: entete("evolution-populations", 9, false),
  nouvelles: NOUVELLES,
  caps: { AGIR, EFFET, ESPECE },
  q: {
    "savoir": ["", "-", "gp.dominant-envahit", "gp.equilibre-p-q-egaux"],
    "chaine": ["AGIR", "-", "ep.individu-adapte", "ep.milieu-cree-allele"],
    "fixation": ["AGIR", "-", "ep.hasard-cree", "-", "-"],
    "rappel": ["EFFET", "-", "ep.individu-adapte", "ep.milieu-cree-allele"],
    "atoll": ["AGIR", "-", "ep.milieu-cree-allele", "ep.derive-selection"],
    "fondateurs": ["AGIR", "ep.fondateur-migration", "ep.fondateur-migration", "-", "ep.taille-inversee"],
    "distinguer": ["AGIR", "-", "ep.derive-selection", "-"],
    "espece": ["ESPECE", "-", "ep.espece-ressemblance", "ep.espece-ressemblance"],
    "definition": ["ESPECE", "-", "ep.fertile-oublie", "ep.espece-population"],
    "bac-decrire": ["EFFET", "-", "ep.expliquer-decrire", "ep.periode-sautee"],
    "bac-chaine": ["EFFET", "-", "-", "ep.sans-avantage"],
    "bac-addo": ["EFFET", "-", "ep.derive-selection", "ep.cause-facteur"],
    "seul-decrire": ["EFFET", "-", "ep.expliquer-decrire", "ep.description-vague"],
    "seul-synthese": ["EFFET", "-", "ep.bon-partout", "-"],
  },
  g: {
    "quel-facteur": { "un facteur choisi sans indice": "-", "dérive et sélection confondues": "ep.derive-selection", "la cause donnée à la place du facteur": "ep.cause-facteur", "l’effet fondateur pris pour une migration": "ep.fondateur-migration", "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele", "le sens de la migration ou de la dérive retourné": "ep.sens-retourne", "l’effet de la taille lu à l’envers": "ep.taille-inversee", "deux populations crues égales après une migration": "-" },
    "chaine-a-completer": { "l’individu qui s’adapte": "ep.individu-adapte", "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele", "la reproduction oubliée dans la chaîne": "ep.reproduction-oubliee" },
    "decrire-ou-expliquer": { "une valeur lue au mauvais endroit": "i", "une période sautée": "ep.periode-sautee", "une description sans valeurs": "ep.description-vague", "une explication à la place d’une description": "ep.expliquer-decrire" },
    "ile-et-continent": { "les parts de la migration échangées": "ep.parts-migration", "une migration qui mènerait à la moyenne": "ep.migration-moyenne", "la part d’origine oubliée": "ep.parts-migration", "le sens de la migration ou de la dérive retourné": "ep.sens-retourne" },
    "recessif-cache": { "les individus comptés à la place des allèles": "ep.individus-alleles", "un tri des phénotypes cru sans effet sur les allèles": "ep.tri-sans-effet", "un allèle récessif cru vite éliminé": "ep.recessif-elimine", "les allèles des éliminés encore comptés": "ep.elimines-comptes" },
    "lire-des-traces": { "l’effet de la taille lu à l’envers": "ep.taille-inversee", "dérive et sélection confondues": "ep.derive-selection", "un facteur choisi sans indice": "-" },
    "goulot": { "les individus comptés à la place des allèles": "ep.individus-alleles", "la diversité crue revenue avec l’effectif": "ep.diversite-revient", "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele" },
    "type-bac": { "une valeur lue au mauvais endroit": "i", "une explication à la place d’une description": "ep.expliquer-decrire", "une description sans valeurs": "ep.description-vague", "un caractère cru bon partout": "ep.bon-partout", "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele", "l’individu qui s’adapte": "ep.individu-adapte", "dérive et sélection confondues": "ep.derive-selection", "la cause donnée à la place du facteur": "ep.cause-facteur" },
    "espece-ou-population": { "l’espèce et la population confondues": "ep.espece-population", "l’espèce jugée à la ressemblance ou au lieu": "ep.espece-ressemblance", "la descendance fertile oubliée": "ep.fertile-oublie" },
  },
};
