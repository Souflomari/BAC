/**
 * /sw.js — le service worker (lib/hors-ligne/service.js), ou son arrêt quand HORS_LIGNE est éteint. Écrit au build :
 * aucune exécution côté serveur. Les couleurs de la page « hors ligne » viennent des jetons, pas d'une copie.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { HORS_LIGNE } from "@/lib/site";
import { themes } from "@/lib/tokens";

export const dynamic = "force-static";

const NOMS = ["surface-base", "text-primary", "text-secondary", "text-on-accent", "border-subtle", "accent"];

export function GET() {
  const lire = (f: string) => readFileSync(path.join(process.cwd(), "src/lib/hors-ligne", f), "utf8");
  const couleurs = Object.values(themes)
    .map((t) => `${t.selector}{${NOMS.map((n) => `--color-${n}:${t.vars[`--color-${n}`]}`).join(";")}}`)
    .join("");
  const code = HORS_LIGNE ? lire("service.js").replace('"__COULEURS__"', () => JSON.stringify(couleurs)) : lire("arret.js");
  return new Response(code, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" } });
}
