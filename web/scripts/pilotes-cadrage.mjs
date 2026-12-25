/**
 * pilotes-cadrage — le cadre de chaque scène : le rectangle qui contient tout ce qu'elle montre au fil de la leçon.
 *
 *   node scripts/pilotes-cadrage.mjs --base http://127.0.0.1:3981 [--pilote nom[,nom…]] --ecrire
 *   node scripts/pilotes-cadrage.mjs --porte            (sans --base : lance `next start` sur le build)
 *   --lot 1/3 : un tiers des leçons (la CI)
 *
 * POURQUOI. Les scènes sont dessinées sur une toile de 1000 × 720 avec de grandes marges : la figure n'occupait qu'une
 * partie de l'écran, et sur un téléphone ses textes tombaient à 6 px (audit du 24 décembre 2026). Le noyau cadre donc la toile
 * sur ce rectangle (`src/components/pilote/cadrages.json`), un par scène et par partie de la leçon (« scene@partie »), jamais par
 * étape : la figure ne change pas d'échelle pendant qu'on la suit.
 *
 * COMMENT. Dans le navigateur, chaque scène est posée dans tous ses états écrits (l'état d'arrivée de chaque étape, chaque
 * image de `seq`, chaque ligne de calcul, chaque révélation, chaque état que `etats` déclare pour un geste, ce que « comparer » révèle sur une réponse écrite) et l'on réunit les boîtes de ce qui est visible, à la
 * taille d'origine des textes (au téléphone, le noyau les remonte et les tient dans le cadre). Ce qu'un geste de l'élève fait paraître se déclare sur l'étape (`etats:[{p:{…}}]`) ; sinon `cadreToile`, sur l'étape ou la scène, l'emporte. Une marge entoure le tout ; un plancher évite de trop grossir.
 * --porte : une scène dont le contenu sort de son cadre écrit est un défaut (la figure serait coupée).
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PILOTES, WEB, duLot, lancerNavigateur, obtenirServeur, optionArg, ouvrirLecon } from "./lib/pilotes-ecran.mjs";

const FICHIER = path.join(WEB, "src/components/pilote/cadrages.json");
const args = process.argv.slice(2);
const SEULS = optionArg(args, "--pilote", null)?.split(",") ?? null;
for (const n of SEULS || []) if (!PILOTES.includes(n)) { console.error(`pilotes-cadrage : leçon inconnue « ${n} »`); process.exit(2); }
const lecons = duLot(PILOTES, optionArg(args, "--lot", null)).filter((p) => !SEULS || SEULS.includes(p));
const ECRIRE = args.includes("--ecrire"), PORTE = args.includes("--porte");
const MARGE = 18, L_MIN = 640, H_MIN = 430, TOL = 3;

/**
 * Dans la page : { scène: [x0, y0, x1, y1] } sur la toile d'origine. `tel` : la page est à la largeur d'un téléphone. Une
 * feuille de style y grossit parfois des textes. Seule compte alors la largeur des plus courts (les nombres d'un axe) :
 * une phrase, le noyau la réduit jusqu'à ce qu'elle tienne.
 */
async function mesurer(tel) {
  const racine = document.querySelector("[data-pilote]"), svg = racine.querySelector("[data-pilote-scene]");
  const { STEPS, scenes } = racine.__lecon;
  await document.fonts.ready;
  // une opacité en cours de transition se lirait à moitié
  document.head.appendChild(document.createElement("style")).textContent = "* { transition: none !important; animation: none !important }";
  svg.setAttribute("viewBox", "0 0 1000 720");
  const m = svg.getScreenCTM(), X = (x) => (x - m.e) / m.a, Y = (y) => (y - m.f) / m.d;
  const boites = {};
  const FORMES = "path,rect,circle,line,ellipse,polygon,polyline,text,image,use";
  const lire = (sc, cle) => {
    const memo = new Map([[sc.g, 1]]);
    const op = (el) => {
      if (memo.has(el)) return memo.get(el);
      const cs = getComputedStyle(el);
      const v = cs.display === "none" || cs.visibility === "hidden" ? 0 : Number(cs.opacity) * op(el.parentElement);
      memo.set(el, v);
      return v;
    };
    let b = boites[cle];
    for (const el of sc.g.querySelectorAll(FORMES)) {
      if (el.closest("defs,clipPath,mask,marker,pattern")) continue;
      if (el.tagName === "text" && !el.textContent.trim()) continue;
      if (tel) {
        if (el.tagName !== "text" || el.textContent.trim().length > 6) continue;
        // la taille de la feuille de style, sans le réglage du noyau, qui sait déjà tenir ses textes dans le cadre
        if (el.__mien != null) { el.style.removeProperty("font-size"); if (el.__orig) el.style.fontSize = el.__orig; }
      }
      if (op(el) < 0.04) continue;
      const cs = getComputedStyle(el);
      const plein = cs.fill !== "none" && Number(cs.fillOpacity) > 0.02 && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.fill);
      const trait = cs.stroke !== "none" && Number(cs.strokeOpacity) > 0.02 && parseFloat(cs.strokeWidth) > 0 && !/rgba\(0, 0, 0, 0\)/.test(cs.stroke);
      if (el.tagName !== "text" && el.tagName !== "image" && el.tagName !== "use" && !plein && !trait) continue;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      let q = [X(r.left), Y(r.top), X(r.right), Y(r.bottom)];
      // une courbe découpée ne compte que dans sa fenêtre
      for (let p = el; p && p !== svg; p = p.parentElement) {
        const c = /url\(["']?#([^"')]+)/.exec(p.getAttribute("clip-path") || p.style.clipPath || "");
        const f = c && svg.querySelector(`#${CSS.escape(c[1])} rect`);
        if (!f) continue;
        const M = p.getScreenCTM(), P = (x, y) => [X(M.a * x + M.c * y + M.e), Y(M.b * x + M.d * y + M.f)];
        const x = Number(f.getAttribute("x") || 0), y = Number(f.getAttribute("y") || 0);
        const [a0, b0] = P(x, y), [a1, b1] = P(x + Number(f.getAttribute("width")), y + Number(f.getAttribute("height")));
        q = [Math.max(q[0], a0), Math.max(q[1], b0), Math.min(q[2], a1), Math.min(q[3], b1)];
      }
      if (!(q[2] >= q[0] && q[3] >= q[1]) || !q.every(Number.isFinite)) continue;
      const e = trait && el.tagName !== "text" ? parseFloat(cs.strokeWidth) / 2 : 0;
      b = b ? [Math.min(b[0], q[0] - e), Math.min(b[1], q[1] - e), Math.max(b[2], q[2] + e), Math.max(b[3], q[3] + e)] : [q[0] - e, q[1] - e, q[2] + e, q[3] + e];
    }
    boites[cle] = b;
  };
  const tous = Object.values(scenes);
  const seule = (sc) => tous.forEach((x) => { x.g.style.transition = "none"; x.g.style.opacity = x === sc ? 1 : 0; });
  for (const st of STEPS) {
    const sc = scenes[st.scene];
    seule(sc);
    const p = { ...st.base }, poser = () => { sc.p = { ...p }; sc.render(); lire(sc, `${sc.id}@${st.beat}`); };
    poser();
    for (const f of [...(st.seq || []), ...(st.deriv || []), ...((st.pari && st.pari.reveal) || []), ...(st.etats || []), ...(st.redige ? [st.redige] : [])]) if (f.p) { Object.assign(p, f.p); poser(); }
    await new Promise((r) => setTimeout(r));
  }
  return boites;
}

const t0 = Date.now();
const serveur = await obtenirServeur(optionArg(args, "--base", null), Number(optionArg(args, "--port", "3953")));
const navigateur = await lancerNavigateur();
const cadres = JSON.parse(readFileSync(FICHIER, "utf8"));
const defauts = [], file = [...lecons];
await Promise.all(Array.from({ length: Math.min(Number(optionArg(args, "--parallele", "4")), file.length) }, async () => {
  while (file.length) {
    const nom = file.shift();
    let boites, page;
    try {
      page = await ouvrirLecon(navigateur, serveur.base, nom);
      boites = await page.evaluate(mesurer, false);
      await page.close();
      page = await ouvrirLecon(navigateur, serveur.base, nom, { largeur: 360, hauteur: 800 });
      for (const [id, t] of Object.entries(await page.evaluate(mesurer, true))) if (t && boites[id]) boites[id] = [Math.min(boites[id][0], t[0]), boites[id][1], Math.max(boites[id][2], t[2]), boites[id][3]];
    } catch (e) {
      defauts.push(`${nom} : non mesurée (${String(e.message).split("\n")[0]})`);
      continue;
    } finally {
      await page?.close();
    }
    const neuf = {};
    for (const [id, b] of Object.entries(boites)) {
      if (!b) continue;
      const ecrit = cadres[nom]?.[id];
      if (PORTE && ecrit) {
        const [x, y, l, h] = ecrit, depasse = Math.max(x - Math.max(b[0], 0), y - Math.max(b[1], 0), Math.min(b[2], 1000) - x - l, Math.min(b[3], 720) - y - h);
        if (depasse > TOL) defauts.push(`${nom}/${id} : le contenu sort du cadre de ${Math.round(depasse)} unités`);
      }
      let x0 = Math.max(0, b[0] - MARGE), y0 = Math.max(0, b[1] - MARGE), x1 = Math.min(1000, b[2] + MARGE), y1 = Math.min(720, b[3] + MARGE);
      const elargir = (a, z, min, max) => { if (z - a >= min) return [a, z]; const m = (a + z) / 2; a = Math.max(0, Math.min(max - min, m - min / 2)); return [a, a + min]; };
      [x0, x1] = elargir(x0, x1, L_MIN, 1000);
      [y0, y1] = elargir(y0, y1, H_MIN, 720);
      neuf[id] = [Math.floor(x0), Math.floor(y0), Math.ceil(x1 - x0), Math.ceil(y1 - y0)];
    }
    if (PORTE) for (const id of Object.keys(boites)) if (boites[id] && !cadres[nom]?.[id]) defauts.push(`${nom}/${id} : pas de cadre écrit (relancer avec --ecrire)`);
    if (ECRIRE) cadres[nom] = neuf;
  }
}));
await navigateur.close();
serveur.arreter();
if (ECRIRE) {
  const L = Object.keys(cadres).filter((n) => PILOTES.includes(n)).sort();
  writeFileSync(FICHIER, `{\n${L.map((n) => `  ${JSON.stringify(n)}: ${JSON.stringify(cadres[n])}`).join(",\n")}\n}\n`);
}
for (const d of defauts) console.log(`  ✗ ${d}`);
console.log(`pilotes-cadrage : ${lecons.length} leçon(s), ${defauts.length} défaut(s), ${Math.round((Date.now() - t0) / 1000)} s`);
process.exit(defauts.length ? 1 : 0);
