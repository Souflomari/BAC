/**
 * recherche.ts — comparer ce que l'élève tape aux titres et aux mots du cours. Fonctions pures :
 * `CommandPalette` les emploie, `scripts/test-recherche.mjs` les vérifie.
 */

/** Accents pliés, casse pliée — « genetique » trouve « génétique ». */
export function normalise(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’ʼ]/g, "'").toLowerCase();
}

/**
 * Le filtre maison — substring STRICTE, jamais de sauts de lettres.
 *
 * Le scorer flou de cmdk assemble n'importe quelle requête en piochant des
 * lettres éparses ; nos values portent le nom long de la matière
 * (« …Sciences de la Vie et de la Terre »), ce qui suffit à compléter
 * presque tout — sondé : « atelier » classait une notion SVT devant l'Atelier
 * lui-même. Ici : chaque mot de la requête doit apparaître d'un bloc.
 * Prévisible, honnête, insensible aux accents.
 */
export function filtreNet(value: string, search: string): number {
  const v = normalise(value);
  const q = normalise(search).trim();
  if (!q) return 1;
  const mots = q.split(/\s+/);
  if (!mots.every((m) => v.includes(m))) return 0;
  const premier = mots[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (new RegExp(`^${premier}`).test(v)) return 3; // préfixe
  if (new RegExp(`[\\s-]${premier}`).test(v)) return 2; // début de mot
  return 1; // au milieu d'un mot
}

/** Le nombre de fautes entre deux mots : une lettre changée, oubliée, ajoutée, ou deux voisines échangées. */
function fautes(a: string, b: string): number {
  let avant: number[] = [];
  let ligne = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i];
    for (let j = 1; j <= b.length; j++) {
      suivante[j] = Math.min(ligne[j] + 1, suivante[j - 1] + 1, ligne[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) suivante[j] = Math.min(suivante[j], avant[j - 2] + 1);
    }
    avant = ligne;
    ligne = suivante;
  }
  return ligne[b.length];
}

/** Tous les mots des textes où l'on cherche, une fois chacun. */
export function motsDe(textes: string[]): string[] {
  return [...new Set(textes.flatMap((t) => normalise(t).split(/[^a-z0-9]+/)))].filter((m) => m.length >= 4);
}

/**
 * La recherche, ses fautes de frappe corrigées : « logarythme » devient « logarithme ». Un mot qui existe quelque part
 * n'est jamais touché, ni un mot de moins de quatre lettres ; un mot trop loin de tout est laissé tel quel. Le mot
 * peut être en cours de frappe : on le compare aussi au début des mots.
 */
export function corrige(recherche: string, vocabulaire: string[]): string {
  return normalise(recherche)
    .trim()
    .split(/\s+/)
    .map((mot) => {
      if (mot.length < 4 || !/^[a-z]+$/.test(mot) || vocabulaire.some((v) => v.includes(mot))) return mot;
      const permis = mot.length >= 8 ? 2 : 1;
      let meilleur = mot;
      let cout = permis + 1;
      for (const v of vocabulaire) {
        // la première lettre est presque toujours juste : elle évite les rapprochements absurdes
        if (v[0] !== mot[0] || v.length < mot.length - permis) continue;
        const entier = fautes(mot, v);
        const debut = v.length > mot.length ? fautes(mot, v.slice(0, mot.length)) + 0.5 : Infinity;
        const c = Math.min(entier, debut);
        if (c < cout) {
          cout = c;
          meilleur = entier <= debut ? v : v.slice(0, mot.length);
        }
      }
      return meilleur;
    })
    .join(" ");
}
