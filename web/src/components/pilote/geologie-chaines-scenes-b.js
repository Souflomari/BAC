/* eslint-disable */
// @ts-nocheck
/**
 * La scène `coupe` de « Une lave sous-marine à 2 634 m » (patron : `chaine` de « Une Terre à −18 °C ») : un lieu dessiné et ses repères, un lieu à
 * la fois (`lieu`). Première moitié des lieux : geologie-chaines-scenes-a.js. Ici : les nappes, les plaques et les coupes des sujets.
 * `r` : ce que la réponse révèle ; `s` : le raccourcissement ; `n` : le nombre de paires ou de cartes posées.
 */
import { SUJETS } from "./geologie-chaines-sujets.js";
import { lieuxA } from "./geologie-chaines-scenes-a.js";
import { clamp, f1, NB } from "./geologie-chaines-outils.js";

export function scenesCoupe(ctx, O) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche, bloc, zone, trait, ligne, bande, plaques, repere, legende, motifs } = O;
  const cos = Math.cos, bosse = (x, c, l, h) => h * Math.exp(-(((x - c) / l) ** 2));
  const sujet = (g, k, dessus) => SUJETS[k].forEach(([m, d], i) => { if (m === "trait" || m === "tiret") trait(g, d, "k-ink", 4, m === "tiret" ? "14 9" : ""); else zone(g, d, m, 3); if (dessus) dessus(i, m); });
  const ANC = "hach", JEU = "sed";
  const dents = (g, P, sens = 1, cls = "s-ink") => { // des triangles le long d'un contact, du côté du paquet du dessus
    for (let i = 0; i + 1 < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, l = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / l, s = (y2 - y1) / l, h = 24 * sens; E("path", { d: `M${f1(mx - c * 13)} ${f1(my - s * 13)} L${f1(mx + c * 13)} ${f1(my + s * 13)} L${f1(mx - s * h)} ${f1(my + c * h)} Z`, class: cls }, g); } };
  /** ce qui reste du paquet du dessus, là où le sol est au-dessus du contact */
  const restes = (g, sol, con, a, b, m) => { let P = null; const fin = () => { if (P && P.length > 1) zone(g, `M${P.map(([x]) => `${f1(x)} ${f1(sol(x))}`).join(" L")} L${P.slice().reverse().map(([x]) => `${f1(x)} ${f1(con(x))}`).join(" L")} Z`, m, 4); P = null; }; for (let x = a; x <= b; x += 4) { if (sol(x) < con(x)) (P = P || []).push([x]); else fin(); } fin(); };
  const CON = (x) => 392 + 10 * cos(x / 90), SOL = (x) => 430 - bosse(x, 235, 66, 120) - (x > 470 ? 1 : 0) * 150 * clamp((x - 470) / 110, 0, 1) + bosse(x, 780, 62, 190);

  const LIEUX = {
    ...lieuxA(ctx, O),
    /* du vieux sur du jeune */
    nappe(g) {
      const c = (x) => 440 - (x - 500) * 0.05, s = (x) => 300 - bosse(x, 280, 90, 130) - bosse(x, 520, 100, 100) - bosse(x, 780, 110, 150) + 10 * cos(x / 25);
      zone(g, bande(c, () => 640, 40, 960), JEU, 5); zone(g, bande(s, c, 40, 960, 90), ANC, 5);
      fx(g, 500, 342, "roches anciennes", "ge-ti s-ink", "middle"); fx(g, 500, 536, "roches bien plus jeunes", "ge-ti s-ink", "middle");
      const V = E("g", {}, g); trait(V, `M${ligne(c, 40, 960).join(" L")}`, "k-a", 9); fleche(V, 770, 394, 920, 386, "a", 9); fx(V, 500, 384, "250 à 300 millions d’années", "ge-n s-a", "middle"); fx(V, 500, 578, "35 à 50 millions d’années", "ge-n s-a", "middle"); return (p) => show(V, p.r);
    },
    /* la même, creusée par l'érosion */
    klippe(g) {
      zone(g, bande((x) => Math.max(SOL(x), CON(x)), () => 640, 40, 960, 230), JEU, 5); restes(g, SOL, CON, 40, 960, ANC);
      fx(g, 235, 268, "l’îlot", "ge-n s-ink", "middle"); legende(g, 60, 668, ANC, "roches anciennes"); legende(g, 520, 668, JEU, "roches jeunes");
      const V = E("g", {}, g); trait(V, `M${ligne((x) => 230 - bosse(x, 560, 200, 20), 90, 960).join(" L")} M90 230 L90 392`, "k-a", 5, "14 10"); trait(V, `M${ligne(CON, 90, 960).join(" L")}`, "k-a", 6, "14 10"); fx(V, 500, 176, "le grand paquet, avant l’érosion", "ge-n s-a", "middle"); return (p) => show(V, p.r);
    },
    /* la carte au-dessus, la coupe dessous */
    carte(g) {
      fx(g, 60, 146, "La carte", "ge-n s-ink"); zone(g, "M40 160 H960 V400 H40 Z", JEU, 5); const bord = [[520, 160], [492, 200], [512, 240], [482, 280], [506, 320], [484, 360], [500, 400]];
      zone(g, `M${bord.map((p) => p.join(" ")).join(" L")} H960 V160 Z`, ANC, 5); const rond = (cx, cy, rx, ry) => Array.from({ length: 11 }, (_, i) => [cx + rx * cos((2 * Math.PI * i) / 10), cy + ry * Math.sin((2 * Math.PI * i) / 10)]);
      const K = rond(235, 280, 76, 58), W = rond(782, 280, 62, 50), ch = (P) => `M${P.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L")} Z`; zone(g, ch(K), ANC, 5); zone(g, ch(W), JEU, 5);
      dents(g, bord, -1); dents(g, K, 1); dents(g, W, -1); E("line", { x1: 40, y1: 280, x2: 960, y2: 280, class: "k-a", "stroke-width": 4, "stroke-dasharray": "14 10" }, g); fx(g, 56, 268, "A", "ge-n s-a"); fx(g, 944, 268, "B", "ge-n s-a", "end");
      fx(g, 60, 452, "La coupe, de A à B", "ge-n s-ink"); const C = E("g", { transform: "translate(0 272)" }, g); zone(C, bande((x) => Math.max(SOL(x), CON(x)), () => 500, 40, 960, 230), JEU, 5); C.style.transform = ""; const S2 = E("g", { transform: "translate(0 272) " }, g); restes(S2, SOL, CON, 40, 960, ANC); C.setAttribute("transform", "translate(0 176)"); S2.setAttribute("transform", "translate(0 176)");
      const V = E("g", {}, g); [[330, 228, 1], [690, 228, 2], [430, 340, 3]].forEach(([x, y, n]) => { E("circle", { cx: x, cy: y, r: 27, class: "s-bg k-a", "stroke-width": 5 }, V); fx(V, x, y + 11, String(n), "ge-n s-a", "middle"); }); E("line", { x1: 457, y1: 340, x2: 490, y2: 340, class: "k-a", "stroke-width": 5 }, V); return (p) => show(V, p.r);
    },
    /* le Rif, avant et aujourd'hui */
    rif(g) {
      fx(g, 60, 146, "Avant", "ge-n s-ink"); zone(g, "M40 250 H300 L360 300 H640 L700 250 H960 V350 H40 Z", "calc", 5); E("path", { d: "M300 214 H700 V250 L640 286 H360 L300 250 Z", style: "fill:url(#ge-m-eau)" }, g); E("line", { x1: 300, y1: 214, x2: 700, y2: 214, class: "k-dim", "stroke-width": 4 }, g); zone(g, "M352 292 Q500 272 648 292 L640 312 H360 Z", "sedp", 4);
      fx(g, 500, 342, "flyschs", "ge-n s-ink", "middle"); fx(g, 500, 196, "mer profonde", "ge-n s-ink", "middle"); fx(g, 824, 226, "bord de l’Afrique", "ge-n s-ink", "middle");
      fx(g, 60, 512, "Aujourd’hui", "ge-n s-ink"); zone(g, "M40 540 H960 V640 H40 Z", "calc", 5); zone(g, "M430 540 Q520 474 650 488 Q780 484 866 540 Z", "sedp", 4); trait(g, "M418 541 H880", "k-ink", 9); fx(g, 650, 466, "les flyschs", "ge-n s-ink", "middle"); fx(g, 660, 606, "couches du bord de l’Afrique", "ge-n s-ink", "middle");
      [[60, "Nord", "start"], [940, "Sud", "end"]].forEach(([x, t, a]) => { fx(g, x, 392, t, "ge-ti s-ink", a); fx(g, x, 690, t, "ge-ti s-ink", a); }); const V = E("g", {}, g); fleche(V, 440, 404, 720, 404, "a", 10); return (p) => show(V, p.r);
    },
    /* une coupe muette */
    muette(g) {
      const Y = (m) => (x) => m - 74 * cos((2 * Math.PI * (x - 500)) / 1000), con = () => 330, id = "ge-c-mu"; E("rect", { x: 40, y: 330, width: 920, height: 310 }, E("clipPath", { id }, g)); const C = E("g", { "clip-path": `url(#${id})` }, g);
      [[200, 396, "sed", 5], [396, 470, "sable", 4], [470, 544, "argile", 3], [544, 900, "calc", 2]].forEach(([a, b, m]) => zone(C, bande(Y(a), Y(b), 40, 960, 80), m, 4)); E("rect", { x: 40, y: 330, width: 920, height: 310, class: "nofill k-ink", "stroke-width": 5 }, g);
      zone(g, bande((x) => 210 - 16 * cos(x / 60), con, 40, 960), "hach", 5); trait(g, "M40 330 H960", "k-ink", 11); void con; repere(g, 800, 176, 860, 330, "contact faillé");
      [[500, 274, 1], [120, 412, 5], [500, 372, 4], [500, 436, 3], [500, 556, 2]].forEach(([x, y, n]) => { E("circle", { cx: x, cy: y, r: 25, class: "s-bg k-ink", "stroke-width": 4 }, g); fx(g, x, y + 11, String(n), "ge-n s-ink", "middle"); }); fx(g, 500, 690, "couche 1 : déposée en premier ; couche 5 : en dernier", "ge-p s-dim", "middle");
    },
    /* deux continents se touchent, la poussée continue */
    serre(g) { const A = E("g", {}, g), B = E("g", {}, g); plaques(A, "choc", 30, 210, 0.94); plaques(B, "chaine", 30, 210, 0.94, true); fleche(g, 70, 206, 210, 206, "ink", 11); fleche(g, 930, 206, 790, 206, "ink", 11); fx(g, 170, 620, "croûte continentale", "ge-n s-ink", "middle"); fx(g, 830, 620, "croûte continentale", "ge-n s-ink", "middle"); [170, 830].forEach((x) => E("line", { x1: x, y1: 590, x2: x, y2: 376, class: "k-ink", "stroke-width": 3 }, g)); return (p) => { show(A, 1 - 2 * p.r); show(B, 2 * p.r - 1); }; },
    /* deux croûtes, sans mesure, puis à l'échelle */
    croutes(g) {
      const D = [["du continent", 90, "cont", 35, "2,7"], ["de l’océan", 550, "oph", 7, "3"]].map(([t, x, m, e, d]) => { fx(g, x + 180, 150, `croûte ${t}`, "ge-ti s-ink", "middle"); const q = E("g", {}, g); E("rect", { x, y: 180, width: 360, height: 400, class: "nofill k-dim", "stroke-width": 4, "stroke-dasharray": "14 10" }, q); fx(q, x + 180, 396, "?", "ge-g s-dim", "middle"); const v = E("g", {}, g); zone(v, `M${x} 180 h360 v${e * 11.4} h-360 Z`, m, 5); fx(v, x + 180, 180 + e * 11.4 + 50, `environ ${e}${NB}km`, "ge-n s-a", "middle"); fx(v, x + 180, 180 + e * 11.4 + 92, `densité : environ ${d}`, "ge-p s-ink", "middle"); return { q, v }; });
      return (p) => D.forEach((x) => { show(x.q, 1 - p.r); show(x.v, p.r); });
    },
    /* deux montages, sans nom */
    deux(g) {
      [["subduction", 100, "A"], ["obduction", 370, "B"]].forEach(([e, y, t]) => { plaques(g, e, 150, y, 0.68); fx(g, 60, y + 110, t, "ge-g s-ink", "middle"); }); legende(g, 60, 676, "oph", "croûte de l’océan"); legende(g, 560, 676, "cont", "croûte du continent");
      const V = E("g", {}, g); fx(V, 560, 404, "ophiolite", "ge-n s-a", "middle"); E("rect", { x: 20, y: 362, width: 960, height: 288, rx: 12, class: "nofill k-a", "stroke-width": 6 }, V); return (p) => show(V, p.r);
    },
    /* trois chaînes, décrites par leurs roches */
    trois(g) {
      const N = [["subduction", "Andes", "plis, failles inverses, volcans actifs"], ["obduction", "Oman", "plis, failles inverses, une vaste nappe d’ophiolites"], ["chaine", "Himalaya", "plis, failles inverses, ophiolites au milieu, croûte très épaisse"]].map(([e, n, d], i) => { const y = 104 + i * 204; plaques(g, e, 34, y + 6, 0.46, true); const on = E("rect", { x: 12, y: y - 4, width: 976, height: 196, rx: 12, class: "nofill k-ink", "stroke-width": 5 }, g); fx(g, 550, y + 40, n, "ge-ti s-ink"); bloc(g, 550, y + 110, d, 27, "ge-p s-ink", "start", 35); const t = fx(g, 970, y + 40, e === "chaine" ? "collision" : e, "ge-n s-a", "end"); return { on, t }; });
      return (p) => N.forEach((q, i) => { show(q.t, clamp(p.n - i, 0, 1)); show(q.on, Math.round(p.n) === i ? 1 : 0); });
    },
    /* l'histoire d'une collision : un état par carte posée */
    histoire(g) {
      const S = ["ocean", "ocean", "subduction", "ferme", "choc", "chaine"].map((e, i) => { const gg = E("g", {}, g); plaques(gg, e, 30, 220, 0.94, i === 5); if (i) { fleche(gg, 60, 206, 180, 206, "ink", 10); fleche(gg, 940, 206, 820, 206, "ink", 10); } return gg; });
      return (p) => S.forEach((x, i) => show(x, 1 - 2 * Math.abs(p.n - i)));
    },
    /* trois vignettes à dessiner, puis un modèle */
    vignettes(g) {
      const V = ["avant", "pendant", "après"].map((t, i) => { const y = 104 + i * 204, gg = E("g", {}, g); E("rect", { x: 40, y, width: 640, height: 190, class: "s-bg k-dim", "stroke-width": 4 }, g); fx(g, 710, y + 60, t, "ge-ti s-ink"); const e = ["ocean", "subduction", "chaine"][i]; plaques(gg, e, 78, y + 6, 0.47, i === 2); fleche(gg, 52, y + 26, 130, y + 26, "ink", 8); fleche(gg, 668, y + 26, 590, y + 26, "ink", 8); g.appendChild(gg);
        bloc(gg, 710, y + 124, ["un océan, deux continents", "l’océan plonge", "suture, plis, croûte épaisse"][i], 18, "ge-p s-ink", "start"); return gg; });
      return (p) => V.forEach((x) => show(x, p.r));
    },
    /* 2017, rattrapage : la coupe de la Nouvelle-Calédonie */
    poya(g) {
      sujet(g, "poya"); zone(g, "M250 362 H560 V410 H250 Z", "cont", 3); fx(g, 405, 446, "croûte continentale", "ge-p s-ink", "middle");
      fx(g, 30, 180, "Ouest", "ge-n s-ink"); fx(g, 970, 226, "Est", "ge-n s-ink", "end"); fx(g, 250, 188, "Poya", "ge-n s-ink", "middle"); fx(g, 555, 146, "Koumac-Diahot", "ge-n s-ink", "middle"); fx(g, 702, 188, "Puebo", "ge-n s-ink", "middle");
      const y = 484; legende(g, 40, y, "oph", "nappe ophiolitique"); trait(g, `M40 ${y + 68} H94`, "k-ink", 5, "12 8"); fx(g, 108, y + 78, "« Les ophiolites ont recouvert les unités […] ; celles-ci", "ge-p s-ink"); fx(g, 108, y + 114, "n’apparaissent plus à cause de l’érosion. »", "ge-p s-ink"); E("path", { d: `M40 ${y + 154} H94 L74 ${y + 142}`, class: "k-ink nofill", "stroke-width": 6 }, g); fx(g, 108, y + 164, "« […] les failles inverses et les nappes. »", "ge-p s-ink");
      /* les deux échelles du sujet : 2,5 km en hauteur, 5 km en largeur, de même longueur */ E("path", { d: "M48 332 H40 V384 H48 M62 408 V416 H114 V408", class: "k-dim nofill", "stroke-width": 3 }, g); fx(g, 56, 368, `2,5${NB}km`, "ge-p s-dim"); fx(g, 126, 424, `5${NB}km`, "ge-p s-dim");
    },
    /* 2026, normale : la coupe du Petit Caucase */
    vedi(g) {
      sujet(g, "vedi"); zone(g, "M881.5 272.5 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 Z", "mag", 3); fx(g, 40, 206, "A", "ge-g s-ink"); fx(g, 960, 206, "B", "ge-g s-ink", "end"); [[190, 300, 144, 214], [280, 300, 234, 214], [754, 320, 726, 276], [812, 346, 784, 300]].forEach((a) => fleche(g, ...a, "a", 6));
      fx(g, 250, 176, "chevauchements", "ge-n s-ink", "middle"); fx(g, 384, 218, "ophiolites", "ge-n s-ink", "middle"); fx(g, 566, 218, "lac Sevan", "ge-n s-ink", "middle"); fx(g, 770, 176, "suture ophiolitique", "ge-n s-ink", "middle");
      [["oph", "ophiolite"], ["cont", "socle ancien"], ["faille", "faille inverse"], ["hach", "formations volcaniques"], ["volc", "roches volcaniques"], ["mag", "roche plutonique"]].forEach(([k, t], i) => legende(g, 50 + (i % 2) * 460, 500 + Math.floor(i / 2) * 58, k, t)); fleche(g, 100, 704, 56, 678, "a", 6); fx(g, 118, 702, "mouvement des blocs", "ge-p s-ink");
    },
    /* 2026, normale : trois états du Petit Caucase */
    caucase(g) {
      const D = ["−95 à −75 Ma", "−75 à −65 Ma", "−13 à −6 Ma"], T = ["Un océan sépare deux blocs", "Le bloc de gauche touche les volcans", "Une seule masse, une chaîne"], Y = [58, -26, -100], H = [118, 318, 516], N = ["subduction", "blocage, puis collision", "suture, déformations"];
      fx(g, 30, 96, "Sud-Arménien", "ge-p s-ink"); fx(g, 312, 96, "océan", "ge-p s-ink", "middle"); fx(g, 590, 96, "Eurasiatique", "ge-p s-ink", "end");
      const on = D.map((d, i) => { const gg = E("g", { transform: `translate(0 ${Y[i]})` }, g); sujet(gg, `caucase${i + 1}`); fx(g, 610, H[i] + 28, d, "ge-ti s-ink"); bloc(g, 610, H[i] + 82, T[i], 22, "ge-p s-ink", "start"); const t = fx(g, 610, H[i] + 158, N[i], "ge-n s-a"); return { t, c: E("rect", { x: 8, y: H[i] - 10, width: 984, height: 199, rx: 12, class: "nofill k-ink", "stroke-width": 5 }, g) }; });
      return (p) => on.forEach((q, i) => { show(q.t, clamp(p.n - i, 0, 1)); show(q.c, Math.round(p.n) === i ? 1 : 0); });
    },
    /* 2023, rattrapage : la coupe des Alpes */
    alpes(g) {
      sujet(g, "alpes"); fx(g, 40, 130, "NO", "ge-n s-ink"); fx(g, 950, 130, "SE", "ge-n s-ink", "end"); fleche(g, 440, 48, 505, 48, "ink", 9); fleche(g, 600, 48, 535, 48, "ink", 9); fx(g, 426, 59, "plaque eurasiatique", "ge-n s-ink", "end"); fx(g, 614, 59, "plaque africaine", "ge-n s-ink");
      fx(g, 470, 128, "Chenaillet", "ge-p s-ink", "middle"); fx(g, 652, 112, "Queyras", "ge-p s-ink", "middle"); fx(g, 780, 126, "Viso", "ge-p s-ink", "middle");
      [[0, 163], [20, 275], [40, 387]].forEach(([k, y]) => { E("line", { x1: 86, y1: y, x2: 104, y2: y, class: "k-ink", "stroke-width": 4 }, g); fx(g, 78, y + 11, String(k), "ge-n s-ink", "end"); }); fx(g, 40, 480, `profondeur, en km ; le trait : 20${NB}km`, "ge-p s-dim"); E("line", { x1: 850, y1: 470, x2: 942, y2: 470, class: "k-ink", "stroke-width": 7 }, g);
      [["cont", "croûte continentale"], ["man", "manteau"], ["oph", "ophiolite"], ["sedp", "sédiments océaniques"], ["faille", "failles"]].forEach(([k, t], i) => legende(g, 40 + (i % 2) * 535, 506 + Math.floor(i / 2) * 54, k, t)); fx(g, 643, 641, "(plissés)", "ge-p s-ink");
    },
  };

  scene("coupe", {
    p: { lieu: "chenaillet", r: 0, s: 0, n: 0, ti: "", su: "" },
    build(g) { motifs(g); this.T = titre(g); this.L = {}; for (const k in LIEUX) { const gg = E("g", {}, g); const maj = LIEUX[k].call({}, gg); this.L[k] = { gg, maj }; } },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.L) { const on = k === p.lieu; show(this.L[k].gg, on ? 1 : 0); if (on && this.L[k].maj) this.L[k].maj(p); } },
  });
}
