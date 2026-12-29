// @ts-nocheck
/**
 * Les exercices de la leçon « Compter un tirage » (dénombrement). Format : voir modele.js.
 * Chaque compte est calculé deux fois, par la formule et en écrivant tous les tirages un à un (`deux`, denombrement-outils.js) :
 * un tirage où les deux ne s'accordent pas s'arrête, et le vérificateur (scripts/pilotes-exercices.mjs) en rejoue des centaines.
 *
 * Six gabarits, dans l'ordre de la leçon : reconnaître le modèle ; calculer une combinaison ; une urne à deux couleurs ; « au moins »
 * et les places ; la couleur et le nombre ; la forme du bac. Un tirage est refait tant qu'un événement est certain ou impossible.
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sexp 2.5.1 et 2.5.2, maths-sm 2.3.1 et 2.3.2.
 */
import { arr, comb, fact, puis, tirages, compte, deux, simp } from "../denombrement-outils.js";

const MOD = ["maths-sexp 2.5.1", "maths-sm 2.3.1"], PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"];
const S = "simultane", X = "successif", RE = "remise";
const E = {
  somme: "choix qui se suivent ajoutés", remise: "avec et sans remise confondus", ordre: "ordre compté à tort", oubli: "ordre oublié", divise: "division par p au lieu de p!", inverse: "base et exposant échangés",
  zero: "zéro façon de ne rien prendre", parmi: "p et n échangés ou décalés", quotient: "haut et bas comptés différemment", cas: "cas séparés multipliés ou oubliés", couleurs: "couleurs prises pour des cas égaux",
  contraire: "contraire mal pris", places: "places oubliées", union: "tirages communs comptés deux fois", inter: "intersection mal lue", double: "même tirage compté plusieurs fois", impossible: "cas impossible gardé", seul: "un seul tirage au lieu de plusieurs",
};
const Ct = (n, p) => `C_{${n}}^{${p}}`, At = (n, p) => `A_{${n}}^{${p}}`;
const nTex = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
const fr = (a, b) => { const [u, v] = simp(a, b); return v === 1 ? String(u) : `\\dfrac{${nTex(u)}}{${nTex(v)}}`; };
/** a/b = c/d, ou a/b seul quand la fraction est déjà simplifiée */
const frS = (a, b) => (simp(a, b)[0] === a ? `\\dfrac{${nTex(a)}}{${nTex(b)}}` : `\\dfrac{${nTex(a)}}{${nTex(b)}}=${fr(a, b)}`);
const prod = (n, p) => Array.from({ length: p }, (_, i) => n - i).join("\\times ");
const tirer = (f, bon = () => true) => { for (let i = 0; i < 900; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("denombrement : aucun tirage valide"); };
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
/** les pièges distincts de la réponse et entre eux */
const pieges = (rep, L, ecart) => L.reduce((a, [v, fb, erreur]) => (Number.isFinite(v) && Math.abs(v - rep) > ecart && a.every((p) => Math.abs(p.v - v) > ecart) ? [...a, { v, fb, erreur }] : a), []);
const entier = (q, reponse, L, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.01 }, indice, pieges: pieges(reponse, L, 0.5) });
const PROBA = " (une fraction, ou une valeur à $0{,}001$ près)";
const proba = (q, a, b, L, indice) => ({ type: "nombre", q: q + PROBA, reponse: a / b, tol: { abs: 0.001 }, indice, pieges: pieges(a / b, L.map(([v, fb, e]) => [v, v > 1 ? `${fb} Et une probabilité ne dépasse jamais 1.` : fb, e]), 0.002) });
const urne = (...L) => L.flatMap(([k, c, n]) => Array.from({ length: k }, () => ({ c, n })));
const nb = (t, c) => t.filter((b) => b.c === c).length;
const meme = (t) => t.every((b) => b.c === t[0].c);
const mot = (k) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][k];
const lesBoules = (k, c) => `${mot(k)} ${k > 1 ? `${c}s` : c}`;
const DIT = { [S]: "simultanément", [X]: "successivement et sans remise", [RE]: "successivement et avec remise" };

/* ---------- les situations du premier gabarit : [modèle, énoncé, question] ---------- */
const SITUATIONS = [
  [RE, (n, p) => `Un code est une suite de ${mot(p)} symboles, pris parmi ${mot(n)}. On peut utiliser deux fois le même symbole.`, "Combien de codes différents ?"],
  [RE, (n, p) => `Un cadenas a ${mot(p)} roues. Chaque roue porte les mêmes ${mot(n)} lettres.`, "Combien de réglages différents ?"],
  [RE, (n, p) => `On tire une carte parmi ${mot(n)}, on la note, on la remet. On le fait ${mot(p)} fois.`, "Combien de suites de cartes différentes ?"],
  [X, (n, p) => `${n === 1 ? "" : mot(n)[0].toUpperCase() + mot(n).slice(1)} coureurs sont en finale. On affiche les ${mot(p)} premiers, dans l’ordre d’arrivée.`, "Combien d’affichages différents ?"],
  [X, (n, p) => `Une association a ${mot(n)} membres. Elle choisit ${mot(p)} personnes pour ${mot(p)} postes ${p > 2 ? "tous " : ""}différents.`, "Combien de répartitions différentes ?"],
  [X, (n, p) => `On range ${mot(p)} livres sur une étagère, de gauche à droite. On les prend parmi ${mot(n)} livres.`, "Combien de rangements différents ?"],
  [S, (n, p) => `Une classe envoie un groupe de ${mot(p)} élèves au concours. Il y a ${mot(n)} volontaires.`, "Combien de groupes différents ?"],
  [S, (n, p) => `Un jus mélange ${mot(p)} fruits différents. On a ${mot(n)} sortes de fruits.`, "Combien de jus différents ?"],
  [S, (n, p) => `Dans un sac de ${mot(n)} billes numérotées, on prend une poignée de ${mot(p)} billes.`, "Combien de poignées différentes ?"],
];
const MODELES = { [RE]: "L’ordre compte, et un même choix peut revenir", [X]: "L’ordre compte, et un même choix ne revient pas", [S]: "L’ordre ne compte pas, et un choix ne revient pas" };

export const EXERCICES = [
  /* 1 — reconnaître le modèle */
  {
    id: "quel-modele", titre: "Reconnaître la situation, puis compter", niveau: 1, capacites: MOD,
    erreurs: [E.remise, E.ordre, E.oubli, E.somme, E.inverse, E.divise],
    gen(h) {
      const [m, dit, qu] = h.pick(SITUATIONS), p = h.pick(m === RE ? [2, 3, 3] : [2, 3, 3, 4]), n = tirer(() => h.int(5, 9), (x) => x > p + 1 && !(x === 5 && p === 2) && (m === RE ? puis(x, p) : m === X ? arr(x, p) : comb(x, p)) <= 1000);
      const R = puis(n, p), A = arr(n, p), C = comb(n, p), N = deux(m === RE ? R : m === X ? A : C, tirages(n, p, m).length);
      const fb = {
        [RE]: { t: m === X ? "Ce qui est pris n’est plus libre pour le choix suivant." : "Rien ne peut être pris deux fois ici.", e: E.remise },
        [X]: { t: m === RE ? "Le même choix peut revenir : relis l’énoncé." : "Change l’ordre : obtiens-tu un résultat différent ? Ici, non.", e: m === RE ? E.remise : E.ordre },
        [S]: { t: "Change l’ordre : tu obtiens un résultat différent. L’ordre compte.", e: E.oubli },
      };
      const P = { [RE]: [R, `$${n}^{${p}}$ laisse reprendre ce qui est déjà pris.`, E.remise], [X]: [A, m === RE ? "Tu as enlevé un choix à chaque fois. Ici, tout reste possible." : "Tu as compté plusieurs fois le même choix, dans des ordres différents.", m === RE ? E.remise : E.ordre], [S]: [C, "Tu as oublié l’ordre. Ici, il compte.", E.oubli] };
      return {
        enonce: `<p>${dit(n, p)}</p>`,
        questions: [
          qcm(h, "Quelle phrase décrit cette situation ?", MODELES[m], [RE, X, S].filter((k) => k !== m).map((k) => [MODELES[k], fb[k].t, fb[k].e]), "Deux questions : peut-on reprendre la même chose ? Changer l’ordre change-t-il le résultat ?"),
          entier(qu, N, [...[RE, X, S].filter((k) => k !== m).map((k) => P[k]), [n * p, `Tu as fait $${n}\\times ${p}$. Ce sont ${mot(p)} choix qui se suivent, avec un facteur chacun.`, E.somme], [puis(p, n), m === RE ? `C’est $${p}^{${n}}$ : le nombre de choix va en bas, le nombre de fois en haut.` : `C’est $${p}^{${n}}$ : ${mot(n)} choix parmi ${mot(p)}. Ici, on fait ${mot(p)} choix parmi ${mot(n)}.`, E.inverse], ...(m === S ? [[A / p, `Tu as divisé par ${p}. Il faut diviser par $${p}!=${fact(p)}$, le nombre d’ordres.`, E.divise]] : [])], m === S ? "Compte d’abord comme si l’ordre comptait. Puis demande-toi combien de fois chaque résultat a été compté." : "Écris le nombre de choix pour le premier, puis pour le deuxième, et ainsi de suite."),
        ],
        correction: m === RE ? [{ tex: `${Array(p).fill(n).join("\\times ")}=${n}^{${p}}=${nTex(R)}`, r: `Il y a ${p} choix qui se suivent, et ${n} possibilités à chaque fois.` }]
          : m === X ? [{ tex: `${At(n, p)}=${prod(n, p)}=${nTex(A)}`, r: "L’ordre compte, et rien ne revient : une possibilité de moins à chaque choix." }]
          : [{ tex: `${At(n, p)}=${prod(n, p)}=${nTex(A)}`, r: "D’abord comme si l’ordre comptait." }, { tex: `${Ct(n, p)}=\\dfrac{${nTex(A)}}{${p}!}=\\dfrac{${nTex(A)}}{${fact(p)}}=${nTex(C)}`, r: `L’ordre ne compte pas : chaque choix a été compté $${p}!=${fact(p)}$ fois.` }],
      };
    },
  },

  /* 2 — calculer une combinaison */
  {
    id: "combinaison", titre: "Calculer une combinaison à la main", niveau: 1, capacites: MOD,
    erreurs: [E.ordre, E.divise, E.parmi, E.zero],
    gen(h) {
      const p = h.pick([3, 3, 4]), n = h.int(p === 4 ? 7 : 6, p === 4 ? 9 : 12), C = deux(comb(n, p), tirages(n, p, S).length), A = arr(n, p);
      const [n2, p2] = tirer(() => [h.int(8, 12), h.int(6, 10)], ([a, b]) => a !== n && a - b >= 1 && a - b <= 3 && b > a - b + 1), q2 = n2 - p2;
      const m = tirer(() => h.int(5, 12), (x) => x !== n && x !== n2), z = h.pick(["0", "1", "m"]), v = z === "0" ? 0 : z === "1" ? 1 : m, r3 = comb(m, v);
      return {
        enonce: "<p>Calcule sans touche de combinaison. Les trois questions sont indépendantes.</p>",
        questions: [
          entier(`Que vaut $${Ct(n, p)}$ ?`, C, [[A, `$${prod(n, p)}$ compte aussi l’ordre. Il faut encore diviser.`, E.ordre], [A / p, `Tu as divisé par ${p}. Il faut diviser par $${p}!=${fact(p)}$, le nombre d’ordres.`, E.divise], [n * p, "Tu as multiplié les deux nombres de l’écriture. Ils n’ont pas le même rôle.", E.parmi]], "Compte d’abord avec ordre. Combien de fois chaque groupe est-il alors compté ?"),
          qcm(h, `Quelle écriture est égale à $${Ct(n2, p2)}$ ?`, `$${Ct(n2, q2)}$`, [
            [`$${Ct(p2, q2)}$`, `Le nombre du bas ne change pas : on choisit toujours parmi ${n2}.`, E.parmi],
            [`$${Ct(n2, q2 + 1)}$`, `En prendre ${p2} parmi ${n2}, c’est en laisser ${n2} − ${p2}. Refais cette soustraction.`, E.parmi],
            [`$${Ct(p2, q2 + 1)}$`, `Le nombre du bas reste ${n2}. Et la soustraction ${n2} − ${p2} est à refaire.`, E.parmi]], "Choisir ceux qu’on prend, c’est choisir ceux qu’on laisse. Combien en laisse-t-on ?"),
          entier(`Que vaut $${Ct(m, v)}$ ?`, r3, z === "0" ? [[0, "Il y a une façon de ne rien prendre : laisser tout.", E.zero], [m, "Tu as compté les façons d’en prendre un seul.", E.parmi]] : z === "1" ? [[1, `Un seul objet, oui. Mais lequel ? Il y en a ${m}.`, E.parmi]] : [[m, "Tu as compté les façons d’en prendre un seul. Ici, on les prend tous.", E.parmi], [fact(m), "Tu as compté les ordres. Une poignée n’a pas d’ordre.", E.ordre]], "Imagine une poignée : combien d’objets y mets-tu, et combien de façons as-tu de le faire ?"),
        ],
        correction: [
          { tex: `${Ct(n, p)}=\\dfrac{${prod(n, p)}}{${prod(p, p)}}=\\dfrac{${nTex(A)}}{${fact(p)}}=${nTex(C)}`, r: `${p} facteurs en haut, puis on divise par $${p}!$.` },
          { tex: `${Ct(n2, p2)}=${Ct(n2, q2)}`, r: `En prendre ${p2}, c’est en laisser ${q2}.` },
          { tex: `${Ct(m, v)}=${r3}`, r: z === "0" ? "Une seule façon de ne rien prendre." : z === "1" ? "Autant de façons que d’objets." : "Une seule façon de tout prendre." },
        ],
      };
    },
  },

  /* 3 — une urne à deux couleurs */
  {
    id: "deux-couleurs", titre: "Une urne à deux couleurs", niveau: 2, capacites: [...MOD, ...PRO],
    erreurs: [E.quotient, E.cas, E.couleurs, E.remise, E.contraire, E.places, E.somme, E.seul],
    gen(h) {
      const k = h.pick([2, 2, 3]), m = h.pick([S, X]), trop = k === 2 ? [2 / 3, 1 / 2] : [1 / 2, 1 / 4], [r, b] = tirer(() => [h.int(k, 6), h.int(k, 5)], ([x, y]) => x !== y && x + y >= 5 && x + y <= 10 && trop.every((v) => Math.abs((comb(x, k) + comb(y, k)) / comb(x + y, k) - v) > 0.004)), n = r + b; // une erreur visée ne tombe jamais sur la réponse
      const f = m === S ? comb : arr, T = m === S ? Ct : At, AT = m === S ? At : Ct, g = m === S ? arr : comb, U = urne([r, "r"], [b, "b"]);
      const O = deux(f(n, k), tirages(n, k, m).length), RR = deux(f(r, k), compte(U, k, m, (t) => nb(t, "r") === k)), BB = deux(f(b, k), compte(U, k, m, (t) => nb(t, "b") === k)), M = deux(RR + BB, compte(U, k, m, meme));
      return {
        enonce: `<p>Une urne contient ${mot(r)} boules rouges et ${mot(b)} boules bleues, indiscernables au toucher. On tire au hasard ${mot(k)} boules, ${DIT[m]}.</p>`,
        questions: [
          qcm(h, `Quelle ligne donne la probabilité d’avoir ${mot(k)} rouges ?`, `$\\dfrac{${T(r, k)}}{${T(n, k)}}$`, [
            [`$\\dfrac{${AT(r, k)}}{${T(n, k)}}$`, "Le haut et le bas ne sont pas comptés de la même façon : l’un avec ordre, l’autre sans.", E.quotient],
            [`$\\dfrac{${T(r, 1)}}{${T(n, 1)}}$`, `C’est la probabilité de tirer une rouge en une seule fois. Ici, il en faut ${mot(k)}.`, E.seul],
            [`$\\dfrac{${T(r, k)}}{${AT(n, k)}}$`, "Le haut et le bas ne sont pas comptés de la même façon : l’un avec ordre, l’autre sans.", E.quotient]], "Compte d’abord tous les tirages. Puis compte les tirages qui conviennent, de la même façon."),
          proba(`Quelle est la probabilité d’avoir ${mot(k)} boules de la même couleur ?`, M, O, [
            [RR / O, "Tu as compté les rouges seulement. Les bleues conviennent aussi.", E.cas], [BB / O, "Tu as compté les bleues seulement. Les rouges conviennent aussi.", E.cas], [(RR * BB) / O, "Tu as multiplié deux cas séparés. Ici, on les ajoute.", E.cas], [(RR * BB) / (O * O), "Tu as multiplié deux cas séparés. Ici, on les ajoute.", E.cas], [(g(r, k) + g(b, k)) / O, "Le haut et le bas ne sont pas comptés de la même façon.", E.quotient],
            [trop[0], "Les mélanges de couleurs n’ont pas la même chance. Compte des boules.", E.couleurs], [trop[1], "Rouge et bleue n’ont pas la même chance : il n’y a pas autant de boules de chaque.", E.couleurs], [(r ** k + b ** k) / n ** k, "Tu as remis chaque boule. Ici, une boule tirée ne revient pas.", E.remise]], "Deux cas séparés : toutes rouges, ou toutes bleues."),
          proba("Quelle est la probabilité que les deux couleurs soient présentes ?", O - M, O, [
            [M / O, "C’est l’événement contraire.", E.contraire], ...(k === 2 ? [[(r + b) / O, "Une rouge puis une bleue : deux choix qui se suivent. On multiplie.", E.somme], ...(m === X ? [[(r * b) / O, "Tu as compté rouge puis bleue. Il y a aussi bleue puis rouge.", E.places]] : [])] : [])], "Quel est l’événement contraire ? Tu viens de le rencontrer."),
        ],
        correction: [
          { tex: `\\text{Card }\\Omega=${T(n, k)}=${nTex(O)}`, r: m === S ? "Tirage simultané : sans ordre." : "Tirages successifs, sans remise : avec ordre." },
          { tex: `p(${mot(k)}\\text{ rouges})=\\dfrac{${T(r, k)}}{${T(n, k)}}=${frS(RR, O)}`.replace(mot(k) + "\\text{ rouges}", `\\text{${mot(k)} rouges}`), r: "Le haut est compté comme le bas." },
          { tex: `p(\\text{même couleur})=\\dfrac{${T(r, k)}+${T(b, k)}}{${T(n, k)}}=\\dfrac{${nTex(RR)}+${nTex(BB)}}{${nTex(O)}}=${frS(M, O)}`, r: "Toutes rouges, ou toutes bleues : on ajoute." },
          { tex: `p(\\text{deux couleurs})=1-${fr(M, O)}=${fr(O - M, O)}`, r: "C’est le contraire de « une seule couleur »." },
        ],
      };
    },
  },

  /* 4 — au moins, au plus, exactement deux : trois tirages successifs */
  {
    id: "au-moins", titre: "Trois tirages successifs, et une phrase à traduire", niveau: 2, capacites: [...MOD, ...PRO],
    erreurs: [E.contraire, E.places, E.remise],
    gen(h) {
      const m = h.pick([X, RE]), aucune = h.pick([true, false]), [r, b] = tirer(() => [h.int(3, 5), h.int(3, 5)], ([x, y]) => x !== y), n = r + b, f = m === X ? arr : puis;
      const U = urne([r, "r"], [b, "b"]), O = deux(f(n, 3), tirages(n, 3, m).length), q = (j) => compte(U, 3, m, (t) => nb(t, "r") === j), N = [0, 1, 2, 3].map(q);
      deux(f(b, 3), N[0]); deux(f(r, 3), N[3]); const une = f(r, 2) * b; deux(3 * une, N[2]);
      const ev = aucune ? "au moins une rouge" : "au plus deux rouges", k = aucune ? 0 : 3, bon = O - N[k];
      const autre = m === X ? puis : arr, kc = aucune ? b : r;
      const facteurs = (x) => (m === X ? prod(x, 3) : `${x}^{3}`);
      return {
        enonce: `<p>Une urne contient ${mot(r)} boules rouges et ${mot(b)} boules bleues, indiscernables au toucher. On tire au hasard trois boules, ${DIT[m]}. On note $A$ : « obtenir ${ev} ».</p>`,
        questions: [
          qcm(h, "Quel est l’événement contraire de $A$ ?", aucune ? "Obtenir trois bleues" : "Obtenir trois rouges", aucune
            ? [["Obtenir trois rouges", "Avec trois rouges, $A$ est réalisé.", E.contraire], ["Obtenir une seule rouge", "Avec une rouge, $A$ est déjà réalisé.", E.contraire]]
            : [["Obtenir trois bleues", "Sans aucune rouge, $A$ est réalisé : zéro ne dépasse pas deux.", E.contraire], ["Obtenir deux rouges", "Avec deux rouges, $A$ est réalisé : deux ne dépasse pas deux.", E.contraire]], "Écris les nombres de rouges possibles : 0, 1, 2, 3. Pour lesquels $A$ échoue-t-il ?"),
          proba("Que vaut $p(A)$ ?", bon, O, [
            [N[k] / O, "C’est la probabilité du contraire. Il reste une soustraction.", E.contraire], [N[aucune ? 1 : 2] / O, aucune ? "C’est « exactement une rouge ». « Au moins une » accepte aussi deux ou trois rouges." : "C’est « exactement deux rouges ». « Au plus deux » accepte aussi zéro ou une rouge.", E.contraire], [(N[aucune ? 3 : 0] + (N[1] + N[2]) / 3) / O, "Tu as ajouté les cas un par un, sans les places : avec une ou deux rouges, il y a trois ordres de couleurs.", E.places], [1 - N[aucune ? 1 : 2] / O, "Tu as pris un autre événement pour le contraire. Écris les nombres de rouges où $A$ échoue.", E.contraire], [1 - N[aucune ? 3 : 0] / O, "Ce n’est pas le contraire de $A$ : avec ce tirage, $A$ est réalisé.", E.contraire],
            [1 - autre(kc, 3) / autre(n, 3), m === X ? "Tu as remis chaque boule. Ici, une boule tirée ne revient pas." : "Tu as gardé chaque boule tirée. Ici, on la remet.", E.remise]], "Passe par le contraire : un seul cas à compter."),
          proba("Quelle est la probabilité d’obtenir exactement deux rouges ?", N[2], O, [
            [une / O, "Tu as compté rouge, rouge, bleue. La bleue peut aussi sortir en premier ou en deuxième.", E.places], [(6 * une) / O, "Tu as compté six ordres. Échanger les deux rouges est déjà compté : seule la place de la bleue change.", E.places],
            [(3 * autre(r, 2) * b) / autre(n, 3), m === X ? "Tu as remis chaque boule. Ici, une boule tirée ne revient pas." : "Tu as gardé chaque boule tirée. Ici, on la remet.", E.remise]], "Compte d’abord rouge, rouge, bleue. Puis cherche les places possibles de la bleue."),
        ],
        correction: [
          { tex: `\\text{Card }\\Omega=${facteurs(n)}=${nTex(O)}`, r: m === X ? "L’ordre compte, et une boule tirée ne revient pas." : "L’ordre compte, et la boule est remise à chaque fois." },
          { tex: `p(A)=1-\\dfrac{${facteurs(kc)}}{${nTex(O)}}=1-\\dfrac{${nTex(N[k])}}{${nTex(O)}}=${fr(bon, O)}`, r: aucune ? "Le contraire d’« au moins une rouge », c’est « aucune rouge » : trois bleues." : "Le contraire d’« au plus deux rouges », c’est « trois rouges »." },
          { tex: `3\\times(${r}\\times ${m === X ? r - 1 : r}\\times ${b})=${nTex(N[2])}`, r: "La bleue sort en premier, en deuxième ou en troisième : trois places. Pour chaque place, le produit entre parenthèses." },
          { tex: `p(\\text{deux rouges})=${frS(N[2], O)}` , r: "On divise par le nombre de tirages possibles." },
        ],
      };
    },
  },

  /* 5 — la couleur et le nombre */
  {
    id: "couleur-et-nombre", titre: "Des boules de couleur, avec un nombre", niveau: 2, capacites: PRO,
    erreurs: [E.union, E.inter, E.cas, E.couleurs, E.ordre, E.somme],
    gen(h) {
      const k = h.pick([2, 2, 3]);
      const t = tirer(() => {
        const [r1, r2, b1, b2] = k === 2 ? [h.int(1, 3), h.int(2, 4), h.int(1, 3), h.int(2, 3)] : [h.int(1, 3), h.int(3, 4), h.int(1, 2), h.int(3, 4)];
        const U = urne([r1, "r", 1], [r2, "r", 2], [b1, "b", 1], [b2, "b", 2]), n = U.length; if (n > 10) return null;
        const r = r1 + r2, b = b1 + b2, u = r1 + b1, d = r2 + b2, mn = (x) => x.every((y) => y.n === x[0].n);
        const O = deux(comb(n, k), tirages(n, k, S).length), A = deux(comb(r, k) + comb(b, k), compte(U, k, S, meme)), B = deux(comb(u, k) + comb(d, k), compte(U, k, S, mn));
        const I = deux(comb(r1, k) + comb(r2, k) + comb(b1, k) + comb(b2, k), compte(U, k, S, (x) => meme(x) && mn(x))), J = deux(A + B - I, compte(U, k, S, (x) => meme(x) || mn(x)));
        const s = k + 1, SO = deux(comb(u, k - 1) * d, compte(U, k, S, (x) => x.reduce((a, y) => a + y.n, 0) === s));
        return { r1, r2, b1, b2, n, r, b, u, d, O, A, B, I, J, s, SO };
      }, (x) => x && x.I > 2 && x.J < x.O && x.A !== x.B && x.r !== x.b && x.A * x.B !== x.I * x.O && !(k === 3 && x.u === 3));
      const { r1, r2, b1, b2, n, r, b, u, d, O, A, B, I, J, s, SO } = t;
      const liste = (x, y) => [...Array(x).fill(1), ...Array(y).fill(2)].join(" ; ");
      return {
        enonce: `<p>Une urne contient ${mot(r)} boules rouges qui portent les nombres $${liste(r1, r2)}$, et ${mot(b)} boules bleues qui portent les nombres $${liste(b1, b2)}$. Elles sont indiscernables au toucher.</p><p>On tire au hasard et simultanément ${mot(k)} boules.</p><p>$A$ : « elles ont la même couleur ». $B$ : « elles portent le même nombre ».</p>`,
        questions: [
          entier("Combien de tirages réalisent $A$ ?", A, [[comb(r, k) * comb(b, k), "Tu as multiplié deux cas séparés. Toutes rouges, ou toutes bleues : on ajoute.", E.cas], [comb(r, k), "Tu as oublié les tirages tout bleus.", E.cas], [comb(b, k), "Tu as oublié les tirages tout rouges.", E.cas], [arr(r, k) + arr(b, k), "Le tirage est simultané : l’ordre ne compte pas.", E.ordre]], "Oublie les nombres. Compte les tirages tout rouges, puis les tirages tout bleus."),
          entier("Combien de tirages réalisent $A$ et $B$ à la fois ?", I, [[A + B, "Tu as ajouté les deux listes. On cherche les tirages qui sont dans les deux.", E.inter], [A * B, "$A$ et $B$ portent sur les mêmes boules : ce ne sont pas deux choix qui se suivent.", E.inter], [comb(r2, k) + comb(b2, k), "Regarde aussi les boules qui portent 1.", E.cas], [2, `Deux couleurs, oui. Mais avec un même nombre, il y a plusieurs façons de choisir ${mot(k)} boules.`, E.couleurs]], "Fais des paquets de boules identiques : même couleur et même nombre."),
          proba("Que vaut $p(A \\cup B)$ ?", J, O, [[(A + B) / O, "Les tirages communs sont comptés deux fois. Retire-les une fois.", E.union], [(A + B - 2 * I) / O, "Tu as retiré les tirages communs deux fois. Il faut les garder une fois.", E.union], [I / O, "C’est « à la fois ». Ici, l’un ou l’autre suffit.", E.inter]], "Compte aussi les tirages qui réalisent $B$. Puis pense aux tirages communs."),
          entier(`Combien de tirages ont une somme des nombres égale à $${s}$ ?`, SO, [[1, "Une seule écriture de la somme, oui. Mais plusieurs boules portent le même nombre.", E.couleurs], ...(k === 2 ? [[u + d, "Un choix parmi les 1, puis un choix parmi les 2 : on multiplie.", E.somme]] : [[comb(u, 2) + d, "Deux boules parmi les 1, puis une parmi les 2 : on multiplie.", E.somme], [u * d, "Une boule qui porte 1 et une boule qui porte 2 : la somme fait seulement 3.", E.cas]])], "Écris d’abord les nombres qu’il faut tirer. Puis choisis les boules."),
        ],
        correction: [
          { tex: `\\text{Card }\\Omega=${Ct(n, k)}=${O}`, r: "Tirage simultané : sans ordre." },
          { tex: `\\text{Card }A=${Ct(r, k)}+${Ct(b, k)}=${comb(r, k)}+${comb(b, k)}=${A}`, r: "Toutes rouges, ou toutes bleues." },
          { tex: `\\text{Card }B=${comb(u, k) ? `${Ct(u, k)}+` : ""}${Ct(d, k)}=${comb(u, k) ? `${comb(u, k)}+${comb(d, k)}=` : ""}${B}`, r: `${mot(u)[0].toUpperCase() + mot(u).slice(1)} boules portent 1, et ${mot(d)} portent 2.${comb(u, k) ? "" : ` Il n’y a pas ${mot(k)} boules qui portent 1.`}` },
          { tex: `\\text{Card}(A\\cap B)=${[r1, r2, b1, b2].filter((x) => x >= k).map((x) => Ct(x, k)).join("+")}=${[r1, r2, b1, b2].filter((x) => x >= k).map((x) => comb(x, k)).join("+")}=${I}`, r: `Même couleur et même nombre : un paquet à la fois.${[r1, r2, b1, b2].some((x) => x < k) ? ` Un paquet de moins de ${mot(k)} boules ne donne rien.` : ""}` },
          { tex: `p(A\\cup B)=\\dfrac{${A}+${B}-${I}}{${O}}=${frS(J, O)}`, r: "Les tirages communs étaient dans les deux listes." },
          { tex: `${k === 2 ? `${u}\\times ${d}` : `${Ct(u, 2)}\\times ${d}`}=${SO}`, r: k === 2 ? `La somme ${s} : une boule qui porte 1 et une boule qui porte 2.` : `La somme ${s} : deux boules qui portent 1 et une boule qui porte 2.` },
        ],
      };
    },
  },

  /* 6 — la forme du bac */
  {
    id: "type-bac", titre: "Trois couleurs, trois boules : la forme du bac", niveau: 3, capacites: [...MOD, ...PRO],
    erreurs: [E.double, E.cas, E.impossible, E.contraire, E.ordre, E.divise, E.quotient, E.somme],
    gen(h) {
      const [r, v, j] = tirer(() => [h.int(3, 6), h.int(2, 4), h.int(1, 2)], ([x, y, z]) => x + y + z >= 8 && x + y + z <= 10 && x !== y && y !== z && x * y * z !== comb(x, 3) + comb(y, 3) && !(x === 6 && y === 3)), n = r + v + j;
      const U = urne([r, "r"], [v, "v"], [j, "j"]), O = deux(comb(n, 3), tirages(n, 3, S).length), M = deux(comb(r, 3) + comb(v, 3), compte(U, 3, S, meme));
      const D = deux(comb(r, 2) * (n - r) + comb(r, 3), compte(U, 3, S, (t) => nb(t, "r") >= 2)), T = deux(r * v * j, compte(U, 3, S, (t) => new Set(t.map((x) => x.c)).size === 3));
      deux(comb(r, 2) * (n - r), compte(U, 3, S, (t) => nb(t, "r") === 2));
      return {
        enonce: `<p>Une urne contient ${mot(n)} boules : ${lesBoules(r, "rouge")}, ${lesBoules(v, "verte")} et ${lesBoules(j, "jaune")}, indiscernables au toucher. On tire au hasard et simultanément trois boules de l’urne.</p>`,
        questions: [
          entier("Combien de tirages sont possibles ?", O, [[arr(n, 3), "Tu as compté avec ordre. « Simultanément » : l’ordre ne compte pas.", E.ordre], [arr(n, 3) / 3, "Tu as divisé par 3. Trois boules se rangent de $3!=6$ façons.", E.divise]], "Quel mot de l’énoncé dit comment on tire ?"),
          proba("Quelle est la probabilité d’obtenir trois boules de même couleur ?", M, O, [
            ...[1, 2].map((x) => [(M + x) / O, v < 3 ? "Trois jaunes, ou trois vertes : il n’y a pas assez de boules. Ces cas ne comptent pas." : `Il n’y a ${j === 1 ? "qu’" : "que "}${lesBoules(j, "jaune")} : un tirage de trois jaunes est impossible.`, E.impossible]), ...(comb(v, 3) ? [[comb(r, 3) / O, "Trois vertes conviennent aussi.", E.cas], [comb(v, 3) / O, "Trois rouges conviennent aussi.", E.cas], [(comb(r, 3) * comb(v, 3)) / O, "Tu as multiplié deux cas séparés. Ici, on les ajoute.", E.cas]] : []), [(arr(r, 3) + arr(v, 3)) / O, "Le haut est compté avec ordre, le bas sans ordre.", E.quotient]], "Prends les couleurs une par une. Pour chacune, a-t-on assez de boules ?"),
          qcm(h, "Quelle ligne compte les tirages d’au moins deux rouges ?", `$${Ct(r, 2)}\\times ${Ct(n - r, 1)}+${Ct(r, 3)}$`, [
            [`$${Ct(r, 2)}\\times ${Ct(n - 2, 1)}+${Ct(r, 3)}$`, "La troisième boule peut être rouge dans le premier terme. Les trios de rouges sont donc comptés plusieurs fois.", E.double],
            [`$${Ct(r, 2)}+${Ct(n - r, 1)}+${Ct(r, 3)}$`, "Deux rouges, puis une autre boule : ce sont deux choix qui se suivent. On multiplie.", E.somme]], "Sépare deux cas : exactement deux rouges, puis exactement trois."),
          proba("Quelle est la probabilité d’obtenir au moins deux boules de même couleur ?", O - T, O, [
            [T / O, "C’est la probabilité du contraire : trois couleurs différentes.", E.contraire], [M / O, "« Au moins deux » accepte aussi exactement deux boules de même couleur.", E.contraire], [1 - M / O, "Le contraire de « trois de même couleur » n’est pas « au moins deux de même couleur ».", E.contraire], [(O - T - M) / O, "C’est exactement deux. Trois boules de même couleur conviennent aussi.", E.contraire]], "Dans quels tirages cet événement échoue-t-il ?"),
        ],
        correction: [
          { tex: `\\text{Card }\\Omega=${Ct(n, 3)}=\\dfrac{${prod(n, 3)}}{6}=${O}`, r: `Tirage simultané : trois boules parmi ${mot(n)}, sans ordre.` },
          { tex: `p(\\text{même couleur})=\\dfrac{${Ct(r, 3)}${comb(v, 3) ? `+${Ct(v, 3)}` : ""}}{${O}}=${comb(v, 3) ? `\\dfrac{${comb(r, 3)}+${comb(v, 3)}}{${O}}=` : ""}${frS(M, O)}`, r: comb(v, 3) ? "Trois rouges, ou trois vertes. Trois jaunes : impossible." : "Trois rouges seulement. Il n’y a pas assez de vertes, ni de jaunes." },
          { tex: `${Ct(r, 2)}\\times ${Ct(n - r, 1)}+${Ct(r, 3)}=${comb(r, 2) * (n - r)}+${comb(r, 3)}=${D}`, r: `Exactement deux rouges et une des ${mot(n - r)} autres boules, ou exactement trois rouges : deux cas séparés.` },
          { tex: `1-\\dfrac{${r}\\times ${v}\\times ${j}}{${O}}=1-\\dfrac{${T}}{${O}}=${fr(O - T, O)}`, r: "Le contraire : trois couleurs toutes différentes." },
        ],
      };
    },
  },
];
