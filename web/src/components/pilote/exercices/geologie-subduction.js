// @ts-nocheck
/**
 * Les exercices de la leçon « Ce qui fond sous les volcans » (subduction, métamorphisme et magma, SVT et Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-svt 6.1, 6.3 et 6.5, svt-pc 4.1, 4.3 et 4.5 (docs/referentiel/).
 *
 * Les coupes, les courbes et les nombres sont tirés et inventés, et l'énoncé le dit ; tout verdict est CALCULÉ à partir du tirage.
 * Les items de l'exercice 8 sont recopiés mot pour mot (content/svt/chaines-de-montagnes/bank.yaml) ; aucun n'est posé dans la leçon.
 */
import { PAL_EXO as C } from "../cycles-outils.js";
import { DOMAINES } from "../geologie-subduction-outils.js";

const X = {
  ligne: "une isotherme prise pour sa voisine", chaud: "la plaque crue aussi chaude que le manteau", domaine: "un domaine pris pour son voisin", bord: "un bord du domaine pris pour l’autre", unite: "GPa et MPa confondus",
  echange: "ce qui apparaît et ce qui disparaît échangés", oubli: "un minéral oublié ou ajouté", sens: "le sens d’une variation inversé", cote: "le mauvais côté du solidus", verdict: "une hypothèse jugée contre son résultat", plaque: "la plaque crue en fusion", eau: "le rôle de l’eau oublié", maillon: "un maillon de l’histoire mal placé",
  plate: "une isotherme plate lue comme déviée", total: "une fusion partielle prise pour totale", index: "un minéral index non reconnu",
  commun: "un minéral commun donné pour preuve", def: "un item lu trop vite",
};
const cap = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, ...(erreur ? { erreur } : {}) }))) });
const nombre = (q, reponse, abs, unite, indice, pieges = []) => ({ type: "nombre", q, reponse, tol: { abs }, unite, indice, pieges: pieges.filter((p) => Math.abs(p.v - reponse) > abs) });
/** Un item du bac : ses mots, ses choix mélangés. Le signe qui ferme chaque choix (« ; » ou « . ») est ôté : mélangé, il désignerait le dernier du sujet. */
const item = (h, q, L) => qcm(h, q, L.map(([t, ok, fb]) => [t.replace(/\s*[;.]$/, ""), !!ok, fb, /anhydre|non hydratée/.test(t) ? X.eau : /subduite|en subduction|gabbro|basalte/.test(t) ? X.plaque : X.def]));
const fr = (v, d = 1) => String(Number(v.toFixed(d))).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, (m, p, i, s) => (s.includes(",") ? "" : "\u202f"));
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const liste = (L) => `<ul style="list-style:none;padding-left:0">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const et = (L) => (L.length > 1 ? `${L.slice(0, -1).join(", ")} et ${L[L.length - 1]}` : L[0]);
const LE = { plagioclase: "le plagioclase", chlorite: "la chlorite", actinote: "l’actinote", glaucophane: "le glaucophane", grenat: "le grenat", jadéite: "la jadéite", pyroxène: "le pyroxène", hornblende: "la hornblende" };

/* ---------- les figures ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const svg = (H, aria, s) => `<svg viewBox="0 0 340 ${H}" role="img" aria-label="${aria}" style="display:block;width:100%;max-width:440px;height:auto;margin:0 auto">${s}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" font-weight="${o.w || 400}" fill="${o.c || C.ink}" font-family="var(--font-ui)">${t}</text>`;
const lg = (P, o = {}) => `<path d="M${P.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(" L")}${o.z ? " Z" : ""}" fill="${o.f ? C.ink : "none"}" fill-opacity="${o.f || 0}" stroke="${o.c || C.ink}" stroke-width="${o.w || 1.8}" stroke-linejoin="round"${o.t ? ` stroke-dasharray="${o.t}"` : ""}/>`;
const pt = (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.5" fill="${C.a}" stroke="${C.bg}" stroke-width="1.2"/>`;
/** un repère : la température en haut, l'autre grandeur vers le bas */
function repere({ T, y, dy = 0, u, H = 262, x0 = 46, x1 = 318, y0 = 46 }) {
  const y1 = H - 10, Xx = (v) => x0 + ((x1 - x0) * (v - T[0])) / (T[T.length - 1] - T[0]), Y = (v) => y0 + ((y1 - y0) * v) / y[y.length - 1];
  let s = txt(x1 + 8, 12, "température (°C)", { a: "end" }) + txt(4, 12, u, { a: "start" });
  T.forEach((v) => { s += lg([[Xx(v), y0], [Xx(v), y1]], { c: C.line, w: 1 }) + txt(Xx(v), y0 - 7, fr(v, 0)); }); y.forEach((v) => { s += lg([[x0, Y(v)], [x1, Y(v)]], { c: C.line, w: 1 }) + txt(x0 - 6, Y(v) + 4.5, fr(v, dy), { a: "end" }); });
  return { X: Xx, Y, s: s + lg([[x0, y1], [x0, y0], [x1, y0]], { w: 2 }), H };
}
const courbe = (f, R, a, b, o) => lg(Array.from({ length: 41 }, (_, i) => { const k = a + ((b - a) * i) / 40; return [R.X(f(k)), R.Y(k)]; }), o);

/* ===== 1 : lire une coupe à isothermes ===== */
const ex1 = {
  id: "isothermes", titre: "Un point sur une coupe", niveau: 1, capacites: cap("6.1.1", "6.3.6"), erreurs: [X.ligne, X.chaud, X.plate, X.sens],
  gen(h) {
    const B = h.pick([[20, 50, 80], [30, 60, 90], [20, 50, 90], [20, 60, 90]]), T = h.pick([[400, 700, 900], [300, 600, 900], [500, 800, 1000], [400, 800, 1000]]), k = h.int(0, 2), dans = h.pick([true, false]), km = dans ? B[k] + 60 : B[k];
    const Y = (d) => 34 + d * 1.24, x = (d) => 96 + d * 1.18; let s = lg([[40, 34], [40, 232]], { w: 2 }) + txt(4, 20, "profondeur (km)", { a: "start" }) + txt(336, 20, "°C", { a: "end" });
    for (let d = 0; d <= 160; d += 10) s += lg([[d % 50 ? 36 : 32, Y(d)], [40, Y(d)]], { w: 1.4 }); [0, 50, 100, 150].forEach((d) => { s += txt(29, Y(d) + 4.5, String(d), { a: "end" }); });
    s += lg([[x(0) - 26, 34], [x(160) - 26, Y(160)], [x(160) + 34, Y(160)], [x(0) + 34, 34]], { f: 0.1, w: 1.2, z: 1 }) + lg([[40, 34], [334, 34]], { w: 2 });
    B.forEach((b, i) => { s += lg([[40, Y(b)], [x(b) - 24, Y(b)], [x(b + 60) - 3, Y(b + 58)], [x(b + 60), Y(b + 60)], [x(b + 60) + 4, Y(b + 58)], [x(b) + 38, Y(b)], [334, Y(b)]], { t: "7 4" }) + txt(334, Y(b) - 5, String(T[i]), { a: "end", w: 700 }); });
    /* hors de la plaque : du côté du manteau, là où l'isotherme est plate ; à gauche, ce serait la plaque avant sa descente */ const px = dans ? x(km) : 284; s += pt(px, Y(km)) + (dans ? lg([[px + 6, Y(km) - 2], [px + 50, Y(km) - 16]], { w: 1 }) + txt(px + 53, Y(km) - 13, "P", { w: 700, s: 15, a: "start" }) : txt(px, Y(km) - 8, "P", { w: 700, s: 15 }));
    const autres = T.filter((_, i) => i !== k), voisine = B.reduce((u, b, i) => (Math.abs(b - km) < Math.abs(B[u] - km) ? i : u), 0);
    return {
      enonce: "Une zone de subduction, en coupe. L’exemple est inventé. La bande grise est la plaque qui plonge ; les lignes en tirets sont des isothermes. À gauche, un trait tous les 10 km.", figure: svg(238, "Une coupe avec une plaque inclinée et trois isothermes qui plongent dans la plaque ; un point P posé sur l’une d’elles", s),
      questions: [
        nombre("À quelle profondeur est le point P ?", km, 5, "km", "Va tout droit vers la gauche, puis compte les traits de 10 en 10."),
        qcm(h, "Quelle est la température au point P ?", [[`${fr(T[k], 0)}\u00a0°C`, true, "Oui : P est posé sur cette isotherme."], ...autres.map((v, i) => [`${fr(v, 0)}\u00a0°C`, false, dans && T.indexOf(v) === voisine && B[voisine] === km ? "C’est la température loin de la plaque, à cette profondeur. Suis la ligne qui touche P." : "C’est une autre isotherme. Suis celle qui touche P jusqu’à son nombre.", X.ligne])], "Garde le doigt sur la ligne en tirets qui touche P."),
        qcm(h, "Compare avec un endroit loin de la plaque, à la même profondeur. L’anomalie thermique de P est…", [["négative : P est plus froid", dans, dans ? "Oui : la plaque descend sans avoir eu le temps de chauffer." : "P est posé là où l’isotherme est plate, loin de la plaque.", dans ? X.chaud : X.plate], ["positive : P est plus chaud", false, dans ? `Loin de la plaque, on trouve déjà cette température à ${B[k]} km. À ${km} km, il y fait plus chaud que P.` : "P est posé là où l’isotherme est plate, loin de la plaque.", X.sens], ["nulle : P est à la même température", !dans, dans ? "Dans la plaque, l’isotherme est descendue plus bas qu’ailleurs." : "Oui : ici, l’isotherme n’est pas déviée.", X.chaud]], "Regarde si l’isotherme de P est plate ou déviée à cet endroit."),
      ],
      correction: [{ t: `Profondeur : ${km} km, lue tout droit à gauche. Un écart de 5 km est accepté.` }, { t: `Température : ${fr(T[k], 0)}\u00a0°C, le nombre de l’isotherme qui touche P.` }, { t: dans ? `Loin de la plaque, cette température se trouve déjà à ${B[k]} km. À ${km} km, il y fait donc plus chaud : P est plus froid que prévu, l’anomalie est négative.` : "P est loin de la plaque, là où l’isotherme est plate : pas d’anomalie." }],
    };
  },
};

/* ===== 2 : lire les bornes d'un domaine ===== */
const ex2 = {
  id: "domaine-mineraux", titre: "Les bornes d’un domaine", niveau: 1, capacites: cap("6.3.2"), erreurs: [X.bord, X.domaine],
  gen(h) {
    const mpa = h.pick([true, false]), p1 = h.pick([0.4, 0.6]), p2 = p1 + h.pick([0.6, 0.8]), t = h.pick([100, 200]), k = h.pick([1, 2]), pf = 2.0, D = [[0, t + 200, 0, p1], [t, t + 200, p1, p2], [t + 100, t + 400, p2, pf]], kb = 3 - k, N = DOMAINES.map((d) => d.mine.join(" + ")), M = ["chlorite", "glaucophane", "jadéite"][k];
    const u = mpa ? "MPa" : "GPa", f = (v) => (mpa ? Math.round(v * 1000) : Number(v.toFixed(2))), a = f(D[k][2]), b = f(D[k][3]), R = repere({ T: [0, 200, 400, 600, 800], y: [0, 0.4, 0.8, 1.2, 1.6, 2, 2.2].slice(0, 6).map(f), dy: mpa ? 0 : 1, u: `pression (${u})` });
    let s = R.s; D.forEach(([a1, b1, c, d], i) => { s += lg([[R.X(a1), R.Y(f(c))], [R.X(b1), R.Y(f(c))], [R.X(b1), R.Y(f(d))], [R.X(a1), R.Y(f(d))]], { z: 1, f: 0.07 + i * 0.07, w: 1.8 }) + txt(R.X((a1 + b1) / 2), R.Y(f((c + d) / 2)) + 5, String(i + 1), { w: 700, s: 15 }); });
    const j = h.int(0, 2), Tq = (D[j][0] + D[j][1]) / 2 + h.pick([-30, 30]), Pq = f(Math.round(((D[j][2] + D[j][3]) / 2) * 20) / 20);
    return {
      enonce: `Trois domaines de minéraux, simplifiés. Les bornes sont inventées. <br>1 : ${N[0]}<br>2 : ${N[1]}<br>3 : ${N[2]}`, figure: svg(R.H, "Un diagramme : la température en haut, la pression vers le bas, et trois domaines numérotés, l’un sous l’autre", s),
      questions: [
        nombre(`Une roche descend. À partir de quelle pression contient-elle ${LE[M]} ?`, a, mpa ? 100 : 0.1, u, "La pression augmente vers le bas. Quel bord du domaine rencontres-tu en premier ?", [{ v: b, fb: "C’est l’autre bord du domaine, là où ce minéral cesse d’exister.", erreur: X.bord }]),
        nombre(`Quelle est la température la plus basse du domaine ${kb + 1} ?`, D[kb][0], 40, "°C", "Prends le bord gauche du domaine, et monte tout droit.", [{ v: D[kb][1], fb: "C’est le bord droit : la température la plus haute.", erreur: X.bord }]),
        qcm(h, `Une roche s’est transformée à ${Tq}\u00a0°C et ${fr(Pq, 2)} ${u}. Que contient-elle ?`, N.map((n, i) => [Maj(n), i === j, i === j ? `Oui : le point tombe dans le domaine ${j + 1}.` : `C’est le domaine ${i + 1}. Place le point : il n’y tombe pas.`, X.domaine]), "Place le point : la température en haut, la pression à gauche."),
      ],
      correction: [{ t: `Le domaine ${k + 1} commence à ${fr(a, 2)} ${u} et finit à ${fr(b, 2)} ${u}. La borne la plus proche de la surface est celle du haut.` }, { t: `Le bord gauche du domaine ${kb + 1} est à ${D[kb][0]}\u00a0°C.` }, { t: `(${Tq}\u00a0°C ; ${fr(Pq, 2)} ${u}) est dans le domaine ${j + 1} : ${N[j]}.` }],
    };
  },
};

/* ===== 3 : comparer deux roches, décrire un trajet ===== */
const ZONE = { vert: [[160, 380], [0.25, 0.4]], bleu: [[240, 340], [0.7, 0.9]], eclo: [[360, 500], [1.4, 1.9]] };
const ex3 = {
  id: "trajet", titre: "D’une roche à l’autre", niveau: 2, capacites: cap("6.3.1", "6.3.5"), erreurs: [X.echange, X.oubli, X.sens, X.unite],
  gen(h) {
    const paire = h.pick([[0, 1], [1, 2], [0, 2]]), [i, j] = h.pick([true, true, false]) ? paire : [paire[1], paire[0]], tire = (d) => [h.int(ZONE[d.k][0][0] / 10, ZONE[d.k][0][1] / 10) * 10, h.int(ZONE[d.k][1][0] * 20, ZONE[d.k][1][1] * 20) / 20];
    const A = DOMAINES[i], B = DOMAINES[j]; let a = tire(A), b = tire(B); if (Math.abs(a[0] - b[0]) < 60) b = [a[0] + (B.k === "eclo" ? 1 : -1) * 60, b[1]]; if (b[0] < 160) b[0] = a[0] + 60;
    const mpa = h.pick([true, false]), u = mpa ? "MPa" : "GPa", f = (v) => (mpa ? Math.round(v * 1000) : v), P = (v) => `${fr(f(v), 2)} ${u}`, moins = A.mine.filter((m) => !B.mine.includes(m)), plus = B.mine.filter((m) => !A.mine.includes(m)), reste = A.mine.filter((m) => B.mine.includes(m)), v = (L, un, pl) => `${et(L.map((m) => LE[m]))} ${L.length > 1 ? pl : un}`;
    const ph = (m, p) => Maj(`${v(m, "disparaît", "disparaissent")} ; ${v(p, "apparaît", "apparaissent")}`), troisieme = reste.length ? [ph([...moins.slice(1), ...reste], plus), false, `${Maj(LE[reste[0]])} est dans les deux roches.`, X.oubli] : [ph(moins, plus.slice(0, 1)), false, `${Maj(LE[plus[1] || plus[0]])} apparaît aussi dans la roche 2.`, X.oubli];
    const L3 = [[ph(moins, plus), true, "Oui : compare les deux listes, dans les deux sens."], [ph(plus, moins), false, "Tu es parti de la roche 2. Le passage va de la roche 1 à la roche 2.", X.echange]]; if (troisieme[0] !== L3[0][0] && !(reste.length === 0 && plus.length < 2)) L3.push(troisieme); else L3.push([ph(moins.slice(0, 1), plus), false, `${Maj(LE[moins[1]])} aussi disparaît.`, X.oubli]);
    const dP = b[1] > a[1], dT = b[0] > a[0], phrase = (p, t) => `la pression ${p ? "augmente" : "diminue"}, la température ${t ? "augmente" : "diminue"}`, R = repere({ T: [0, 200, 400, 600, 800], y: [0, 0.5, 1, 1.5, 2].map(f), dy: mpa ? 0 : 1, u: `pression (${u})` });
    const s = R.s + pt(R.X(a[0]), R.Y(f(a[1]))) + pt(R.X(b[0]), R.Y(f(b[1]))) + txt(R.X(a[0]) + 12, R.Y(f(a[1])) + 5, "roche 1", { a: "start", w: 700 }) + txt(R.X(b[0]) + 12, R.Y(f(b[1])) + 5, "roche 2", { a: "start", w: 700 });
    return {
      enonce: `Un même gabbro s’est transformé deux fois. Les conditions sont inventées.${tab(["", "minéraux"], [["roche 1", A.mine.join(", ")], ["roche 2", B.mine.join(", ")]])}`, figure: svg(R.H, "Un diagramme : la température en haut, la pression vers le bas ; deux points, la roche 1 et la roche 2", s),
      questions: [
        qcm(h, "De la roche 1 à la roche 2, que se passe-t-il ?", L3, "Prends les minéraux de la roche 1, un par un : sont-ils encore dans la roche 2 ?"),
        qcm(h, "Comment les conditions changent-elles, de la roche 1 à la roche 2 ?", [[1, 1], [1, 0], [0, 1], [0, 0]].map(([p, t]) => { const ok = !!p === dP && !!t === dT; return [Maj(phrase(p, t)), ok, ok ? "Oui : vers le bas, la pression augmente ; vers la droite, la température." : !!p !== dP ? "Reprends la pression : elle augmente vers le bas." : "Reprends la température : elle augmente vers la droite.", X.sens]; }), "Une grandeur à la fois. La pression augmente vers le bas."),
        nombre(`Donne la pression de la roche 2 en ${mpa ? "gigapascals" : "mégapascals"}.`, mpa ? b[1] : Math.round(b[1] * 1000), mpa ? 0.1 : 100, mpa ? "GPa" : "MPa", `Lis d’abord la pression en ${u}. 1 GPa = 1 000 MPa.`, [{ v: f(b[1]), fb: mpa ? "C’est la pression en MPa. Divise par 1 000." : "C’est trop petit : la figure est en GPa. Multiplie par 1 000.", erreur: X.unite }]),
      ],
      correction: [{ t: `Disparaît : ${et(moins)}. Apparaît : ${et(plus)}.${reste.length ? ` Reste : ${et(reste)}.` : ""}` }, { t: `Roche 1 : environ ${a[0]}\u00a0°C et ${P(a[1])}. Roche 2 : environ ${b[0]}\u00a0°C et ${P(b[1])}. Donc ${phrase(dP, dT)}.` }, { t: `${P(b[1])}, c’est ${mpa ? `${fr(b[1], 2)} GPa` : `${fr(b[1] * 1000, 0)} MPa`}. ${dP ? "Ce gabbro s’enfonce." : "Ici, la roche remonte : tout se lit dans l’autre sens."}` }],
    };
  },
};

/* ===== 4 : tester une hypothèse ===== */
const ex4 = {
  id: "tester-hypothese", titre: "Le sort d’une hypothèse", niveau: 2, capacites: cap("6.5.1", "6.1.2"), erreurs: [X.cote, X.total, X.verdict],
  gen(h) {
    const R0 = h.pick([{ n: "un basalte hydraté, dans la plaque", b: 560, p: 2.2, T: [300, 450] }, { n: "une péridotite hydratée, juste au-dessus de la plaque", b: 760, p: 1.6, fond: 1 }, { n: "une péridotite hydratée, juste au-dessus de la plaque", b: 760, p: 1.6, fond: 1 }, { n: "une péridotite sans eau, juste au-dessus de la plaque", b: 1160, p: 2.4, T: [900, 1100] }, { n: "une péridotite hydratée, dans la plaque", b: 760, p: 1.6, T: [500, 750] }]);
    const km = h.int(9, 15) * 10, b = R0.b + h.int(-2, 2) * 20, sol = (k) => b + R0.p * k, S = sol(km), T = R0.fond ? Math.ceil((S + 120) / 50 + h.int(0, 2)) * 50 : h.int(R0.T[0] / 50, R0.T[1] / 50) * 50, fond = T > S, R = repere({ T: [0, 400, 800, 1200, 1600], y: [0, 40, 80, 120, 160], u: "profondeur (km)" });
    const s = R.s + courbe(sol, R, 0, 160, { w: 2.6 }) + txt(R.X(sol(20)) + 8, R.Y(20) + 5, "solidus", { a: "start", w: 700 });
    return {
      enonce: `Une équipe propose : « le magma vient d’<b>${R0.n}</b> ». La courbe est le solidus de cette roche. L’échantillon est à ${km} km et à ${fr(T, 0)}\u00a0°C. L’exemple est inventé.`, figure: svg(R.H, "Un diagramme : la température en haut, la profondeur vers le bas, et le solidus de la roche, une ligne penchée vers la droite", s),
      questions: [
        nombre(`À ${km} km, à partir de quelle température cette roche commence-t-elle à fondre ?`, Math.round(S), 60, "°C", "Pars de la profondeur, va jusqu’à la courbe, puis monte tout droit."),
        qcm(h, `Dans quel état est l’échantillon, à ${fr(T, 0)}\u00a0°C ?`, [["Solide : il est à gauche du solidus", !fond, fond ? `${fr(T, 0)}\u00a0°C, c’est plus que la température où elle commence à fondre.` : "Oui : il ne fait pas assez chaud.", X.cote], ["En partie fondu : il est à droite du solidus", fond, fond ? "Oui : il fait assez chaud pour qu’une partie fonde." : `${fr(T, 0)}\u00a0°C, c’est moins que la température où elle commence à fondre.`, X.cote], ["Tout liquide : il est loin du solidus", false, "Le solidus marque le début de la fusion. Il ne dit pas où elle finit.", X.total]], "Compare la température de l’échantillon avec celle de la question précédente."),
        qcm(h, "Que devient l’hypothèse ?", [["Valide : cette roche donne du liquide", fond, fond ? "Oui : pas de magma sans liquide, et ici il y en a." : "L’échantillon est tout solide. Où serait le liquide ?", X.verdict], ["Invalide : cette roche reste solide", !fond, fond ? "Une partie de l’échantillon est liquide. C’est un magma." : "Oui : une roche solide ne donne pas de magma.", X.verdict], ["Invalide : cette roche donne du liquide", false, "Un magma est un liquide. Du liquide irait donc dans le sens de l’hypothèse.", X.verdict], ["Valide : cette roche reste solide", false, "Une roche toute solide peut-elle donner un magma ?", X.verdict]], "Un magma est un liquide."),
      ],
      correction: [{ t: `À ${km} km, le solidus est à ${fr(Math.round(S / 10) * 10, 0)}\u00a0°C environ. Un écart de 60 °C est accepté.` }, { t: `L’échantillon est à ${fr(T, 0)}\u00a0°C : il est à ${fond ? "droite" : "gauche"} du solidus, donc ${fond ? "en partie fondu (S+L)" : "solide (S)"}.` }, { t: `L’hypothèse est ${fond ? "valide" : "invalide"}.` }],
    };
  },
};

/* ===== 5 : la copie à corriger ===== */
const HISTOIRE = [
  { ok: "La plaque océanique s’enfonce : la pression augmente.", ko: ["La plaque océanique s’enfonce : la pression diminue.", X.sens], fb: "Une roche qui s’enfonce porte plus de roche au-dessus d’elle", autre: "La plaque océanique remonte : la pression augmente.", ae: X.sens },
  { ok: "Les minéraux de la plaque se transforment, à l’état solide.", ko: ["Les minéraux de la plaque fondent, et donnent le magma.", X.plaque], fb: "La plaque est trop froide pour fondre", autre: "Les minéraux de la plaque ne changent pas." },
  { ok: "En se transformant, les minéraux de la plaque libèrent de l’eau.", ko: ["En se transformant, les minéraux de la plaque consomment de l’eau.", X.eau], fb: "Le glaucophane, puis le grenat et la jadéite, tiennent moins d’eau que les minéraux de départ", autre: "En se transformant, les minéraux de la plaque libèrent du magma.", ae: X.plaque },
  { ok: "L’eau monte dans le manteau de la plaque chevauchante.", ko: ["L’eau descend dans le manteau de la plaque subduite.", X.maillon], fb: "L’eau est plus légère que les roches", autre: "L’eau monte dans la croûte de la plaque subduite." },
  { ok: "La péridotite hydratée du manteau chevauchant fond en partie.", ko: ["La péridotite sans eau du manteau chevauchant fond en partie.", X.eau], fb: "Sans eau, il n’y fait pas assez chaud pour fondre", autre: "La péridotite hydratée du manteau chevauchant fond en entier.", ae: X.total },
  { ok: "Le magma refroidit vite en surface : c’est l’andésite.", ko: ["Le magma refroidit vite en surface : c’est la granodiorite.", X.maillon], fb: "La granodiorite a refroidi lentement, en profondeur", autre: "Le magma refroidit lentement en surface : c’est l’andésite." },
];
const ex5 = {
  id: "eau-et-magma", titre: "Une copie à corriger", niveau: 3, capacites: cap("6.3.1", "6.5.1"), erreurs: [X.sens, X.plaque, X.eau, X.total, X.maillon],
  gen(h) {
    const k = h.int(0, 5), H = HISTOIRE[k], deb = Math.max(0, Math.min(2, k - h.int(0, 3))), L = HISTOIRE.slice(deb, deb + 4), kk = k - deb, LT = ["A", "B", "C", "D"], lignes = L.map((x, i) => (i === kk ? x.ko[0] : x.ok));
    return {
      enonce: `Un élève raconte une partie de l’histoire, de la plaque jusqu’à la roche volcanique. Une seule phrase est fausse.${liste(lignes.map((x, i) => `<b>${LT[i]}</b> : ${x}`))}`,
      questions: [
        qcm({ melange: (L) => L }, "Quelle phrase est fausse ?", L.map((x, i) => [`La phrase ${LT[i]}`, i === kk, i === kk ? `Oui. ${H.fb}.` : "Elle est juste. Relis les trois autres, une par une.", i === kk ? undefined : H.ko[1]]), "Vérifie chaque phrase seule, puis son lien avec la suivante."),
        qcm(h, "Quelle phrase faut-il mettre à la place ?", [[H.ok, true, "Oui : l’histoire se tient."], ...h.melange(L.filter((x) => x !== H)).slice(0, 2).map((x) => [x.autre, false, "Sa phrase était juste sur ce point. Celle-ci ne l’est plus.", x.ae || X.maillon])], "Cherche d’abord quelle phrase de la copie est fausse."),
      ],
      correction: [{ t: `La phrase ${LT[kk]} est fausse. ${H.fb}.` }, { t: `On écrit : « ${H.ok} »` }],
    };
  },
};

/* ===== 6 : les conditions de la fusion ===== */
const ex6 = {
  id: "conditions", titre: "Trois courbes", niveau: 2, capacites: cap("6.5.1", "6.1.2"), erreurs: [X.eau, X.bord, X.cote],
  gen(h) {
    const d1 = h.int(8, 9) * 10, d2 = d1 + h.int(6, 8) * 10, c = 0.075, G = (k) => 20 + 13.2 * k - 0.0335 * k * k, Sx = (k) => 1280 + 2.4 * k, E = (k) => G(k) + c * (k - d1) * (k - d2) + (1260 - c * d1 * d2) * Math.exp(-k / 10), km = h.pick([d1 - 30, d1 + 20, Math.round((d1 + d2) / 20) * 10, d2 + 20]), dedans = km > d1 && km < d2, R = repere({ T: [0, 500, 1000, 1500, 2000], y: [0, 50, 100, 150, 200], u: "profondeur (km)" });
    const s = R.s + courbe(Sx, R, 0, 200, { w: 2.4 }) + courbe(E, R, 0, Math.min(200, d2 + 45), { w: 2.4, t: "8 5" }) + courbe(G, R, 0, 195, { w: 2.8, c: C.a });
    return {
      enonce: `Trois courbes, dans une zone de subduction. L’exemple est inventé.${liste(["<b>En rouge</b> : la température du manteau, au-dessus de la plaque (le géotherme).", "<b>En tirets</b> : le solidus de la péridotite hydratée.", "<b>Trait plein</b> : le solidus de la péridotite sans eau."])}`, figure: svg(R.H, "Un diagramme : la température en haut, la profondeur vers le bas ; le géotherme, le solidus hydraté en tirets et le solidus sans eau", s),
      questions: [
        nombre("À partir de quelle profondeur la péridotite hydratée commence-t-elle à fondre ?", d1, 10, "km", "Suis la courbe rouge depuis le haut. Où croise-t-elle les tirets pour la première fois ?", [{ v: d2, fb: "C’est le second croisement : là, la fusion s’arrête.", erreur: X.bord }]),
        nombre("À partir de quelle profondeur ne fond-elle plus ?", d2, 10, "km", "Continue sur la courbe rouge, jusqu’au second croisement.", [{ v: d1, fb: "C’est le premier croisement : là, la fusion commence.", erreur: X.bord }]),
        qcm(h, `À ${km} km, dans ce manteau, quelle péridotite est en partie fondue ?`, [["Ni l’une ni l’autre", !dedans, dedans ? "La courbe rouge est à droite des tirets, à cette profondeur." : "Oui : la courbe rouge est à gauche des deux solidus.", X.cote], ["L’hydratée seulement", dedans, dedans ? "Oui : la courbe rouge a passé les tirets, pas le trait plein." : "À cette profondeur, la courbe rouge est à gauche des tirets.", X.cote], ["Celle sans eau seulement", false, "La courbe rouge n’atteint jamais le trait plein.", X.eau], ["L’une et l’autre", false, "La courbe rouge n’atteint jamais le trait plein.", X.eau]], "Place-toi à cette profondeur. La courbe rouge est-elle à droite d’un solidus ?"),
      ],
      correction: [{ t: `La courbe rouge croise les tirets à ${d1} km, puis à ${d2} km. Un écart de 10 km est accepté. Entre les deux, la péridotite hydratée fond en partie.` }, { t: `${km} km est ${dedans ? "entre" : "hors de"} ces deux bornes : ${dedans ? "la péridotite hydratée fond en partie" : "rien ne fond"}. Sans eau, elle ne fond à aucune profondeur.` }],
    };
  },
};

/* ===== 7 : a-t-elle plongé ? ===== */
const PREUVES = { glaucophane: "schiste bleu", jadéite: "éclogite" }, COMMUNS = ["plagioclase", "pyroxène", "hornblende"];
const ex7 = {
  id: "plonge-ou-non", titre: "Le passé d’une ophiolite", niveau: 3, capacites: cap("6.3.3", "6.3.6"), erreurs: [X.commun, X.index, X.verdict],
  gen(h) {
    const oui = h.pick([true, true, false]), ind = oui ? h.pick(Object.keys(PREUVES)) : null, deux = h.melange(COMMUNS), M = h.melange(oui ? [ind, deux[0], deux[1]] : deux);
    return {
      enonce: `Dans une montagne inventée, une ophiolite contient un gabbro transformé. On y lit trois minéraux : <b>${et(M)}</b>. Une roche peut garder des minéraux d’avant.`,
      questions: [
        qcm(h, "Quel minéral montre une haute pression ?", [...M.map((m) => [Maj(LE[m]), m === ind, m === ind ? "Oui : il n’existe qu’en profondeur." : "Il existe déjà près de la surface : il ne prouve rien.", X.commun]), ["Aucun des trois", !oui, oui ? "Un des trois n’existe qu’en profondeur. Repense aux trois sites des Alpes." : "Oui : tous les trois existent déjà près de la surface.", X.index]], "Écarte ceux qui existent déjà près de la surface."),
        qcm(h, "Deux hypothèses. Laquelle gardes-tu ?", [["Ce gabbro a plongé avant d’arriver en montagne", oui, oui ? "Oui : une haute pression à basse température, c’est une subduction." : "Aucun de ses minéraux ne le montre.", X.verdict], ["Ce gabbro n’a pas plongé avant d’arriver en montagne", !oui, oui ? `${Maj(LE[ind])} ne se forme pas près de la surface. Comment serait-il là ?` : "Oui : rien ne montre une haute pression. L’obduction suffit à l’expliquer.", X.verdict]], "Pars de ta réponse à la première question."),
      ],
      correction: [{ t: oui ? `${Maj(LE[ind])} est un minéral index de haute pression, celui du faciès ${PREUVES[ind]}. Les deux autres sont communs.` : "Les trois minéraux existent près de la surface. Aucun n’est un minéral index de haute pression." }, { t: oui ? "Ce gabbro a donc plongé dans une subduction, puis il est revenu en surface." : "Rien ne montre une subduction. Un morceau d’océan passé sur le continent, l’obduction, suffit." }],
    };
  },
};

/* ===== 8 : la première partie ===== */
const QCMS = [
  { q: "« Dans les zones de subduction, le magma andésitique se forme à partir de la fusion de: »", s: "SVT, 2016, normale", c: "Le magma andésitique vient de la péridotite hydratée de la plaque chevauchante", o: [["La péridotite anhydre (non hydratée) du manteau supérieur de la plaque chevauchante ;", 0, "La bonne plaque. Mais sans eau, fait-il assez chaud ?"], ["La péridotite hydratée du manteau supérieur de la plaque chevauchante ;", 1, "Oui : l’eau, et la plaque du dessus."], ["La péridotite hydratée de la lithosphère subduite (enfouie) ;", 0, "La plaque subduite est trop froide pour fondre."], ["La péridotite anhydre (non hydratée) de la lithosphère subduite.", 0, "La plaque subduite est trop froide, et il manque l’eau."]] },
  { q: "« Les zones de subduction sont caractérisées par un volcanisme andésitique lié à la fusion partielle de la péridotite: »", s: "SVT, 2019, normale", c: "Ce volcanisme vient de la péridotite hydratée de la plaque chevauchante", o: [["hydratée de la plaque en subduction ;", 0, "La plaque en subduction est trop froide pour fondre."], ["non hydratée de la plaque en subduction ;", 0, "La plaque en subduction est trop froide, et il manque l’eau."], ["hydratée de la plaque chevauchante ;", 1, "Oui : l’eau, et la plaque du dessus."], ["non hydratée de la plaque chevauchante.", 0, "La bonne plaque. Mais sans eau, fait-il assez chaud ?"]] },
  { q: "« L’andésite est une roche : »", s: "SVT, 2023, rattrapage", c: "L’andésite est magmatique, à structure microlitique", o: [["magmatique à structure grenue.", 0, "Magmatique, oui. Mais elle a refroidi vite, en surface."], ["magmatique à structure microlitique.", 1, "Oui : une lave refroidie vite."], ["métamorphique à structure foliée.", 0, "Elle vient d’un magma : ce n’est pas une roche transformée à l’état solide."], ["métamorphique à structure schisteuse.", 0, "Elle vient d’un magma : ce n’est pas une roche transformée à l’état solide."]] },
  { q: "« Le refroidissement du magma en surface dans les zones de subduction entraine la formation de : »", s: "SVT, 2022, rattrapage", c: "En surface, ce magma donne l’andésite, à structure microlitique", o: [["l’andésite à structure grenue.", 0, "La bonne roche. Mais en surface, les cristaux ont-ils le temps de grandir ?"], ["la péridotite à structure microlitique.", 0, "La péridotite est la roche du manteau, pas une lave."], ["l’andésite à structure microlitique.", 1, "Oui : en surface, donc vite."], ["la péridotite à structure grenue.", 0, "La péridotite est la roche du manteau, pas une lave."]] },
  { q: "« Le magma andésitique se forme suite à une fusion partielle d’une roche nommée : »", s: "SVT, 2025, normale", c: "Le magma andésitique vient de la péridotite", o: [["le gabbro.", 0, "Il est dans la plaque, trop froide pour fondre."], ["la péridotite.", 1, "Oui : celle du manteau, au-dessus de la plaque."], ["le granite.", 0, "Le granite est une roche des continents, pas du manteau."], ["le basalte.", 0, "Il est dans la plaque, trop froide pour fondre."]] },
];
const DEFS = [
  { s: "SVT, 2019, normale", d: ["Roche magmatique à structure grenue appartenant à la croûte océanique.", "Complexe rocheux appartenant à la lithosphère océanique.", "Roche magmatique à structure microlithique caractérisant les zones de subduction.", "Roche magmatique à structure grenue appartenant au manteau supérieur.", "Roche magmatique à structure grenue caractérisant les zones de collision."], r: [["Le gabbro", 0, "un magma refroidi lentement, dans la croûte de l’océan"], ["La péridotite", 3, "la roche du manteau"]] },
  { s: "SVT, 2023, rattrapage", d: ["Roche magmatique à structure grenue caractérisant les zones de subduction.", "Roche métamorphique à structure foliée, issue des roches argileuses.", "Roche magmatique à structure microlitique appartenant à la croûte océanique.", "Roche magmatique à structure grenue appartenant à la croûte océanique.", "Roche magmatique à structure microlitique caractérisant les zones de collision."], r: [["Granodiorite", 0, "un magma de subduction refroidi en profondeur"], ["Basalte", 2, "une lave du fond de l’océan"], ["Gabbro", 3, "un magma refroidi lentement, dans la croûte de l’océan"]] },
];
const ex8 = {
  id: "partie-un", titre: "La première partie du bac", niveau: 1, capacites: cap("6.1.1", "6.3.1"), erreurs: [X.def, X.eau, X.plaque],
  gen(h) {
    const Q = h.melange([QCMS[h.pick([0, 1, 4])], QCMS[h.pick([2, 3])]]), D = h.pick(DEFS), [n, i, p] = h.pick(D.r.filter(([t]) => t !== "La péridotite" || !(Q.includes(QCMS[4]) || Q.includes(QCMS[0])))); // sinon le mot de l’appariement donne la réponse de l’autre item
    return {
      enonce: "Des items de la première partie, tombés au bac SVT. Ils sont recopiés mot pour mot, avec leurs choix, dans un autre ordre.",
      questions: [...Q.map((x) => item(h, `${x.q} <i>(${x.s})</i>`, x.o)), item(h, `Associe. Quelle définition va avec « ${n} » ? <i>(${D.s})</i>`, D.d.map((t, j) => [`« ${t} »`, j === i, j === i ? `Oui : ${p}.` : "Vérifie chaque mot : l’origine, la structure, l’endroit."]))],
      correction: [...Q.map((x) => ({ t: `${x.c}.` })), { t: `${n} : « ${D.d[i]} » C’est ${p}.` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8];
