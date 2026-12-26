// Usage (depuis web/) : node --no-warnings scripts/exercices-zero-accepte.mjs
// Pour chaque question numérique de chaque gabarit : 0 est-il accepté alors que la réponse n'est pas nulle ?
// Et : la tolérance absolue dépasse-t-elle 30 % de la réponse ? (une tolérance plus large que la réponse accepte n'importe quoi de petit)
import { CATALOGUE } from "../src/components/pilote/exercices/catalogue.js";
import { hasard } from "../src/components/pilote/exercices/hasard.js";
import { proche } from "../src/components/pilote/exercices/nombre.js";
const N = 300;
for (const [pilote, liste] of Object.entries(CATALOGUE)) {
  for (const [k, ex] of liste.entries()) {
    const vus = new Map();
    for (let g = 1; g <= N; g++) {
      let t; try { t = ex.gen(hasard(g)); } catch { continue; }
      (t.questions || []).forEach((q, i) => {
        if (q.type !== "nombre" || !Number.isFinite(q.reponse) || q.reponse === 0) return;
        const tol = q.tol || {};
        const zero = proche(0, q.reponse, tol);
        const large = tol.abs != null && tol.abs > 0.3 * Math.abs(q.reponse);
        if (!zero && !large) return;
        const cle = `${pilote} ex ${k + 1} (${ex.id}) q${i + 1}`;
        const v = vus.get(cle) || { zero: 0, large: 0, ex: null };
        if (zero) v.zero++; if (large) v.large++;
        if (!v.ex) v.ex = `graine ${g} : réponse ${q.reponse}, tol ${JSON.stringify(tol)}${q.unite ? ", " + q.unite : ""}`;
        vus.set(cle, v);
      });
    }
    for (const [cle, v] of vus) console.log(`${cle} : 0 accepté ${v.zero}/${N}, tol.abs > 30 % de la réponse ${v.large}/${N} — ${v.ex}`);
  }
}
