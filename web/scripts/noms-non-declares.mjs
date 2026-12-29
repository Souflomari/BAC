/**
 * noms-non-declares — les fichiers livrés au navigateur n'emploient que des noms qui existent.
 *
 *   node scripts/noms-non-declares.mjs [--porte]     (après `npm run build`)
 *
 * Le compresseur de Next 15.5 a produit, à partir d'un code juste, des « ox » que rien ne déclare : l'exercice des
 * montages de rlc-libre ne s'affichait plus, et ni les tests (qui lisent la source) ni le build ne le disaient.
 * Le compresseur est maintenant Terser (`next.config.mjs`) ; ce contrôle reste, pour lui comme pour le suivant.
 * Ce balayage relit chaque fichier construit et refuse tout nom libre qui n'est ni du navigateur ni de la liste connue.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Linter } from "eslint";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const racine = path.join(WEB, ".next", "static", "chunks");
//  Noms que les bibliothèques testent avant de s'en servir (autre moteur, outil de développement, API récente).
const CONNUS = new Set([
  "_N_E", "__REACT_DEVTOOLS_GLOBAL_HOOK__", "__THREE_DEVTOOLS__", "__magic__", "__nccwpck_require__",
  "ActiveXObject", "Bun", "Deno", "Float16Array", "PublicKeyCredential", "SuppressedError", "VideoFrame",
  "navigation", "trustedTypes", "setImmediate", "global",
]);

if (!fs.existsSync(racine)) {
  console.error("noms-non-declares : pas de build. Lance `npm run build`.");
  process.exit(1);
}
const fichiers = fs.readdirSync(racine, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && e.name.endsWith(".js"))
  .map((e) => path.relative(racine, path.join(e.parentPath ?? e.path, e.name)));
const linter = new Linter();
const defauts = [];
for (const f of fichiers) {
  const messages = linter.verify(fs.readFileSync(path.join(racine, f), "utf8"), {
    env: { browser: true, es2022: true },
    parserOptions: { ecmaVersion: 2022 },
    rules: { "no-undef": "error" },
  });
  const noms = new Set(messages.map((m) => m.message.match(/^'(.+)' is not defined/)?.[1] ?? `illisible : ${m.message}`));
  for (const n of noms) if (!CONNUS.has(n)) defauts.push(`${f} : ${n}`);
}
console.log(`noms-non-declares : ${fichiers.length} fichiers, ${defauts.length} défaut(s)`);
for (const d of defauts) console.log("  ✗ " + d);
if (fichiers.length === 0) process.exit(1);
if (process.argv.includes("--porte") && defauts.length) process.exit(1);
