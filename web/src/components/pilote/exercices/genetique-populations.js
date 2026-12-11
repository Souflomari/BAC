// @ts-nocheck
/**
 * Les 5 gabarits d'exercices de la leçon « Génétique des populations : l'équilibre de Hardy-Weinberg » (V3, plan :
 * docs/refonte/specs/genetique-populations.md §7). Format : voir modele.js.
 * Capacités : svt-svt 4.1.1 à 4.1.3 ; svt-sma 2.2.1 à 2.2.3. Aucun gabarit sur les facteurs de variation ni sur
 * l'espèce (B7 : la leçon ne les enseigne pas).
 *
 * La réponse est CALCULÉE par genetique-populations-outils.js ou ici, jamais écrite. Chaque piège est une erreur
 * classique nommée (§5). Tout tirage où un piège tombe sur la réponse, ou sur un autre piège, est rejeté. Les
 * populations sont « d'étude », inventées : aucune fréquence réelle de maladie.
 *
 * Règle d'arrondi (plan §3.4) : une fréquence se lit à la précision demandée ; chaque valeur est arrondie UNE fois, à
 * l'affichage, et le calcul suivant part de la valeur affichée (c'est ce que fait une copie). Un tirage du gabarit 3
 * n'est gardé que si les deux chemins (valeur affichée, valeur entière) donnent le même résultat à k chiffres.
 * Un test d'équilibre ne se juge que sur un cas net : égalité à l'unité, ou écart d'au moins 20 % sur une classe
 * (le χ² n'est dans aucun des deux cadres).
 */
import { fl, ent, arr, fr } from "../genetique-populations-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-sma ${id.replace(/^4\.1/, "2.2")}`]);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const nombre = (q, reponse, tol, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, indice, pieges: pg, sujet });
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]) });
const I = (s) => `<i>${s}</i>`;
const pl = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const sc = (x) => ent(x);

/** les pièges gardés : à plus de deux tolérances de la réponse, et distincts entre eux */
function pieges(rep, tol, liste) {
  const seuil = Math.max(2 * tol.abs, 1e-9), garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= seuil)) continue;
    garde.push(p);
  }
  return garde;
}
/** tire jusqu'à ce que `ok(t)` soit vrai (400 essais au plus) */
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 400 && !ok(t); i++) t = f();
  if (!ok(t)) throw new Error("aucun tirage admissible");
  return t;
}
const TOL = { abs: 0.0006 };

/* ---------- 1 : les fréquences d'une population ---------- */
const ex1 = {
  id: "frequences-alleliques", titre: "Les fréquences d’une population", niveau: 2,
  capacites: [...CAP("4.1.1")],
  erreurs: ["génotype pris pour allèle", "hétérozygote compté pour un exemplaire entier", "division par N au lieu de 2N", "homozygotes seuls", "effectif pris pour une fréquence", "un tiers par génotype"],
  gen(h) {
    const T = tire(() => {
      const N = h.pick([100, 200, 500, 1000, 5000]), k = h.int(20, 80), a = (2 * N * k) / 100;
      const n1 = h.int(Math.ceil(0.05 * N), Math.floor(0.9 * N));
      const n0 = (a - n1) / 2, n2 = N - n0 - n1;
      return { N, k, n0, n1, n2, eff: h.r() < 0.5 };
    }, (t) => Number.isInteger(t.n0) && t.n0 >= 0.05 * t.N && t.n2 >= 0.05 * t.N);
    const { N, n0, n1, n2, eff } = T, f0 = n0 / N, f1 = n1 / N, f2 = n2 / N, p = (2 * n0 + n1) / (2 * N), q = 1 - p;
    const enonce = eff
      ? `<p>Dans une population d’étude d’escargots, on a génotypé ${sc(N)} individus pour un gène à deux allèles, B (dominant) et b : ${sc(n0)} sont B//B, ${sc(n1)} sont B//b et ${sc(n2)} sont b//b. Donner les fréquences arrondies au millième.</p>`
      : `<p>Dans une population d’étude d’escargots, on étudie un gène à deux allèles, B (dominant) et b. Les fréquences des génotypes sont : f(B//B) = ${fl(f0)}, f(B//b) = ${fl(f1)} et f(b//b) = ${fl(f2)}. Donner les fréquences arrondies au millième.</p>`;
    const qs = [
      nombre(`Quelle est la fréquence ${I("q")} de l’allèle b ?`, q, TOL, eff ? "Chaque individu porte deux exemplaires du gène : compte les exemplaires de b." : "Un hétérozygote porte un b sur deux allèles : il compte pour la moitié.",
        pieges(q, TOL, [
          { v: f2, fb: "Tu as pris la fréquence du génotype b//b pour celle de l’allèle b. Les hétérozygotes portent aussi un b : compte les exemplaires.", erreur: "génotype pris pour allèle" },
          { v: f1 + f2, fb: "Tu as compté chaque hétérozygote comme un exemplaire entier de b. Un B//b ne porte qu’un b sur ses deux allèles : il compte pour la moitié.", erreur: "hétérozygote compté pour un exemplaire entier" },
          ...(eff && (n1 + 2 * n2) / N <= 1 ? [{ v: (n1 + 2 * n2) / N, fb: "Tu as divisé par le nombre d’individus. Chacun porte deux exemplaires du gène : divise par 2 N.", erreur: "division par N au lieu de 2N" }] : []),
        ]), "la fréquence d’un allèle"),
      nombre(`Quelle est la fréquence ${I("p")} de l’allèle B ?`, p, TOL, "p + q = 1, ou compte les exemplaires de B.",
        pieges(p, TOL, [
          { v: f0, fb: "Tu as pris la fréquence des seuls homozygotes B//B. Les hétérozygotes portent aussi un B : leur moitié s’ajoute.", erreur: "homozygotes seuls" },
          { v: f0 + f1, fb: "Tu as compté chaque hétérozygote comme un B//B entier. Un B//b ne porte qu’un B : il compte pour la moitié.", erreur: "hétérozygote compté pour un exemplaire entier" },
          ...(eff && (2 * n0 + n1) / N <= 1 ? [{ v: (2 * n0 + n1) / N, fb: "Tu as divisé par le nombre d’individus. Chacun porte deux exemplaires du gène : divise par 2 N.", erreur: "division par N au lieu de 2N" }] : []),
        ]), "la fréquence d’un allèle"),
    ];
    if (eff) qs.push(nombre(`Quelle est la fréquence f(B//b) des hétérozygotes ?`, f1, TOL, "Une fréquence est une part de l’ensemble : divise par le nombre total d’individus.",
      pieges(f1, TOL, [
        { v: n1, fb: "Tu as pris l’effectif pour une fréquence. Une fréquence est une part de l’ensemble : divise-le par N.", erreur: "effectif pris pour une fréquence" },
        { v: 1 / 3, fb: "Tu as cru que les trois génotypes se partagent la population à parts égales. Une fréquence se calcule : l’effectif du génotype divisé par N.", erreur: "un tiers par génotype" },
      ]), "la fréquence d’un génotype"));
    return {
      enonce,
      questions: qs,
      correction: [
        ...(eff ? [{ t: `Fréquences des génotypes : f(B//B) = ${sc(n0)} ÷ ${sc(N)} = ${fl(f0)} ; f(B//b) = ${sc(n1)} ÷ ${sc(N)} = ${fl(f1)} ; f(b//b) = ${sc(n2)} ÷ ${sc(N)} = ${fl(f2)}.` }] : []),
        { t: `${I("p")} = f(B//B) + ½ f(B//b) = ${fl(f0)} + ½ × ${fl(f1)} = ${fl(p)}.` },
        { t: `${I("q")} = f(b//b) + ½ f(B//b) = ${fl(f2)} + ½ × ${fl(f1)} = ${fl(q)}, et ${I("p")} + ${I("q")} = 1.` },
      ],
    };
  },
};

/* ---------- 2 : tester l'équilibre ---------- */
const ex2 = {
  id: "test-equilibre", titre: "Tester l’équilibre de Hardy-Weinberg", niveau: 2,
  capacites: [...CAP("4.1.2")],
  erreurs: ["supposer l’équilibre pour le tester", "p + q = 1 pris pour un test", "équilibre pris pour p = q", "effectif observé recopié", "une seule case pq", "q × N pris pour un effectif de génotype", "p × N pris pour un effectif de génotype", "sens de l’écart lu à l’envers", "fréquence d’un allèle prise pour celle d’un génotype"],
  gen(h) {
    const T = tire(() => {
      const N = h.pick([1000, 2000, 2500, 4000, 5000, 8000, 10000]), k = h.pick([2, 3, 4, 6, 7, 8, 9]), eq = h.r() < 0.5, sens = h.pick([-1, 1]), m = h.int(2, 8);
      return { N, k, eq, sens, m, cls: h.pick([0, 1, 1, 2]) };
    }, (t) => {
      if (t.eq) return true;
      // un écart net : au moins 20 % de l'effectif théorique des hétérozygotes, sans effectif négatif ou nul
      const p = t.k / 10, th = [t.N * p * p, 2 * p * (1 - p) * t.N, t.N * (1 - p) * (1 - p)], d = t.sens * t.m * (t.N / 100);
      return th[1] + 2 * d > 0 && th[0] - d > 0 && th[2] - d > 0 && Math.abs(2 * d) / th[1] >= 0.2;
    });
    const { N, k, eq, sens, m, cls } = T, p = k / 10, q = 1 - p;
    const th = [Math.round(N * p * p), Math.round(2 * p * q * N), Math.round(N * q * q)];
    const d = eq ? 0 : sens * m * (N / 100);
    const obs = [th[0] - d, th[1] + 2 * d, th[2] - d];
    const G = ["B//B", "B//b", "b//b"], NOM = ["homozygotes B//B", "hétérozygotes B//b", "homozygotes b//b"];
    const enonce = `<p>Dans une population d’étude d’escargots, on a génotypé ${sc(N)} individus pour un gène à deux allèles, B et b : ${sc(obs[0])} sont B//B, ${sc(obs[1])} sont B//b et ${sc(obs[2])} sont b//b. On veut savoir si cette population est à l’équilibre de Hardy-Weinberg.</p>`;
    const concl = eq
      ? [opt("Équilibre : observés = théoriques", true),
        opt(`Équilibre : la somme ${I("p")} + ${I("q")} vaut bien 1`, false, "Tu as pris p + q = 1 pour un test. Cette égalité est vraie dans toute population à deux allèles, à l’équilibre ou non.", "p + q = 1 pris pour un test"),
        opt(`Pas d’équilibre : ${I("p")} et ${I("q")} ne sont pas égaux`, false, `Tu as cru que l’équilibre demande p = q. Une population à l’équilibre peut avoir p = ${fl(p)} : le test compare observés et théoriques.`, "équilibre pris pour p = q")]
      : [opt(`Pas d’équilibre : ${sens < 0 ? "moins" : "plus"} d’hétérozygotes que prévu`, true),
        opt(`Équilibre : la somme ${I("p")} + ${I("q")} vaut bien 1`, false, "Tu as pris p + q = 1 pour un test. Cette égalité est vraie dans toute population à deux allèles, à l’équilibre ou non.", "p + q = 1 pris pour un test"),
        opt(`Pas d’équilibre : ${I("p")} et ${I("q")} ne sont pas égaux`, false, `La conclusion est juste, la raison ne l’est pas : une population à l’équilibre peut avoir p = ${fl(p)}. Le test compare observés et théoriques.`, "équilibre pris pour p = q"),
        opt(`Pas d’équilibre : ${sens < 0 ? "plus" : "moins"} d’hétérozygotes que prévu`, false, "La conclusion est juste, mais tu as lu l’écart à l’envers. Compare l’effectif observé des hétérozygotes à l’effectif théorique : lequel est le plus grand ?", "sens de l’écart lu à l’envers")];
    const tolE = { abs: 0.5 };
    const pg = [];
    if (cls === 1) pg.push({ v: th[1] / 2, fb: "Tu as compté une seule case pq. Les hétérozygotes se trouvent dans deux cases de l’échiquier : l’effectif théorique est 2pq × N.", erreur: "une seule case pq" }, { v: Math.round(q * N), fb: "Tu as calculé q × N. Un effectif de génotype se calcule avec un produit de fréquences : 2pq × N.", erreur: "q × N pris pour un effectif de génotype" });
    if (cls === 0) pg.push({ v: Math.round(p * N), fb: "Tu as calculé p × N : c’est la moitié du nombre d’exemplaires de B (2pN), pas l’effectif d’un génotype. Un B//B reçoit B deux fois : p² × N.", erreur: "p × N pris pour un effectif de génotype" });
    if (cls === 2) pg.push({ v: Math.round(q * N), fb: "Tu as calculé q × N : c’est la moitié du nombre d’exemplaires de b (2qN), pas l’effectif d’un génotype. Un b//b reçoit b deux fois : q² × N.", erreur: "q × N pris pour un effectif de génotype" });
    if (!eq) pg.push({ v: obs[cls], fb: "Tu as recopié l’effectif observé. L’effectif théorique se calcule avec p et q, pas avec les observés.", erreur: "effectif observé recopié" });
    // en équilibre, l'effectif théorique est celui de l'énoncé : on demande alors la fréquence théorique, qui ne s'y lit pas
    const fth = [p * p, 2 * p * q, q * q], R8 = (x) => Number(x.toFixed(8));
    const pgf = [
      [{ v: p, fb: "Tu as pris la fréquence de l’allèle B pour celle du génotype B//B. Un B//B reçoit B deux fois : p².", erreur: "fréquence d’un allèle prise pour celle d’un génotype" }],
      [{ v: R8(p * q), fb: "Tu as compté une seule case pq. Les hétérozygotes se trouvent dans deux cases de l’échiquier : 2pq.", erreur: "une seule case pq" }, { v: R8(q), fb: "Tu as pris la fréquence de l’allèle b pour celle du génotype B//b. Un génotype se calcule avec un produit de fréquences : 2pq.", erreur: "fréquence d’un allèle prise pour celle d’un génotype" }],
      [{ v: R8(q), fb: "Tu as pris la fréquence de l’allèle b pour celle du génotype b//b. Un b//b reçoit b deux fois : q².", erreur: "fréquence d’un allèle prise pour celle d’un génotype" }],
    ][cls];
    const qs = [
      qcm(h, "Quel est le premier geste du test ?", "calculer p et q depuis les effectifs observés", [
        { t: `vérifier que ${I("p")} + ${I("q")} est bien égal à 1`, fb: "Tu as vérifié une égalité vraie dans toute population à deux allèles : elle ne teste rien.", erreur: "p + q = 1 pris pour un test" },
        { t: `supposer f(b//b) = ${I("q")}² et en tirer ${I("q")}`, fb: "Tu as supposé ce que tu voulais tester. Ici les trois génotypes sont comptés : on calcule q depuis les données.", erreur: "supposer l’équilibre pour le tester" },
      ], "le premier geste d’un test"),
      nombre(`Quelle est la fréquence ${I("p")} de l’allèle B ?`, p, { abs: 0.0006 }, "Compte les exemplaires de B sur 2 N.",
        pieges(p, { abs: 0.0006 }, [{ v: obs[0] / N, fb: "Tu as pris la fréquence des seuls homozygotes B//B. Les hétérozygotes portent aussi un B.", erreur: "homozygotes seuls" }, { v: (obs[0] + obs[1]) / N, fb: "Tu as compté chaque hétérozygote comme un B//B entier. Un B//b ne porte qu’un B.", erreur: "hétérozygote compté pour un exemplaire entier" }]), "p depuis les observés"),
      eq
        ? nombre(`Quelle est la fréquence théorique des ${NOM[cls]} ?`, fth[cls], TOL, "Les fréquences théoriques sont p², 2pq et q².", pieges(fth[cls], TOL, pgf), "une fréquence théorique")
        : nombre(`Quel est l’effectif théorique des ${NOM[cls]} ?`, th[cls], tolE, "Les effectifs théoriques sont N × p², N × 2pq et N × q².", pieges(th[cls], tolE, pg), "un effectif théorique"),
      qcm(h, "Que conclure, et pour quelle raison ?", ...(() => { const o = concl.find((x) => x.ok); return [o.t, concl.filter((x) => !x.ok).map((x) => ({ t: x.t, fb: x.fb, erreur: x.erreur }))]; })(), "conclure sur l’équilibre"),
    ];
    return {
      enonce,
      questions: qs,
      correction: [
        { t: `${I("p")} = (2 × ${sc(obs[0])} + ${sc(obs[1])}) ÷ ${sc(2 * N)} = ${fl(p)}, donc ${I("q")} = ${fl(q)}.` },
        ...(eq ? [{ t: `Fréquences théoriques : ${I("p")}² = ${fl(fth[0])} ; 2${I("pq")} = ${fl(fth[1])} ; ${I("q")}² = ${fl(fth[2])}.` }] : []),
        { t: `Effectifs théoriques : ${G.map((g, i) => `${g} : ${sc(th[i])}`).join(" ; ")}.` },
        { t: eq ? `Les effectifs observés (${obs.map(sc).join(", ")}) sont égaux aux effectifs théoriques (${th.map(sc).join(", ")}) : la population est à l’équilibre.` : `Les effectifs observés (${obs.map(sc).join(", ")}) diffèrent nettement des effectifs théoriques (${th.map(sc).join(", ")}), surtout pour les hétérozygotes : ${sc(obs[1])} observés contre ${sc(th[1])} attendus, soit ${sens < 0 ? "moins" : "plus"} que prévu. La population n’est pas à l’équilibre.` },
      ],
    };
  },
};

/* ---------- 3 : des malades aux porteurs ---------- */
const ex3 = {
  id: "malades-porteurs", titre: "Des malades aux porteurs", niveau: 2,
  capacites: [...CAP("4.1.2")],
  erreurs: ["fréquence des malades prise pour q", "fréquence des malades divisée par deux", "1 − q² au lieu de 1 − q", "q² pris pour les porteurs", "une seule case pq", "2q au lieu de 2pq", "un chiffre de moins que demandé", "porteurs sans le facteur 2"],
  gen(h) {
    const T = tire(() => ({ n: h.pick([2500, 4900, 10000, 20000, 40000, 50000, 90000]), k: h.pick([3, 4, 5]), M: h.pick([1000, 2000, 5000, 10000, 20000, 50000, 100000]) }), (t) => {
      const f = 1 / t.n, qe = Math.sqrt(f), qa = arr(qe, t.k), pa = arr(1 - qa, t.k), da = arr(2 * pa * qa, t.k);
      if (qa === 0 || pa !== arr(1 - qe, t.k) || da !== arr(2 * (1 - qe) * qe, t.k)) return false;
      // les pièges doivent rester distincts de la réponse, à k chiffres
      return [arr(f, t.k), arr(f / 2, t.k)].every((v) => v !== qa) && arr(1 - f, t.k) !== pa && arr(pa, t.k - 1) !== pa && arr(f, t.k) !== da && arr(pa * qa, t.k) !== da && arr(2 * qa, t.k) !== da;
    });
    const { n, k, M } = T, f = 1 / n, qe = Math.sqrt(f), q = arr(qe, k), p = arr(1 - q, k), dpq = arr(2 * p * q, k), u = 10 ** -k;
    const tol = { abs: 0.4 * u }, F = (x) => fr(x, k);
    const pq = (rep, liste) => pieges(rep, tol, liste);
    // une quatrième question : les porteurs pour un malade, si le quotient est entier ; sinon les porteurs sur M naissances, si les deux chemins s'accordent
    const parMalade = 2 * (1 - qe) / qe, rM = Math.round(parMalade);
    // la copie part des valeurs affichées : tous les chemins doivent donner le même entier
    const entier = Math.abs(parMalade - rM) < 1e-6 && Math.round(dpq / (q * q)) === rM && Math.round((2 * p) / q) === rM && Math.round(dpq * n) === rM;
    const surM = Math.round(2 * (1 - qe) * qe * M), surMk = Math.round(dpq * M), okM = surM === surMk && Math.abs(Math.abs(2 * (1 - qe) * qe * M - Math.floor(2 * (1 - qe) * qe * M)) - 0.5) > 0.15 && surM >= 5;
    const qs = [
      nombre(`Quelle est la fréquence ${I("q")} de l’allèle responsable de la maladie ?`, q, tol, "Un malade est a//a : sa fréquence vaut q × q.",
        pq(q, [{ v: arr(f, k), fb: "Tu as pris la fréquence des malades pour celle de l’allèle. Elle vaut q × q : il faut en prendre la racine carrée.", erreur: "fréquence des malades prise pour q" }, { v: arr(f / 2, k), fb: "Tu as divisé par deux. Le demi n’a pas sa place : f(a//a) = q × q, donc q = √f(a//a).", erreur: "fréquence des malades divisée par deux" }]), "q à partir des malades"),
      nombre(`Quelle est la fréquence ${I("p")} de l’allèle normal ?`, p, tol, "p + q = 1 : utilise la valeur de q que tu as donnée.",
        pq(p, [{ v: arr(1 - f, k), fb: "Tu as retranché q² au lieu de q. On a p + q = 1, donc p = 1 − q.", erreur: "1 − q² au lieu de 1 − q" }, { v: arr(p, k - 1), fb: `Tu as arrondi à ${k - 1} chiffre${k - 1 > 1 ? "s" : ""} après la virgule. L’énoncé en demande ${k}.`, erreur: "un chiffre de moins que demandé" }]), "p à partir de q"),
      nombre("Quelle est la fréquence des porteurs sains ?", dpq, tol, "Les porteurs sont les hétérozygotes : ils occupent deux cases de l’échiquier.",
        pq(dpq, [{ v: arr(f, k), fb: "Tu as pris q² pour la fréquence des porteurs. q² est la fréquence des malades ; les porteurs sont les hétérozygotes, 2pq.", erreur: "q² pris pour les porteurs" }, { v: arr(p * q, k), fb: "Tu as compté une seule case pq. Les hétérozygotes occupent deux cases : 2pq.", erreur: "une seule case pq" }, { v: arr(2 * q, k), fb: "Tu as pris p pour 1. Le calcul demande 2 × p × q avec la vraie valeur de p.", erreur: "2q au lieu de 2pq" }]), "la fréquence des porteurs"),
    ];
    let q4 = null;
    if (entier) {
      const r = Math.round(parMalade), t4 = { abs: 0.5 };
      q4 = nombre("Pour un malade, combien de porteurs sains la population compte-t-elle ?", r, t4, "Compare la fréquence des porteurs à celle des malades.",
        pieges(r, t4, [{ v: Math.round((1 - qe) / qe), fb: "Tu as divisé pq par q². Les porteurs occupent deux cases : 2pq ÷ q².", erreur: "porteurs sans le facteur 2" }]), "les porteurs pour un malade");
    } else if (okM) {
      const t4 = { abs: 0.5 };
      q4 = nombre(`Combien de porteurs sains attend-on sur ${sc(M)} naissances ?`, surM, t4, "Multiplie la fréquence des porteurs par le nombre de naissances.",
        pieges(surM, t4, [{ v: Math.round(f * M), fb: "Tu as compté les malades, q² × N. Les porteurs sont les hétérozygotes, 2pq × N.", erreur: "q² pris pour les porteurs" }, { v: Math.round(p * q * M), fb: "Tu as compté une seule case pq. Les porteurs occupent deux cases : 2pq × N.", erreur: "une seule case pq" }]), "les porteurs sur M naissances");
    }
    if (q4) qs.push(q4);
    return {
      enonce: `<p>Dans une population d’étude, une maladie héréditaire récessive, due à un allèle a d’un gène autosomique, touche une personne sur ${sc(n)}. On suppose que la population est à l’équilibre de Hardy-Weinberg. Donner les résultats avec ${k} chiffres après la virgule.</p>`,
      questions: qs,
      correction: [
        { t: `Les malades sont a//a : f(a//a) = ${I("q")}² = 1/${sc(n)}, donc ${I("q")} = √(1/${sc(n)}) = ${F(q)}.` },
        { t: `${I("p")} = 1 − ${I("q")} = 1 − ${F(q)} = ${F(p)}.` },
        { t: `Les porteurs sont les hétérozygotes : f(A//a) = 2${I("pq")} = 2 × ${F(p)} × ${F(q)} = ${F(dpq)}.` },
        ...(q4 ? [{ t: entier ? `Pour un malade : 2${I("pq")} ÷ ${I("q")}² = ${F(dpq)} ÷ (1/${sc(n)}) ≈ ${sc(rM)} porteurs. On prend ${I("q")}² = 1/${sc(n)}, la donnée exacte, et non ${F(q)}².` : `Sur ${sc(M)} naissances : 2${I("pq")} × ${sc(M)} ≈ ${sc(surM)} porteurs.` }] : []),
      ],
    };
  },
};

/* ---------- 4 : de génération en génération ---------- */
const ex4 = {
  id: "generations", titre: "Les fréquences de génération en génération", niveau: 3,
  capacites: [...CAP("4.1.3")],
  erreurs: ["la génération suivante garde les fréquences génotypiques", "équilibre atteint lentement", "¼ de Mendel appliqué à une population", "½ de Mendel appliqué à une population", "fréquence d’un allèle prise pour celle d’un génotype", "fréquence du phénotype prise pour celle de l’allèle", "[B] pris pour p", "[B] pris pour p²", "génotypes de la génération précédente", "le dominant qui monte", "le plus fréquent qui monte", "une seule case pq", "p des parents recopié pour un génotype"],
  gen(h) {
    const T = tire(() => {
      const k = h.int(25, 75), p = k / 100, q = 1 - p, het = h.int(2, 60) / 100, gen = h.pick([2, 5, 10]), type = h.pick(["dom", "dom", "codom"]);
      return { p, q, het, gen, type, f0: [p - het / 2, het, q - het / 2] };
    }, (t) => t.f0[0] >= 0.05 && t.f0[2] >= 0.05 && Math.abs(t.het - 2 * t.p * t.q) >= 0.1 && Math.abs(t.p - 0.5) >= 0.1);
    const { gen, type } = T, R0 = (x) => Number(x.toFixed(8)), p = R0(T.p), q = R0(T.q), f0 = T.f0.map(R0), N = 1000, e0 = f0.map((x) => Math.round(x * N));
    const tol = TOL, dom = type === "dom";
    const R = (x) => Number(x.toFixed(8)), q2 = R(q * q), dpq = R(2 * p * q), pheB = R(1 - q2);
    const enonce = `<p>Dans une population d’étude, un gène a deux allèles, B et b. À la génération 0, sur ${sc(N)} individus, ${sc(e0[0])} sont B//B, ${sc(e0[1])} sont B//b et ${sc(e0[2])} sont b//b. ${dom ? "L’allèle B est dominant sur b." : "Les trois génotypes ont trois phénotypes distincts."} La population est très grande, les unions se font au hasard, et il n’y a ni mutation, ni migration, ni sélection. Donner les fréquences arrondies au millième.</p>`;
    const qs = [
      nombre("Quelle est la fréquence de b//b à la génération 1 ?", q2, tol, "Les unions se font au hasard, dans tout le pool : q × q.",
        pieges(q2, tol, [
          { v: f0[2], fb: "Tu as gardé la fréquence de la génération 0. Les unions au hasard refont les génotypes : f(b//b) = q² dès la génération 1.", erreur: "la génération suivante garde les fréquences génotypiques" },
          { v: (f0[2] + q2) / 2, fb: "Tu as supposé que l’équilibre s’installe peu à peu. Une seule génération d’unions au hasard suffit : f(b//b) = q² dès la génération 1.", erreur: "équilibre atteint lentement" },
          { v: 0.25, fb: "Tu as repris le ¼ de l’échiquier B//b × B//b. Ici les en-têtes valent p et q, pas ½ : f(b//b) = q².", erreur: "¼ de Mendel appliqué à une population" },
          { v: q, fb: "Tu as pris la fréquence de l’allèle b pour celle du génotype b//b. Un b//b reçoit b deux fois : q × q.", erreur: "fréquence d’un allèle prise pour celle d’un génotype" },
        ]), "la fréquence de b//b à la génération 1"),
      qcm(h, `Entre la génération 1 et la génération ${gen}, que devient la fréquence de l’allèle B ?`, "elle ne change pas : les conditions sont posées", [
        dom
          ? { t: "elle augmente : l’allèle B est dominant", fb: "Tu as cru qu’un allèle dominant devient plus fréquent. La dominance règle le phénotype d’un hétérozygote, pas le nombre d’allèles B transmis : p ne change pas.", erreur: "le dominant qui monte" }
          : { t: "elle augmente : le génotype le plus fréquent s’impose", fb: "Tu as cru que le génotype le plus fréquent gagne du terrain. Sans sélection, aucun génotype n’est avantagé : p ne change pas.", erreur: "le plus fréquent qui monte" },
        { t: "elle se rapproche de ½ : les deux allèles s’équilibrent", fb: "Tu as pris l’équilibre pour l’égalité de p et q. Rien ne pousse les fréquences vers ½ : p garde sa valeur.", erreur: "équilibre pris pour p = q" },
      ], "p d’une génération à l’autre"),
      nombre(`Quelle est la fréquence de l’allèle B à la génération ${gen} ?`, p, tol, "Compte les exemplaires de B à la génération 0.",
        pieges(p, tol, [
          { v: dom ? pheB : f0[0] + f0[1], fb: dom ? "Tu as pris la fréquence du phénotype [B] pour celle de l’allèle B. [B] regroupe des génotypes entiers, B//B et B//b." : "Tu as compté les hétérozygotes comme des B//B entiers. Un B//b ne porte qu’un B sur deux allèles.", erreur: dom ? "fréquence du phénotype prise pour celle de l’allèle" : "hétérozygote compté pour un exemplaire entier" },
          { v: f0[0], fb: "Tu as pris la fréquence du génotype B//B de la génération 0 pour celle de l’allèle. Les B//b portent aussi un B : leur moitié s’ajoute.", erreur: "fréquence d’un allèle prise pour celle d’un génotype" },
        ]), "la fréquence d’un allèle d’une génération à l’autre"),
      dom
        ? nombre(`Quelle est la fréquence du phénotype [B] à la génération ${gen} ?`, pheB, tol, "[B] regroupe les génotypes qui portent au moins un B.",
          pieges(pheB, tol, [
            { v: p, fb: "Tu as pris la fréquence de l’allèle B pour celle du phénotype [B]. [B] regroupe les génotypes B//B et B//b.", erreur: "[B] pris pour p" },
            { v: p * p, fb: "Tu n’as gardé que les B//B. Sous la dominance, les B//b montrent aussi [B] : p² + 2pq.", erreur: "[B] pris pour p²" },
            { v: f0[0] + f0[1], fb: "Tu as gardé les fréquences de la génération 0. Les génotypes de la génération " + gen + " sont p², 2pq et q².", erreur: "génotypes de la génération précédente" },
          ]), "la fréquence d’un phénotype dominant")
        : nombre(`Quelle est la fréquence du phénotype des hétérozygotes B//b à la génération ${gen} ?`, dpq, tol, "Les B//b occupent deux cases de l’échiquier.",
          pieges(dpq, tol, [
            { v: f0[1], fb: "Tu as gardé la fréquence de la génération 0. Les génotypes de la génération " + gen + " sont p², 2pq et q².", erreur: "génotypes de la génération précédente" },
            { v: p * q, fb: "Tu as compté une seule case pq. Les B//b se trouvent dans deux cases : 2pq.", erreur: "une seule case pq" },
            { v: 0.5, fb: "Tu as repris le ½ de l’échiquier B//b × B//b. Ici les en-têtes valent p et q : f(B//b) = 2pq.", erreur: "½ de Mendel appliqué à une population" },
          ]), "la fréquence des hétérozygotes"),
    ];
    return {
      enonce,
      questions: qs,
      correction: [
        { t: `À la génération 0 : f(B//B) = ${fl(f0[0])}, f(B//b) = ${fl(f0[1])}, f(b//b) = ${fl(f0[2])}. ${I("p")} = ${fl(f0[0])} + ½ × ${fl(f0[1])} = ${fl(p)} et ${I("q")} = ${fl(q)}.` },
        { t: `Dès la génération 1, les fréquences des génotypes sont ${I("p")}² = ${fl(p * p)}, 2${I("pq")} = ${fl(dpq)} et ${I("q")}² = ${fl(q2)} ; elles ne changent plus.` },
        { t: `La fréquence de B reste ${fl(p)} à la génération ${gen}.` },
        { t: dom ? `[B] = ${I("p")}² + 2${I("pq")} = ${fl(p * p)} + ${fl(dpq)} = ${fl(pheB)}.` : `Les hétérozygotes B//b : 2${I("pq")} = ${fl(dpq)}.` },
      ],
    };
  },
};

/* ---------- 5 : les conditions de l'équilibre (restitution) ---------- */
const NOTIONS = {
  population: { q: "Qu’est-ce qu’une population ?", ok: "des individus d’une même espèce, dans un même lieu, qui se croisent entre eux",
    faux: [{ t: "des individus de plusieurs espèces, dans un même lieu, qui se croisent entre eux", fb: "Tu as oublié l’espèce. Des individus d’espèces différentes ne se croisent pas : ils ne forment pas une population.", erreur: "une population prise pour un lieu" }, { t: "des individus d’une même espèce, dans des lieux éloignés, qui se croisent entre eux", fb: "Tu as oublié le lieu. Des individus qui ne se rencontrent jamais ne se croisent pas : ils ne forment pas une seule population.", erreur: "lieu oublié" }] },
  pool: { q: "Qu’est-ce que le pool génique d’une population ?", ok: "l’ensemble des allèles de tous les individus de la population",
    faux: [{ t: "l’ensemble des individus qui vivent dans un même lieu", fb: "Tu as confondu le pool génique avec la population. Le pool génique est l’ensemble des allèles, pas des individus.", erreur: "pool génique pris pour la population" }, { t: "l’ensemble des gènes d’un seul individu", fb: "Le pool génique ne concerne pas un seul individu : c’est l’ensemble des allèles de toute la population.", erreur: "pool génique d’un seul individu" }] },
  panmixie: { q: "Que signifie « unions au hasard » (la panmixie) ?", ok: "les couples se forment sans choix du partenaire",
    faux: [{ t: "les deux allèles ont la même fréquence", fb: "Tu as confondu panmixie et p = q. Les unions au hasard disent comment les couples se forment, pas la valeur de p.", erreur: "équilibre pris pour p = q" }, { t: "tous les individus ont le même génotype", fb: "Tu as confondu panmixie et uniformité. Les unions au hasard laissent exister tous les génotypes.", erreur: "condition inventée" }] },
  selection: { q: "Que signifie « pas de sélection » ?", ok: "chaque génotype laisse autant de descendants",
    faux: [{ t: "les parents ne sont pas choisis selon leur phénotype", fb: "Tu as pensé à un éleveur qui choisit ses reproducteurs. Ici, la sélection est le fait qu’un génotype laisse plus de descendants qu’un autre, quelle qu’en soit la cause.", erreur: "conditions confondues" }, { t: "les fréquences des allèles ne changent pas par hasard", fb: "Tu as décrit l’effet du hasard dans une petite population. La sélection concerne le nombre de descendants de chaque génotype.", erreur: "conditions confondues" }] },
  mutation: { q: "Que signifie « pas de mutation » ?", ok: "aucun nouvel allèle n’apparaît",
    faux: [{ t: "les allèles existants se transmettent tous à la génération suivante", fb: "Tu as décrit la transmission des allèles. La mutation est l’apparition d’un allèle nouveau, qui n’existait pas dans la population.", erreur: "condition inventée" }, { t: "les allèles ne sont jamais recombinés dans les gamètes", fb: "Tu as confondu mutation et brassage. Un allèle recombiné existait déjà ; une mutation crée un allèle nouveau.", erreur: "condition inventée" }] },
  migration: { q: "Que signifie « pas de migration » ?", ok: "aucun allèle n’entre dans la population ni n’en sort",
    faux: [{ t: "la population garde toujours le même nombre d’individus", fb: "Tu as décrit un effectif constant. La migration concerne l’arrivée ou le départ d’allèles, que l’effectif reste constant ou non.", erreur: "condition inventée" }, { t: "chaque individu garde le même génotype toute sa vie", fb: "Un génotype ne change pas au cours d’une vie : ce n’est pas une condition. La migration fait arriver ou partir des allèles d’une autre population.", erreur: "condition inventée" }] },
  identite: { q: "Que prouve l’égalité p² + 2pq + q² = 1 ?", ok: "rien sur l’équilibre : elle est vraie dès que p + q = 1",
    faux: [{ t: "que la population est à l’équilibre : la somme des fréquences vaut 1", fb: "Tu as pris une identité pour un test. Elle est vraie dès que p + q = 1, quelle que soit la population : elle ne dit rien sur l’équilibre.", erreur: "formule toujours vraie prise pour un test" }, { t: "que p = q : les deux allèles ont la même fréquence", fb: "Tu as confondu l’égalité avec p = q. Elle est vraie dès que p + q = 1, pour toute valeur de p.", erreur: "équilibre pris pour p = q" }] },
};
const ex5 = {
  id: "conditions", titre: "Les conditions de l’équilibre", niveau: 1,
  capacites: [...CAP("4.1.1")],
  erreurs: ["une population prise pour un lieu", "lieu oublié", "pool génique pris pour la population", "pool génique d’un seul individu", "équilibre pris pour p = q", "condition inventée", "conditions confondues", "formule toujours vraie prise pour un test"],
  gen(h) {
    const cles = h.melange(Object.keys(NOTIONS)).slice(0, 3);
    return {
      enonce: "<p>Une population d’étude est étudiée pour un gène à deux allèles. On s’intéresse au vocabulaire de l’équilibre de Hardy-Weinberg et aux conditions qui le rendent possible.</p>",
      questions: cles.map((c) => qcm(h, NOTIONS[c].q, NOTIONS[c].ok, NOTIONS[c].faux, "le vocabulaire de l’équilibre")),
      correction: cles.map((c) => ({ t: `${NOTIONS[c].q} ${NOTIONS[c].ok[0].toUpperCase()}${NOTIONS[c].ok.slice(1)}.` })),
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5];
