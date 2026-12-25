/**
 * test-revision.mjs — « À revoir aujourd'hui » (`lib/revision.ts`) : ce qu'on repose à l'élève, et ce qu'on ne lui
 * repose pas. Vrais catalogues et vrais gabarits ; journaux fabriqués ici.
 *
 * Depuis `web/` :   node --test scripts/test-revision.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const de = (p) => jiti(path.join(WEB, "src", p));
const { revisionDuJour, questionPosable, MAX_DU_JOUR } = de("lib/revision.ts");
const { aDejaRepondu, jourMaroc, quand } = de("lib/revision-legere.ts");
const { jourDe, analyser } = de("lib/apprentissage.ts");
const { LECONS, CATALOGUE } = de("lib/apprentissage-catalogue/index.ts");
const { CHARGEURS_CATALOGUE } = de("lib/apprentissage-catalogue/chargeurs.ts");
const { repriseLecon } = de("lib/reprise-lecon.ts");
const { juger } = de("components/revision/juger.ts");
const { CATALOGUE: EXERCICES } = de("components/pilote/exercices/catalogue.js");
const { hasard } = de("components/pilote/exercices/hasard.js");

const NOW = new Date("2026-12-25T10:00:00Z");
let n = 0;
const ev = (jours, o) => ({ v: 1, id: `e${++n}`, t: new Date(NOW.getTime() - jours * 86_400_000 + n * 1000).toISOString(), seance: `s${jours}`, ...o });
const exo = (jours, notion, gabarit, juste, plus = {}) => ev(jours, { type: "exo_reponse", notion, gabarit, graine: 7, question: 0, qtype: "nombre", essai: 1, juste, erreur: null, ...plus });
const catalogues = (...noms) => LECONS.filter((l) => noms.includes(l.lecon));
const G = (lecon, k = 0) => Object.keys(catalogues(lecon)[0].gabarits)[k];

test("les chargeurs du catalogue disent les mêmes leçons que l'index, et rendent les mêmes objets", async () => {
  assert.deepEqual(Object.keys(CHARGEURS_CATALOGUE).sort(), LECONS.map((l) => l.lecon).sort());
  for (const l of LECONS) assert.equal((await CHARGEURS_CATALOGUE[l.lecon]()).lecon, l.lecon);
});

test("journal vide, abîmé, ou seulement des étapes lues : rien à revoir, on ne l'invente pas", () => {
  for (const j of [[], null, "abîmé", [null, 3, {}], [ev(3, { type: "lecon_etape", notion: "suites", cle: "x", index: 3, total: 30 })]])
    assert.deepEqual(revisionDuJour(j, catalogues("suites"), NOW), { questions: [], faites: 0 });
  assert.equal(aDejaRepondu([ev(3, { type: "lecon_etape", notion: "suites" })], NOW.getTime()), false);
});

test("ce qui a été travaillé aujourd'hui attend demain", () => {
  const j = [exo(0, "suites", G("suites"), false)];
  assert.equal(aDejaRepondu(j, NOW.getTime()), false);
  assert.equal(revisionDuJour(j, catalogues("suites"), NOW).questions.length, 0);
});

test("une question manquée hier revient aujourd'hui, la même", () => {
  const r = revisionDuJour([exo(1, "suites", G("suites", 1), false, { question: 1 })], catalogues("suites"), NOW);
  assert.deepEqual(r.questions[0], { lecon: "suites", gabarit: G("suites", 1), question: 1, motif: "manquee", jours: 1 });
});

test("manquée puis réussie : elle n'est plus « manquée »", () => {
  const g = G("suites");
  const r = revisionDuJour([exo(5, "suites", g, false), exo(1, "suites", g, true, { graine: 9 })], catalogues("suites"), NOW);
  assert.ok(r.questions.every((q) => q.motif === "vue"));
});

test("réussie il y a quatre jours : un retour, sur un autre exercice du même point s'il existe", () => {
  const r = revisionDuJour([exo(4, "radioactivite", G("radioactivite"), true)], catalogues("radioactivite"), NOW);
  assert.ok(r.questions.length >= 1);
  assert.equal(r.questions[0].motif, "vue");
  assert.equal(r.questions[0].jours, 4);
});

test("une question de leçon manquée revient par un exercice du même point", () => {
  const l = catalogues("radioactivite")[0];
  const [cle, q] = Object.entries(l.questions).find(([, x]) => x.capacites.length && x.juste !== null);
  const r = revisionDuJour([ev(2, { type: "lecon_reponse", notion: "radioactivite", cle, nature: "question", option: (q.juste + 1) % q.options.length, essai: 1, juste: false })], [l], NOW);
  assert.equal(r.questions[0].motif, "manquee");
  assert.ok(l.gabarits[r.questions[0].gabarit].capacites.some((c) => q.capacites.includes(c)));
});

const beaucoup = () => ["suites", "radioactivite", "dipole-rc", "limites", "meiose"].flatMap((l, i) => [exo(2 + i, l, G(l), false), exo(2 + i, l, G(l, 1), false)]);
const cinq = () => catalogues("suites", "radioactivite", "dipole-rc", "limites", "meiose");

test("trois questions au plus, de trois leçons différentes quand c'est possible", () => {
  const r = revisionDuJour(beaucoup(), cinq(), NOW);
  assert.equal(r.questions.length, MAX_DU_JOUR);
  assert.equal(new Set(r.questions.map((q) => q.lecon)).size, 3);
});

test("la révision se termine : chaque question jouée est retirée, et au bout de trois c'est fini pour la journée", () => {
  const j = beaucoup();
  for (let k = 0; k < MAX_DU_JOUR; k++) {
    const r = revisionDuJour(j, cinq(), NOW);
    assert.equal(r.faites, k);
    assert.equal(r.questions.length, MAX_DU_JOUR - k);
    const q = r.questions[0];
    j.push({ ...exo(0, q.lecon, q.gabarit, k !== 1, { question: q.question, graine: 100 + k }), type: "revision_reponse" });
  }
  assert.deepEqual(revisionDuJour(j, cinq(), NOW), { questions: [], faites: 3 });
  // le lendemain, on recommence, et celle qui a été manquée revient
  const demain = revisionDuJour(j, cinq(), new Date(NOW.getTime() + 86_400_000));
  assert.equal(demain.faites, 0);
  assert.equal(demain.questions.length, MAX_DU_JOUR);
});

test("la filière resserre : rien hors de son programme", () => {
  const j = beaucoup();
  const r = revisionDuJour(j, cinq(), NOW, "sm-b");
  for (const q of r.questions) assert.ok(cinq().find((l) => l.lecon === q.lecon).gabarits[q.gabarit].capacites.some((c) => /^(maths-sm|pc-sm|svt-sma) /.test(c)), q.gabarit);
});

test("le modèle lit la révision ; la reprise de leçon, non", () => {
  const g = G("suites");
  const rev = { ...exo(1, "suites", g, true), type: "revision_reponse" };
  assert.equal(analyser([rev], CATALOGUE, { maintenant: NOW }).lecture.evenements, 1);
  const r = repriseLecon([{ type: "lecon_etape", notion: "limites", index: 4, total: 33 }, rev], () => true);
  assert.equal(r.href, "/pilote/limites");
});

test("les deux découpages du jour s'accordent, minuit au Maroc compris", () => {
  for (const t of ["2026-12-24T22:59:59Z", "2026-12-24T23:00:00Z", "2026-12-25T00:30:00Z"]) assert.equal(jourMaroc(Date.parse(t)), jourDe(Date.parse(t)));
  assert.equal(quand("manquee", 1), "manquée hier");
  assert.equal(quand("vue", 4), "vue il y a 4 jours");
});

test("une question qui s'appuie sur la précédente ne se pose pas seule", () => {
  assert.equal(questionPosable([{ q: "a" }, { q: "En déduire la limite." }], 1), 0);
  assert.equal(questionPosable([{ q: "a" }, { q: "Quelle est la raison de la suite ?" }], 1), 1);
  assert.equal(questionPosable([{ q: "a" }], 4), 0);
});

test("juger : la bonne réponse de chaque question de chaque gabarit est acceptée, une option fausse refusée", () => {
  for (const [lecon, exos] of Object.entries(EXERCICES))
    for (const x of exos)
      for (const q of x.gen(hasard(4242)).questions) {
        const ou = `${lecon}/${x.id}`;
        if (q.type === "qcm") {
          const bon = q.options.findIndex((o) => o.ok);
          assert.equal(juger(q, { choix: bon, saisie: "" }).juste, true, ou);
          assert.equal(juger(q, { choix: (bon + 1) % q.options.length, saisie: "" }).juste, false, ou);
        } else {
          assert.equal(juger(q, { choix: null, saisie: String(q.reponse).replace(".", ",") }).juste, true, ou);
          assert.equal(juger(q, { choix: null, saisie: "" }), null, ou);
        }
      }
});
