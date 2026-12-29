/**
 * fuites-ecran-analyse — la partie pure de pilotes-fuites-ecran.mjs : à partir de ce qui est lisible à
 * l'écran avant la réponse (scène, titre de partie, panneau hors options) et des options, trouver ce qui
 * donne la bonne réponse. Aucun navigateur ici : se teste avec `node --test`.
 *
 *   E1  un nombre distinctif de la bonne option (présent dans elle, dans aucun leurre) est écrit à l'écran ;
 *   E2  la bonne option entière, ou un segment d'au moins 12 caractères qui lui est propre (absent des
 *       leurres), est écrit à l'écran ;
 *   E3  (information) un leurre est éliminé par l'écran : son nombre distinctif n'y est écrit nulle part
 *       alors que celui de chacune des autres options y est.
 *
 * Normalisation : casse, espaces (insécables, fines), indices et exposants Unicode, virgule décimale,
 * signe moins typographique, écriture scientifique (2,5×10⁻³ → 2.5e-3), balises et marques LaTeX.
 */

const INDICES = "₀₁₂₃₄₅₆₇₈₉₊₋";
const EXPOSANTS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻";
const VERS_ASCII = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₊": "+", "₋": "-", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-" };
const TRIVIAUX = new Set(["10", "100", "1000"]);

/** Le texte sans balises, fiches de mots ni marques LaTeX, espaces ramenés à un seul. */
export function net(s) {
  return String(s ?? "")
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/[​­]/g, "")
    .replace(/[     ]/g, " ")
    .replace(/[$\\{}*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** La forme de comparaison : minuscules, exposants en ^, virgule décimale en point, plus d'indices. */
export function normaliser(s) {
  let t = net(s).toLowerCase().replace(/[’']/g, "'");
  // exposants Unicode : 10⁻³ → 10^-3
  t = t.replace(new RegExp(`[${EXPOSANTS}]+`, "g"), (m) => "^" + [...m].map((c) => VERS_ASCII[c]).join(""));
  // indices Unicode et _{…} / _x : ce sont des noms (u₁, I₀), jamais des valeurs
  t = t.replace(new RegExp(`[${INDICES}]+`, "g"), "").replace(/_\{?[a-z0-9]+\}?/g, "");
  t = t.replace(/[−–—]/g, "-").replace(/(\d)\s*[,.]\s*(\d)/g, "$1.$2");
  // 2.5 × 10^-3 → 2.5e-3 ; 10^-3 seul → 1e-3
  // 1,602 18 × 10−13 : constante en groupes de chiffres (fine insécable) → un seul nombre
  t = t.replace(/(\d\.\d{3,}) (\d{2,})(?= ?[×x*·])/g, "$1$2");
  t = t.replace(/(\d+(?:\.\d+)?)\s*[×x*·]\s*10-(\d+)/g, "$1e-$2");
  t = t.replace(/(\d+(?:\.\d+)?)\s*[×x*·]\s*10\^(-?\d+)/g, "$1e$2").replace(/(^|[^\d.e])10\^(-?\d+)/g, "$11e$2");
  return t;
}

/** Les nombres distinctifs d'un texte (entiers de moins de deux chiffres et 10, 100, 1000 exclus). */
export function nombres(s) {
  const t = normaliser(s)
    // « 1 000 » → 1000 ; un nom court suivi d'un chiffre (R2, t1, u0) est un nom, pas un nombre
    .replace(/(\d) (\d{3})(?!\d)/g, "$1$2")
    .replace(/\b[a-zα-ω]{1,3}\d\b/g, " ");
  const tous = t.match(/\d+(?:\.\d+)?(?:e-?\d+)?/g) || [];
  return [...new Set(tous.map((n) => n.replace(/^0+(?=\d)/, "")).filter((n) => !TRIVIAUX.has(n) && (/\./.test(n) || /e/.test(n) || n.replace(/\D/g, "").length >= 2)))];
}

/** Sans espaces ni ponctuation : pour chercher un segment dans un autre. */
export const compact = (s) => normaliser(s).replace(/[\s.,;:!?()«»"'\-–—=→^/|]+/g, "");

/** Les mots d'un texte normalisé (lettres, chiffres, point décimal et signe de l'exposant). */
const mots = (s) => normaliser(s).match(/[\p{L}\p{N}]+(?:[.^-][\p{L}\p{N}]+)*/gu) || [];
const contient = (haut, bas) => {
  for (let k = 0; k + bas.length <= haut.length; k++) if (bas.every((m, d) => haut[k + d] === m)) return true;
  return false;
};

/**
 * Les suites de mots de `a` (au moins `min` caractères, espaces non comptés) qui sont écrites telles quelles dans
 * `dans` et dans aucun des `sauf`. Par mots entiers : « pointe vers le haut », pas « pointeversle ».
 */
export function segmentsPropres(a, dans, sauf, min = 12) {
  const A = mots(a), D = mots(dans), S = sauf.map(mots);
  const res = [];
  for (let k = 0; k < A.length; k++) {
    let m = k;
    while (m < A.length && contient(D, A.slice(k, m + 1))) m++;
    const run = A.slice(k, m);
    if (run.length && run.join("").length >= min && !S.some((x) => contient(x, run))) res.push(run.join(" "));
  }
  // un segment contenu dans un autre plus long ne compte pas deux fois
  return res.filter((x, i) => !res.some((y, j) => j !== i && y.length > x.length && y.includes(x))).sort((x, y) => y.length - x.length);
}

/**
 * @param {{ zones: { nom: string, texte: string }[], options: { t: string, ok: boolean }[] }} q
 *   zones : ce qui est lisible hors options (« scène », « titre de partie », « panneau »)
 * @returns {{ code: "E1"|"E2"|"E3", niveau: "porte"|"info", msg: string }[]}
 */
export function analyserQuestion({ zones, options }) {
  const bonnes = options.filter((o) => o.ok);
  const leurres = options.filter((o) => !o.ok);
  if (bonnes.length !== 1 || leurres.length < 2) return [];
  const b = bonnes[0];
  const sortie = [];
  const jetons = zones.map((z) => ({ ...z, nb: new Set(nombres(z.texte)), c: compact(z.texte) }));
  const ecran = new Set(jetons.flatMap((z) => [...z.nb]));
  const autres = (o) => options.filter((x) => x !== o);
  const propres = (o) => nombres(o.t).filter((n) => !autres(o).some((x) => nombres(x.t).includes(n)));
  const virgule = (n) => n.replace(".", ",");

  // E1
  for (const n of propres(b)) {
    const ou = jetons.filter((z) => z.nb.has(n)).map((z) => z.nom);
    // une graduation d'axe (zone « graduations ») ne donne pas une réponse : information seulement
    const graduation = ou.length > 0 && ou.every((x) => x === "graduations");
    if (ou.length) sortie.push({ code: "E1", niveau: graduation ? "info" : "porte", msg: `le nombre ${virgule(n)} de la bonne réponse est écrit à l'écran (${ou.join(", ")}${graduation ? " : graduation d'axe seule, hors porte" : ""}) : « ${net(b.t).slice(0, 60)} »` });
  }

  // E2 : l'option entière (au moins 8 caractères utiles : « Oui » ne dit rien), puis un segment qui lui est propre
  const cb = compact(b.t);
  const entiere = cb.length >= 8 ? jetons.filter((z) => z.c.includes(cb)) : [];
  if (entiere.length) sortie.push({ code: "E2", niveau: "porte", msg: `la bonne réponse entière est écrite à l'écran (${entiere.map((z) => z.nom).join(", ")}) : « ${net(b.t).slice(0, 70)} »` });
  else {
    const seg = jetons.map((z) => ({ z, s: segmentsPropres(b.t, z.texte, leurres.map((o) => o.t))[0] })).filter((x) => x.s);
    if (seg.length) sortie.push({ code: "E2", niveau: "porte", msg: `un segment propre à la bonne réponse est écrit à l'écran (${seg.map((x) => x.z.nom).join(", ")}) : « ${seg[0].s} » dans « ${net(b.t).slice(0, 60)} »` });
  }

  // E3 : un leurre dont aucun nombre distinctif n'est à l'écran, alors que chacune des autres options a le sien
  const dist = options.map(propres);
  options.forEach((o, k) => {
    if (o.ok || !dist[k].length) return;
    const lesAutres = options.every((_, m) => m === k || (dist[m].length > 0 && dist[m].some((n) => ecran.has(n))));
    if (lesAutres && !dist[k].some((n) => ecran.has(n))) sortie.push({ code: "E3", niveau: "info", msg: `le leurre « ${net(o.t).slice(0, 50)} » est éliminé par l'écran : ${dist[k].map(virgule).join(" / ")} n'y est écrit nulle part, ceux des autres options y sont` });
  });
  return sortie;
}

/**
 * Un éclair : un texte de la scène lisible pendant l'entrée d'une question, absent quand elle est posée, et qui donne la
 * bonne réponse. `textes` : [texte, nombre d'images] ; `restent` : ce que l'écran montre une fois posé, et ce que
 * l'étape d'avant montrait déjà (l'élève l'a lu : ce n'est pas une fuite nouvelle). Une seule image ne se lit pas.
 */
export function eclairs({ textes, restent, options }) {
  const la = new Set([...restent].map(net));
  const passes = textes.filter(([t, k]) => k >= 2 && !la.has(net(t)));
  if (!passes.length) return [];
  const longs = analyserQuestion({ zones: [{ nom: "un instant, avant la question", texte: passes.map(([t]) => t).join(" · ") }], options }).filter((x) => x.niveau === "porte").map((x) => x.msg);
  if (longs.length) return longs;
  // une réponse courte (« jaune », « 9 − 7i ») : le texte entier, égal à la bonne option et à aucune autre
  const nu = (t) => normaliser(t).replace(/\s+/g, "").replace(/^[=≈]/, "");
  const b = options.find((o) => o.ok);
  return passes.filter(([t]) => b && nu(t).length > 1 && nu(t) === nu(b.t) && !options.some((o) => o !== b && nu(o.t) === nu(t)))
    .map(([t]) => `la bonne réponse est écrite à l'écran (un instant, avant la question) : « ${net(t)} »`);
}
