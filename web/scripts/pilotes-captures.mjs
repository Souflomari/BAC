/**
 * pilotes-captures — le paquet de captures d'une leçon pilote, produit une fois pour tous les relecteurs.
 *
 *   node scripts/pilotes-captures.mjs --pilote dipole-rl
 *        [--base http://localhost:3333]   (le serveur doit tourner : `npx next build` puis `npx next start -p 3333`)
 *        [--ecran 1280x800|390x844] [--theme clair|sombre] [--sortie dossier] [--etapes cle1,cle2]
 *        [--mauvaise]            répond faux une fois avant de répondre juste, et capture le « second essai »
 *        [--bande-largeur 640]   largeur d'une image de bande, en pixels (défaut 640 ; 6 images côte à côte)
 *        [--sans-bandes]         ni bande d'entrée ni bande de révélation (plus rapide : pour un coup d'œil)
 *
 * Pour chaque étape, dans l'ordre (NN = numéro de l'étape, cle = sa clé) :
 *   NN-cle-entree.png            l'étape posée, animation finie
 *   NN-cle-entree-bande.png      6 images de la scène seule, toutes les ~300 ms, EN MOUVEMENT RÉEL (no-preference)
 *   NN-cle-avant.png             (étape à question) la question posée, rien n'est répondu
 *   NN-cle-second-essai.png      (--mauvaise) après une réponse fausse : le retour, l'indice
 *   NN-cle-apres.png             après la bonne réponse, la révélation terminée
 *   NN-cle-revelation-bande.png  6 images de la scène seule pendant la révélation, en mouvement réel
 *   NN-cle-fin.png               (étape à lignes de calcul ou à geste) tout montré
 *   index.json                   par étape : la clé, le numéro, la question et ses options telles qu'affichées (laquelle
 *                                est juste : lue dans le moteur), TOUT le texte lisible à l'écran avant la réponse (texte
 *                                de la scène, titre de partie, panneau, et ce que l'étape précédente a laissé à l'écran),
 *                                puis le texte après la réponse.
 * Les étapes hors de --etapes sont parcourues en mouvement réduit (instantané) sans rien capturer.
 * Les bandes sont assemblées dans le navigateur (canvas) : aucune dépendance de plus (sharp n'est pas installé).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PILOTES, finAnimation, lancerNavigateur, lireEcran, optionArg, ouvrirLecon, parcourir } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const NOM = optionArg(args, "--pilote", null);
if (!NOM || !PILOTES.includes(NOM)) {
  console.error(`usage : node scripts/pilotes-captures.mjs --pilote <${PILOTES.join("|")}> [--base …] [--ecran 1280x800|390x844] [--theme clair|sombre] [--sortie dossier] [--etapes cle1,cle2] [--mauvaise]`);
  process.exit(2);
}
const BASE = optionArg(args, "--base", "http://localhost:3333");
const ECRAN = optionArg(args, "--ecran", "1280x800");
const [LARGEUR, HAUTEUR] = ECRAN.split("x").map(Number);
const THEME = optionArg(args, "--theme", "clair");
const SORTIE = optionArg(args, "--sortie", path.join(os.tmpdir(), "pilotes-captures", `${NOM}-${ECRAN}-${THEME}`));
const ETAPES = optionArg(args, "--etapes", null);
const SELECTION = ETAPES ? new Set(ETAPES.split(",").map((s) => s.trim()).filter(Boolean)) : null;
const MAUVAISE = args.includes("--mauvaise");
const BANDES = !args.includes("--sans-bandes");
const LARGEUR_IMAGE = Number(optionArg(args, "--bande-largeur", "640"));
const IMAGES = 6;
const PAS = 300;
fs.mkdirSync(SORTIE, { recursive: true });

const t0 = Date.now();
const navigateur = await lancerNavigateur();
const page = await ouvrirLecon(navigateur, BASE, NOM, { largeur: LARGEUR, hauteur: HAUTEUR, theme: THEME });
const atelier = await navigateur.newPage(); // une page vide où l'on colle les images en bande

const nn = (i) => String(i).padStart(2, "0");
const dort = (ms) => new Promise((r) => setTimeout(r, ms));
const fichiers = [];
const ecrire = async (ctx, suffixe, buf) => {
  const nom = `${nn(ctx.i)}-${ctx.cle}-${suffixe}.png`;
  fs.writeFileSync(path.join(SORTIE, nom), buf);
  (ctx.fichiers ||= []).push(nom);
  fichiers.push(nom);
};
const photo = (ctx, suffixe) => page.screenshot({ fullPage: true }).then((b) => ecrire(ctx, suffixe, b));

/** Six images de la scène seule, une toutes les ~300 ms (échéances absolues : la durée d'une capture ne décale pas la suivante). */
async function bande(ctx, suffixe) {
  if (!BANDES) return;
  const clip = await page.evaluate(() => {
    const r = document.querySelector("[data-pilote-scene]").getBoundingClientRect();
    const x = Math.max(0, r.left), y = Math.max(0, r.top);
    return { x, y, width: Math.min(innerWidth, r.right) - x, height: Math.min(innerHeight, r.bottom) - y };
  });
  const images = [];
  const instants = [];
  const depart = Date.now();
  for (let k = 0; k < IMAGES; k++) {
    const attente = depart + k * PAS - Date.now();
    if (attente > 0) await dort(attente);
    instants.push(Date.now() - depart);
    images.push((await page.screenshot({ clip, type: "png" })).toString("base64"));
  }
  const png = await atelier.evaluate(
    async ({ images, instants, clip, largeur }) => {
      const charge = (b64) => new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = ko; im.src = "data:image/png;base64," + b64; });
      const ims = await Promise.all(images.map(charge));
      const echelle = Math.min(1, largeur / ims[0].width);
      const w = Math.round(ims[0].width * echelle), h = Math.round(ims[0].height * echelle), bandeau = 22;
      const c = document.createElement("canvas");
      c.width = w * ims.length + 4 * (ims.length - 1);
      c.height = h + bandeau;
      const g = c.getContext("2d");
      g.fillStyle = "#888";
      g.fillRect(0, 0, c.width, c.height);
      ims.forEach((im, k) => {
        const x = k * (w + 4);
        g.drawImage(im, x, bandeau, w, h);
        g.fillStyle = "#222";
        g.fillRect(x, 0, w, bandeau);
        g.fillStyle = "#fff";
        g.font = "14px sans-serif";
        g.fillText(`image ${k + 1}/${ims.length} · ${(instants[k] / 1000).toFixed(1).replace(".", ",")} s`, x + 6, 16);
      });
      return c.toDataURL("image/png").split(",")[1];
    },
    { images, instants, clip, largeur: LARGEUR_IMAGE },
  );
  await ecrire(ctx, suffixe, Buffer.from(png, "base64"));
  ctx.instants = { ...(ctx.instants || {}), [suffixe]: instants };
}

const etapes = [];
const par = new Map();
const rec = (ctx) => {
  if (!par.has(ctx.cle)) {
    const e = { cle: ctx.cle, numero: ctx.i, question: ctx.info.question, pari: ctx.info.pari, verifie: ctx.info.verifie, lignes: ctx.info.lignes, geste: ctx.info.geste };
    par.set(ctx.cle, e);
    etapes.push(e);
  }
  return par.get(ctx.cle);
};
const texteEcran = (l) => ({ scene: l.scene, plaque: l.plaque, titrePartie: l.titrePartie, panneau: l.panneau });

const { total, blocages } = await parcourir(
  page,
  {
    mouvement: true,
    rejouerPremiere: true,
    mauvaise: MAUVAISE,
    entree: async (ctx) => {
      const e = rec(ctx);
      await bande(ctx, "entree-bande");
      await finAnimation(page);
      await dort(120); // les transitions CSS de fin de scène
      await photo(ctx, "entree");
      const l = await lireEcran(page);
      e.entree = texteEcran(l);
      const prec = ctx.prec;
      // ce que l'étape précédente a révélé et qui reste affiché : à relire, ce n'est pas le texte de CETTE étape
      e.entree.herite = prec ? l.scene.filter((x) => prec.final.scene.includes(x) && !prec.avantScene.includes(x)) : [];
    },
    avant: async (ctx) => {
      const e = rec(ctx);
      await dort(120);
      await photo(ctx, "avant");
      const l = await lireEcran(page);
      // j : l'indice de l'option dans le moteur. Le texte lu à l'écran aplatit KaTeX (le dénominateur d'une fraction
      // vient avant le numérateur dans le DOM : (√3 − 1)/(√3 + 1) se lit « 3+13−1 ») ; avec j, un lecteur retrouve le
      // texte du moteur dans l'ordre de l'écran (solveur-api, désaccord complexes-3 du 15 décembre).
      e.options = l.options.map((o) => ({ texte: o.t, juste: o.ok, j: o.j }));
      e.avantReponse = { ...texteEcran(l), herite: e.entree?.herite ?? [] };
    },
    secondEssai: async (ctx) => {
      const e = rec(ctx);
      await dort(150);
      await photo(ctx, "second-essai");
      const l = await lireEcran(page);
      e.secondEssai = { retour: l.retour, scene: l.scene, panneau: l.panneau };
    },
    apres: async (ctx) => {
      const e = rec(ctx);
      const debut = Date.now();
      if (ctx.info.reveal) await bande(ctx, "revelation-bande");
      const reste = (ctx.info.revealMs || 0) + 300 - (Date.now() - debut);
      if (reste > 0) await dort(reste);
      await photo(ctx, "apres");
      const l = await lireEcran(page);
      e.apresReponse = { retour: l.retour, apres: l.apres, scene: l.scene, plaque: l.plaque, panneau: l.panneau };
      if (!ctx.info.reveal) e.revelation = false;
    },
    fin: async (ctx) => {
      const e = rec(ctx);
      if (!ctx.info.question && !ctx.info.pari && ctx.derniere) {
        await dort(120);
        await photo(ctx, "fin");
      }
      const l = await lireEcran(page);
      if (!e.avantReponse) e.avantReponse = { ...texteEcran(l), herite: e.entree?.herite ?? [] };
      e.fichiers = ctx.fichiers;
      e.instants = ctx.instants;
      return { final: l, avantScene: (e.avantReponse || e.entree).scene };
    },
  },
  SELECTION,
);

// la structure complète, même pour les étapes non capturées : le numéro, la clé, la question
const meta = { pilote: NOM, ecran: ECRAN, theme: THEME, base: BASE, mauvaise: MAUVAISE, etapes: total, capturees: etapes.length, images: fichiers.length, duree_s: Math.round((Date.now() - t0) / 1000) };
fs.writeFileSync(path.join(SORTIE, "index.json"), JSON.stringify({ meta, blocages, erreursPage: page.erreurs, etapes }, null, 1));
await navigateur.close();
console.log(`pilotes-captures : ${NOM} ${ECRAN} ${THEME} — ${etapes.length} étape(s) sur ${total}, ${fichiers.length} image(s) dans ${SORTIE} (${meta.duree_s} s)`);
for (const b of blocages) console.log(`  ✗ ${b}`);
for (const m of page.erreurs) console.log(`  ✗ erreur de la page : ${m}`);
process.exit(blocages.length || page.erreurs.length ? 1 : 0);
