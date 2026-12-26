/**
 * L'adresse du site et son ouverture aux moteurs de recherche : une seule source.
 *
 * - `SITE_URL` : l'adresse d'aperçu, en attendant le nom de domaine (décision du propriétaire).
 * - `SITE_OUVERT` : faux tant que le site est en construction. Le passer à vrai retire le
 *   `noindex` de toutes les pages et ouvre `robots.txt` : c'est un geste de lancement, décidé
 *   par le propriétaire.
 */
export const SITE_URL = "https://bac-pink.vercel.app";
export const SITE_OUVERT = false;

/**
 * Les pages déjà ouvertes se rouvrent sans réseau (ADR 0056). Pour TOUT éteindre si ça tourne mal : mettre `false` ici,
 * ou poser `NEXT_PUBLIC_HORS_LIGNE=0` dans Vercel, puis remettre en ligne. À la visite suivante, chaque appareil retire
 * le service et efface ses copies ; les réponses et les réglages de l'élève ne sont pas touchés.
 */
export const HORS_LIGNE: boolean = process.env.NEXT_PUBLIC_HORS_LIGNE !== "0";
