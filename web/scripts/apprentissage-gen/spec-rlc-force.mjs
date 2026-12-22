import { entete } from "./entete.mjs";
const T = (...r) => r.map((x) => `pc-sm 1.3.3.${x}`);
export default {
  nom: "RLC_FORCE", matiere: "physique", entete: entete("rlc-force", 8, false),
  nouvelles: [],
  caps: {
    PERIODE: T(5), REGIMES: T(15, 16), EFFICACE: T(18), PHASE: T(17), IMPEDANCE: T(18, 19), RESONANCE: T(20), RAPPEL: T(18, 20),
    BANDE: T(22), QUALITE: T(21), QR: T(21, 22), PINST: T(24), PMOY: T(25), FACTEUR: T(25, 26), ZR: T(18, 25, 26), DEMI: T(22, 25),
    MONTAGE: T(22), BAC_N0: T(20), BAC_N2: T(21), BAC_P: T(25), COPIE_Z: T(18),
  },
  q: {
    "sav-test": ["PERIODE", "-", "rlc.t0-lc", "i"],
    "libre-force": ["REGIMES", "-", "rlcf.entretien-regime-force", "rlcf.entretien-regime-force"],
    efficace: ["EFFICACE", "-", "rlcf.efficace-maximum", "rlcf.efficace-maximum"],
    phase: ["PHASE", "-", "rlcf.tau-constante-temps", "rlcf.deux-pi-oublie"],
    impedance: ["IMPEDANCE", "-", "rlcf.z-egale-rt", "rlcf.max-efficace-meles"],
    resonance: ["RESONANCE", "-", "rlcf.n0-mal-formee", "rlcf.n0-mal-formee"],
    rappel: ["RAPPEL", "-", "rlcf.z-independante-n", "rlcf.intensite-infinie"],
    bande: ["BANDE", "-", "rlcf.bande-i0-sur-2", "rlcf.demi-bande"],
    "facteur-q": ["QUALITE", "-", "rlcf.q-inverse", "rlcf.deux-pi-q"],
    "q-r": ["QR", "-", "rlcf.q-independant-r", "rlcf.q-inverse"],
    "p-inst": ["PINST", "-", "rlcf.p-instantanee-joule", "rlcf.cos-phi-oublie"],
    "p-moy": ["PMOY", "-", "rlcf.demi-oublie", "rlcf.cos-phi-oublie"],
    "facteur-puissance": ["FACTEUR", "-", "rlcf.cos-phi-oublie", "rlcf.degres-radians"],
    "z-r": ["ZR", "-", "rl.r-oubliee", "rlcf.intensite-infinie"],
    "demi-puissance": ["DEMI", "-", "rlcf.demi-puissance-mal-appliquee", "rlcf.bande-i0-sur-2"],
    montage: ["MONTAGE", "-", "rlcf.u-gbf-derive", "rlcf.u-gbf-derive"],
    bac: ["BAC_N0", "-", "rlcf.n0-depend-r", "rlcf.calculer-lu"],
    "bac2-n0": ["BAC_N0", "-", "rlcf.n0-depend-r", "rlcf.n0-depend-r"],
    "bac2-n2": ["BAC_N2", "-", "rlcf.n2-pris-pour-dn", "rlcf.n2-pris-pour-dn"],
    "bac2-p": ["BAC_P", "-", "rlcf.max-efficace-meles", "rlcf.cos-phi-racine2"],
    q1: ["BANDE", "-", "rlcf.demi-bande", "rlcf.bande-i0-sur-2"],
    q2: ["RAPPEL", "-", "rl.r-oubliee", "rlcf.intensite-infinie"],
    q3: ["COPIE_Z", "-", "rlcf.max-efficace-meles", "rlcf.z-egale-rt"],
  },
  g: {
    "force-n0": {
      "ω₀ pris pour N₀": "rlcf.deux-pi-q", "√(L/C) pris pour √(LC)": "rlc.t0-lc", "préfixe non converti": "i",
      "N₀ prise proportionnelle à 1/(LC)": "rlcf.n0-mal-formee", "N₀ calculée avec R": "rlcf.n0-depend-r", "π² oublié": "i",
      "N₀ prise proportionnelle à 1/L": "rlcf.n0-mal-formee", "N₀ croissante avec L": "rlcf.n0-mal-formee", "N₀ ne dépend pas de L": "rlcf.n0-mal-formee",
    },
    "force-phase": {
      "2π oublié": "rlcf.deux-pi-oublie", "τ/T inversé": "-", "constante de temps prise pour le décalage horaire": "rlcf.tau-constante-temps",
      "période lue sur une demi-période": "i", "avance et retard confondus": "-", "période non convertie": "i", "décalage ignoré": "-",
    },
    "force-impedance": {
      "valeurs maximale et efficace mêlées": "rlcf.max-efficace-meles", "Z = R + r hors résonance": "rlcf.z-egale-rt", "tension donnée pour l’impédance": "-", "Z hors résonance reprise à la résonance": "rlcf.z-independante-n",
      "unité de l’impédance": "-", "résistance de la bobine oubliée": "rl.r-oubliee", "impédance nulle à la résonance": "rlcf.intensite-infinie",
    },
    "force-resonance": {
      "fréquence propre prise pour celle du courant": "rlcf.freq-propre-courant", "les deux fréquences mêlées": "rlcf.freq-propre-courant", "excitateur et résonateur échangés": "-",
      "N₀ prise pour dépendante de R": "rlcf.n0-depend-r", "u et i en quadrature à la résonance": "rlcf.quadrature-resonance", "intensité infinie à la résonance": "rlcf.intensite-infinie",
      "tensions efficaces additionnées": "rlcf.tensions-additionnees",
      "opposition de phase à la résonance": "-", "intensité nulle à la résonance": "-", "surtension prise pour une erreur de mesure": "-",
    },
    "force-bande": {
      "I₀ lue au mauvais endroit": "i", "bande lue à I₀/2": "rlcf.bande-i0-sur-2", "demi-bande prise pour ΔN": "rlcf.demi-bande", "Q = ΔN/N₀": "rlcf.q-inverse",
      "résistance forte prise pour une résonance aiguë": "rlcf.r-grande-aigue", "Q prise indépendante de R": "rlcf.q-independant-r",
    },
    "force-puissance": {
      "cos φ oublié": "rlcf.cos-phi-oublie", "degrés et radians confondus": "rlcf.degres-radians", "valeurs maximales mêlées": "rlcf.max-efficace-meles",
      "p(t) prise égale à (R + r)·i²": "rlcf.p-instantanee-joule", "p(t) prise égale à U·I": "rlcf.cos-phi-oublie", "½ du produit des cosinus oublié": "rlcf.demi-oublie",
      "puissance moyenne prise pour nulle": "-", "cos φ = 1/√2 pris à la résonance": "rlcf.cos-phi-racine2", "intensité d’une autre fréquence reprise": "-",
    },
    "force-probleme": {
      "√(L/C) pris pour √(LC)": "rlc.t0-lc", "Z = R + r lue hors résonance": "rlcf.z-egale-rt", "valeurs maximales mêlées": "rlcf.max-efficace-meles",
      "bande lue à I₀/2": "rlcf.bande-i0-sur-2", "Q = ΔN/N₀": "rlcf.q-inverse", "N₂ prise égale à ΔN": "rlcf.n2-pris-pour-dn", "N₀ prise pour N₁": "rlcf.n2-pris-pour-dn",
      "cos φ = 1/√2 pris à la résonance": "rlcf.cos-phi-racine2",
    },
    "force-bobine": {
      "préfixe non converti": "i", "π² oublié": "i", "résistance de la bobine oubliée": "rl.r-oubliee", "u et i en quadrature à la résonance": "rlcf.quadrature-resonance", "déphasage maximal à la résonance": "rlcf.quadrature-resonance", "résistance forte prise pour une résonance aiguë": "rlcf.r-grande-aigue",
      "Q = ΔN/N₀": "rlcf.q-inverse", "Q prise indépendante de R": "rlcf.q-independant-r", "I₀ lue au mauvais endroit": "i",
    },
  },
};
