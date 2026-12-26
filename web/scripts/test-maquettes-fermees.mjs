/**
 * test-maquettes-fermees.mjs — la page de travail /pilote/maquettes : 404 en production, ouverte en développement et
 * pour le contrôle qui en a besoin (PAGES_DE_TRAVAIL=1).
 *   node --test scripts/test-maquettes-fermees.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import path from "node:path";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true });
const Layout = jiti(path.join(WEB, "src/app/pilote/maquettes/layout.ts")).default;

const avec = (env, f) => {
  const avant = { NODE_ENV: process.env.NODE_ENV, PAGES_DE_TRAVAIL: process.env.PAGES_DE_TRAVAIL };
  const poser = (e) => { for (const [k, v] of Object.entries(e)) if (v === undefined) delete process.env[k]; else process.env[k] = v; };
  poser(env);
  try { return f(); } finally { poser(avant); }
};

test("les maquettes sont fermées en production, ouvertes ailleurs", () => {
  const rendre = () => Layout({ children: "ouvert" });
  avec({ NODE_ENV: "production", PAGES_DE_TRAVAIL: undefined }, () => assert.throws(rendre, /NEXT_HTTP_ERROR_FALLBACK;404/));
  avec({ NODE_ENV: "production", PAGES_DE_TRAVAIL: "1" }, () => assert.equal(rendre(), "ouvert"));
  avec({ NODE_ENV: "development", PAGES_DE_TRAVAIL: undefined }, () => assert.equal(rendre(), "ouvert"));
});
