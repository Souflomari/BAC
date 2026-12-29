/**
 * mode.ts — les comptes sont-ils ouverts ? Un seul interrupteur, dans le code.
 *
 * Reportés par le propriétaire (22 décembre 2026 ; ADR 0046 : lancement sans compte). L'aperçu avait pourtant
 * `NEXT_PUBLIC_AUTH_MODE=live` : « Se connecter » menait à une vraie création de compte, pendant que la page
 * Confidentialité disait qu'il n'y en a pas (audit du 25 décembre). La variable d'environnement ne suffit donc plus :
 * rien ne s'ouvre tant que `COMPTES_OUVERTS` est faux. L'ouvrir est sa décision, avec la page Confidentialité.
 */
export const COMPTES_OUVERTS = false;

export type AuthMode = "off" | "mock" | "live";

/** Lu à la construction du site (variable publique de Next), jamais à la requête. */
export function modeCompte(): AuthMode {
  const demande = process.env.NEXT_PUBLIC_AUTH_MODE;
  if (demande === "mock") return "mock";
  return COMPTES_OUVERTS && demande === "live" ? "live" : "off";
}
