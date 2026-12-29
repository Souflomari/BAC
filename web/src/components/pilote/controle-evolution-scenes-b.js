/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Contrôler l'évolution », deuxième partie : les formules en texte (`mol`), les schémas en blocs (`schema`), les cartes de
 * calcul et de sujets (`carte`), les idées retenues (`end`). Aucun dessin de liaison ni de verrerie : des formules sur une ligne et des
 * blocs étiquetés (plan §3). Des schémas : ni échelle, ni quantité.
 */
import { N0, X_EQ, RDT, SAVON, RAP, TEB, B10, B15N, fr } from "./controle-evolution-outils";

const n2 = (x) => fr(x, 2);

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { titre, lab } = O;
  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  /** une ligne de formule en morceaux colorés : [[texte, classe]] */
  const formule = (parent, y, morceaux, fs = 42, x = 500) => {
    const t = E("text", { x, y, class: "ce-f s-ink", "text-anchor": "middle" }, parent);
    t.style.fontSize = fs + "px";
    morceaux.forEach(([txt, cls]) => E("tspan", cls ? { text: txt, class: cls } : { text: txt }, t));
    return t;
  };
  const signe = (parent, y, s) => lab(parent, 500, y, s, "ce-t s-ink", "middle", 40);

  /* ---------- les formules ---------- */
  scene("mol", {
    p: { mode: "base", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      const M = this.M = {}, R = this.R = [], Q = this.Q = [];
      const groupe = (k) => (M[k] = E("g", {}, g));
      const rev = (a, f) => { const r = E("g", {}, a); f(r); R.push(r); };
      const quoi = (a, y) => Q.push(lab(a, 500, y, "?", "ce-t s-a", "middle", 60));

      let a = groupe("base");
      formule(a, 210, [["CH₃–CO–OH"]], 48); signe(a, 268, "+"); formule(a, 328, [["HO⁻"]], 48); signe(a, 400, "→"); quoi(a, 500);
      rev(a, (r) => { formule(r, 476, [["CH₃–CO–O⁻"]], 46); signe(r, 530, "+"); formule(r, 588, [["H₂O"]], 46); });

      a = groupe("nom");
      formule(a, 300, [["CH₃–CH₂–CO–"], ["O", "s-a"], ["–CO–CH₂–CH₃"]], 46);
      lab(a, 500, 366, "en couleur : l’oxygène qui relie les deux moitiés", "ce-s s-c", "middle", 26);
      rev(a, (r) => { lab(r, 500, 480, "3 carbones de chaque côté :", "ce-l s-ink", "middle", 32); lab(r, 500, 534, "l’anhydride propanoïque", "ce-l s-a", "middle", 32); });

      a = groupe("anh");
      formule(a, 200, [["CH₃–CO–O–CO–CH₃"]], 44); signe(a, 256, "+"); formule(a, 314, [["H", "s-a"], ["O–CH₂–CH₃"]], 44); signe(a, 384, "→"); quoi(a, 490);
      rev(a, (r) => { formule(r, 456, [["CH₃–CO–O–CH₂–CH₃"]], 44); signe(r, 510, "+"); formule(r, 568, [["CH₃–CO–O"], ["H", "s-a"]], 44); });

      a = groupe("sapo");
      formule(a, 210, [["CH₃–CO–O–CH₂–CH₃"]], 46); signe(a, 268, "+"); formule(a, 328, [["HO⁻"]], 46); signe(a, 400, "→"); quoi(a, 500);
      rev(a, (r) => { formule(r, 476, [["CH₃–CO–O⁻", "s-a"]], 46); signe(r, 530, "+"); formule(r, 588, [["CH₃–CH₂–OH"]], 46); });

      a = groupe("retour"); // l'ester ne se reforme pas
      formule(a, 230, [["CH₃–CO–O⁻"]], 46); signe(a, 288, "+"); formule(a, 348, [["CH₃–CH₂–OH"]], 46);
      lab(a, 500, 410, "ce que la réaction a donné", "ce-s s-c", "middle", 26);
      rev(a, (r) => { lab(r, 500, 500, "pas d’acide : pas de retour", "ce-l s-a", "middle", 34); });

      a = groupe("tri");
      [["CH₂–O–CO–R", 230], ["CH–O–CO–R", 310], ["CH₂–O–CO–R", 390]].forEach(([t, y]) => { formule(a, y, [[t]], 46, 370).setAttribute("text-anchor", "start"); });
      L(a, "k-ink", 4, 387, 241, 387, 264); L(a, "k-ink", 4, 387, 321, 387, 344);
      lab(a, 500, 456, "R : une longue chaîne de carbones", "ce-s s-c", "middle", 26);
      rev(a, (r) => { lab(r, 500, 536, "3 groupes ester, donc 3 HO⁻", "ce-l s-a", "middle", 34); });

      a = groupe("b17");
      formule(a, 200, [["R–CO–O–CO–R"]], 46); signe(a, 256, "+"); formule(a, 314, [["CH₃–CH₂–OH"]], 46);
      lab(a, 500, 366, "R : CH₃–CH₂–CH₂", "ce-s s-c", "middle", 28);
      this.b17 = lab(a, 500, 470, "?", "ce-t s-a", "middle", 60); Q.push(this.b17);
      rev(a, (r) => { signe(r, 426, "→"); formule(r, 492, [["R–CO–O–CH₂–CH₃"]], 46); signe(r, 546, "+"); formule(r, 602, [["R–CO–OH"]], 46); });
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1);
      Object.entries(this.M).forEach(([id, el]) => show(el, p.mode === id ? 1 : 0));
      const t = { base: ["Un acide et une base", ""], nom: ["Un anhydride à nommer", ""], anh: ["Un anhydride et un alcool", ""], sapo: ["Un ester et la soude", ""], retour: ["Dans le ballon, à la fin", ""], tri: ["Un corps gras", "une seule molécule"], b17: ["Sujet PC 2017, normale", "la deuxième expérience"] };
      this.ti.set(...(t[p.mode] || ["", ""]));
      this.R.forEach((r) => show(r, k)); this.Q.forEach((q) => show(q, clamp(1 - 3 * k, 0, 1)));
    },
  });

  /* ---------- les schémas en blocs ---------- */
  const re = (g, x, y, w, h, cls = "s-bg k-ink", extra = {}) => E("rect", { x, y, width: w, height: h, rx: 8, class: cls, "stroke-width": 3, ...extra }, g);
  const bloc = (g, cx, cy, w, h, lignes, cls, tc = "s-ink", fs = 27) => { re(g, cx - w / 2, cy - h / 2, w, h, cls); lignes.forEach((t, i) => lab(g, cx, cy + 9 + (i - (lignes.length - 1) / 2) * 36, t, `ce-l ${tc}`, "middle", fs)); };
  /** une flèche : le trait s'arrête à la base de la pointe */
  const fleche = (g, x1, y1, x2, y2, c = "ink", w = 5) => {
    const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d, bx = x2 - ux * 18, by = y2 - uy * 18;
    L(g, `k-${c}`, w, x1, y1, bx, by);
    E("path", { d: `M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx - uy * 11).toFixed(1)} ${(by + ux * 11).toFixed(1)}L${(bx + uy * 11).toFixed(1)} ${(by - ux * 11).toFixed(1)}Z`, class: `s-${c}` }, g);
  };
  /** un ion carboxylate : la tête en (0, 0), la chaîne vers la droite sur `l` pixels */
  const ion = (g, l = 150, r = 20) => {
    let d = `M${r} 0`; const n = Math.round(l / 25);
    for (let i = 1; i <= n; i++) d += `L${(r + (i * l) / n).toFixed(1)} ${i % 2 ? -11 : 11}`;
    E("path", { d, class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    E("circle", { cx: 0, cy: 0, r, class: "s-a k-ink", "stroke-width": 3 }, g);
  };
  const becher = (g, x, y, w, h) => { E("path", { d: `M${x} ${y}V${y + h}H${x + w}V${y}`, class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, g); re(g, x + 3, y + h * 0.28, w - 6, h * 0.72 - 3, "s-dim", { opacity: 0.2, "stroke-width": 0, rx: 0 }); };
  const cristal = (g, x, y, s = 13) => E("path", { d: `M${x} ${y - s}l${s} ${s} -${s} ${s} -${s} -${s}z`, class: "s-bg k-a", "stroke-width": 3 }, g);

  scene("schema", {
    p: { jeu: "savon", rv: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", ""); this.G = {}; this.on = []; this.off = [];
      const J = (k) => (this.G[k] = E("g", {}, g));
      const on = (G) => { const q = E("g", {}, G); this.on.push(q); return q; };
      const off = (G) => { const q = E("g", {}, G); this.off.push(q); return q; };
      let G, q;

      /* un ion carboxylate */
      G = J("savon");
      formule(G, 220, [["CH₃–(CH₂)₁₄–CO–O⁻"]], 48);
      q = E("g", { transform: "translate(720 380) scale(-1.7 1.7)" }, G); ion(q, 270, 24);
      lab(G, 500, 470, "le même ion, dessiné : un bout et une chaîne", "ce-s s-c", "middle", 26);
      q = on(G); lab(q, 720, 318, "–CO–O⁻ : hydrophile", "ce-l s-a", "middle", 29); lab(q, 360, 318, "chaîne : hydrophobe", "ce-l s-ink", "middle", 29);

      /* une goutte d'huile */
      G = J("goutte");
      re(G, 40, 126, 920, 506, "cell", { "stroke-width": 2 });
      lab(G, 66, 170, "eau", "ce-l s-ink", "start", 29);
      E("circle", { cx: 560, cy: 380, r: 126, class: "s-bg k-ink", "stroke-width": 4 }, G);
      q = E("g", { transform: "translate(96 560)" }, G); ion(q, 130, 18); lab(G, 66, 526, "tête", "ce-s s-ink", "start", 25); lab(G, 170, 526, "chaîne", "ce-s s-ink", "start", 25); lab(G, 66, 610, "un ion du savon", "ce-s s-ink", "start", 25);
      this.ions = Array.from({ length: 8 }, (_, i) => { const w = E("g", {}, G); ion(w, 84, 17); return { w, a: (i * Math.PI) / 4 + Math.PI / 8 }; });
      lab(G, 560, 389, "huile", "ce-l s-ink", "middle", 29);

      /* le briquet de Döbereiner */
      G = J("briquet");
      bloc(G, 190, 300, 270, 90, ["hydrogène"], "s-bg k-ink"); bloc(G, 190, 440, 270, 90, ["air"], "s-bg k-ink");
      bloc(G, 545, 370, 250, 130, ["mousse", "de platine"], "s-bg k-ink"); fleche(G, 330, 306, 412, 344); fleche(G, 330, 434, 412, 396);
      fleche(G, 676, 370, 752, 370); bloc(G, 858, 370, 196, 90, ["flamme"], "s-bg k-ink");
      q = on(G); lab(q, 545, 490, "masse : la même", "ce-l s-a", "middle", 30);

      /* deux réactions possibles pour l'éthanol */
      G = J("selectif");
      bloc(G, 170, 370, 250, 90, ["éthanol chaud"], "s-bg k-ink");
      bloc(G, 790, 240, 340, 96, ["éthène + eau"], "s-bg k-ink"); bloc(G, 790, 500, 340, 96, ["éthanal", "+ dihydrogène"], "s-bg k-ink");
      fleche(G, 300, 340, 612, 250, "ink", 5); fleche(G, 300, 400, 612, 490, "ink", 5);
      lab(G, 420, 250, "alumine", "ce-l s-ink", "middle", 28);
      this.selQ = off(G); lab(this.selQ, 172, 500, "avec le cuivre : ?", "ce-l s-a", "middle", 28);
      q = on(G); fleche(q, 300, 400, 612, 490, "a", 9); lab(q, 420, 520, "cuivre", "ce-l s-a", "middle", 28);

      /* le chauffage à reflux, en trois blocs */
      G = J("reflux");
      const bas = (H) => { bloc(H, 500, 580, 330, 76, ["chauffe-ballon"], "s-bg k-ink"); bloc(H, 500, 450, 330, 104, ["ballon : mélange", "qui bout"], "s-bg k-ink"); };
      bas(G); fleche(G, 420, 390, 420, 326, "ink");
      q = off(G); lab(q, 420, 300, "vapeurs perdues", "ce-l s-ink", "middle", 28);
      q = on(G); bloc(q, 500, 262, 330, 104, ["réfrigérant :", "eau froide"], "s-bg k-a"); fleche(q, 580, 320, 580, 390, "a"); lab(q, 606, 364, "liquide", "ce-l s-a", "start", 28); lab(q, 396, 364, "vapeurs", "ce-l s-ink", "end", 28); lab(q, 500, 168, "ouvert en haut", "ce-s s-c", "middle", 26);

      G = J("refluxEau");
      bas(G); bloc(G, 500, 262, 330, 104, ["réfrigérant,", "sans eau froide"], "s-bg k-ink"); fleche(G, 420, 390, 420, 322); lab(G, 396, 364, "vapeurs", "ce-l s-ink", "end", 28);
      q = off(G); lab(q, 500, 176, "ouvert en haut", "ce-s s-c", "middle", 26);
      q = on(G); fleche(q, 420, 204, 420, 134, "a"); lab(q, 450, 172, "vapeurs perdues", "ce-l s-a", "start", 28);

      /* deux montages */
      G = J("montages");
      lab(G, 235, 160, "montage A", "ce-l s-ink", "middle", 30); lab(G, 725, 160, "montage B", "ce-l s-ink", "middle", 30); L(G, "k-dim", 2, 440, 140, 440, 620);
      bloc(G, 235, 580, 250, 72, ["on chauffe"], "s-bg k-ink"); bloc(G, 235, 460, 250, 80, ["ballon"], "s-bg k-ink"); bloc(G, 235, 250, 250, 90, ["réfrigérant"], "s-bg k-ink"); fleche(G, 180, 412, 180, 302); fleche(G, 290, 302, 290, 412);
      bloc(G, 580, 580, 220, 72, ["on chauffe"], "s-bg k-ink"); bloc(G, 580, 460, 220, 80, ["ballon"], "s-bg k-ink"); bloc(G, 580, 330, 220, 90, ["colonne"], "s-bg k-ink"); fleche(G, 580, 418, 580, 380);
      fleche(G, 580, 282, 580, 236); bloc(G, 730, 208, 420, 50, ["réfrigérant"], "s-bg k-ink"); fleche(G, 860, 236, 860, 404); bloc(G, 860, 460, 220, 100, ["récipient"], "s-bg k-ink");
      q = on(G); lab(q, 860, 560, `à ${TEB.ester} °C`, "ce-l s-a", "middle", 30); lab(q, 860, 600, "d’abord", "ce-l s-a", "middle", 30);

      /* purifier un solide */
      G = J("cristaux");
      const bords = [[230, "à chaud"], [770, "à froid"]]; bords.forEach(([x]) => { becher(G, x - 150, 220, 300, 270); });
      q = off(G); lab(q, 230, 400, "?", "ce-t s-a", "middle", 50); lab(q, 770, 400, "?", "ce-t s-a", "middle", 50);
      q = on(G); bords.forEach(([x, t]) => lab(q, x, 550, t, "ce-l s-ink", "middle", 30)); lab(q, 230, 400, "tout se dissout", "ce-s s-ink", "middle", 27); fleche(q, 420, 360, 580, 360); for (let i = 0; i < 14; i++) cristal(q, 650 + (i % 7) * 40, 470 - Math.floor(i / 7) * 28); lab(q, 770, 380, "des cristaux", "ce-l s-a", "middle", 29);

      /* la filtration sous vide */
      G = J("filtre");
      E("path", { d: "M330 180V350H670V180", class: "k-ink nofill", "stroke-width": 4.5 }, G); re(G, 333, 230, 334, 118, "s-dim", { opacity: 0.2, "stroke-width": 0, rx: 0 });
      for (let i = 0; i < 16; i++) cristal(G, 360 + (i % 8) * 40, 332 - Math.floor(i / 8) * 28);
      L(G, "k-ink", 7, 330, 353, 670, 353, { "stroke-dasharray": "14 9" }); lab(G, 700, 362, "filtre", "ce-l s-ink", "start", 28); lab(G, 700, 270, "cristaux", "ce-l s-ink", "start", 28); lab(G, 700, 306, "et liquide", "ce-l s-ink", "start", 28);
      E("path", { d: "M470 356V410L360 590H640L530 410V356", class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, G); fleche(G, 600, 470, 740, 470); lab(G, 754, 480, "on aspire l’air", "ce-l s-ink", "start", 28);
      q = on(G); fleche(q, 500, 380, 500, 530, "a", 7); lab(q, 500, 572, "liquide", "ce-l s-a", "middle", 28);

      /* le protocole d'un élève */
      G = J("protocole");
      const ligne = (H, y, t, cls) => { [170, 500, 830].forEach((x, i) => bloc(H, x, y, 270, 100, t[i], cls)); fleche(H, 312, y, 358, y); fleche(H, 642, y, 688, y); };
      lab(G, 36, 176, "son protocole", "ce-l s-ink", "start", 29); ligne(G, 256, [["1. chauffer", "à reflux"], ["2. filtrer", "sous vide"], ["3. mettre", "dans la glace"]], "s-bg k-ink");
      q = on(G); lab(q, 36, 406, "le bon ordre", "ce-l s-a", "start", 29); ligne(q, 486, [["1. chauffer", "à reflux"], ["2. mettre", "dans la glace"], ["3. filtrer", "sous vide"]], "s-bg k-a");

      /* diluer la soude */
      G = J("diluer");
      becher(G, 90, 250, 220, 220); lab(G, 200, 410, "soude", "ce-l s-ink", "middle", 29); lab(G, 200, 526, "concentrée", "ce-l s-ink", "middle", 29);
      becher(G, 540, 190, 360, 330); lab(G, 720, 420, "eau", "ce-l s-ink", "middle", 29);
      q = off(G); lab(q, 424, 360, "?", "ce-t s-a", "middle", 60);
      q = on(G); E("path", { d: "M220 230C300 120 520 110 640 240", class: "k-a nofill", "stroke-width": 6 }, q); E("path", { d: "M654 258l-28 -8 20 -18z", class: "s-a" }, q); lab(q, 420, 580, "peu à peu, en agitant", "ce-l s-a", "middle", 30);
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1);
      this.T.set(p.ti, p.su);
      Object.keys(this.G).forEach((j) => show(this.G[j], j === p.jeu ? 1 : 0));
      this.on.forEach((q) => show(q, clamp(2 * k - 1, 0, 1))); this.off.forEach((q) => show(q, clamp(1 - 2 * k, 0, 1)));
      // les ions arrivent de l'eau, de travers, puis tournent leur chaîne vers l'huile
      this.ions.forEach(({ w, a }) => { show(w, clamp(4 * k, 0, 1)); const d = 168 + 24 * (1 - k); w.setAttribute("transform", `translate(${(560 + d * Math.cos(a)).toFixed(1)} ${(380 + d * Math.sin(a)).toFixed(1)}) rotate(${((a * 180) / Math.PI + 180 - 130 * (1 - k)).toFixed(1)})`); });
    },
  });

  /* ---------- les cartes : [texte, classe, révélation (0 : toujours ; 1 : avec la réponse)] ---------- */
  const C = {
    rdt: { t: "Une synthèse", s: "anhydride éthanoïque + éthanol", l: [[`${n2(RDT.nAl)} mol d’éthanol`], [`${n2(RDT.nAn)} mol d’anhydride`], [`${fr(RDT.nE, 3)} mol d’ester, une fois purifié`], ["r = n(ester obtenu) / n(ester maximal)"], [`n maximal = ${n2(RDT.nAl)} mol (l’éthanol)`, "s-a", 1]] },
    masse: { t: "Du corps gras au savon", s: "", l: [[`corps gras : ${fr(SAVON.m, 1)} g`], [`M(corps gras) = ${fr(SAVON.M, 0)} g·mol⁻¹`], [`M(savon) = ${fr(SAVON.Ms, 0)} g·mol⁻¹`], [`n(corps gras) = ${fr(SAVON.n, 3)} mol`, "s-a", 1], [`n(savon) = 3 × ${fr(SAVON.n, 3)} = ${fr(SAVON.nS, 3)} mol`, "s-a", 1]] },
    rappel: { t: "Sans regarder la leçon", s: "prends une feuille", l: [[`${n2(RAP.ester)} mol d’éthanoate d’éthyle`], [`une solution avec ${n2(RAP.oh)} mol de HO⁻`], ["on attend que plus rien ne change"], [`${n2(RAP.oh)} mol d’ester a réagi`, "s-a", 1]] },
    b10: { t: "Sujet PC 2010, rattrapage", s: "la deuxième expérience", l: [["anhydride + ROH → AH + CH₃–COOH"], [`acide salicylique ROH : ${fr(B10.mAS, 1)} g`], [`anhydride : ${fr(B10.V, 1)} mL ; ρ = ${n2(B10.rho)} g·mL⁻¹`], [`aspirine AH obtenue : ${fr(B10.mAH, 1)} g`], [`M(ROH) = ${B10.MAS} ; M(anhydride) = ${B10.MAn}`], [`M(AH) = ${B10.MAH} g·mol⁻¹`]] },
    b15: { t: "Sujet PC 2015, normale", s: "", l: [[`acide C₆H₅–COOH : ${n2(B15N.mA)} g`], [`éthanol pur : ${B15N.V} mL`], [`M : acide ${B15N.MA} ; éthanol ${B15N.MB}`], [`M : benzoate d’éthyle ${B15N.ME} g·mol⁻¹`], [`ρ(éthanol) = ${n2(B15N.rho)} g·mL⁻¹`], ["(sujet : « g.L⁻¹ », coquille)", "s-c"]] },
    retour: { t: "La dernière question", s: "", l: [[`${n2(N0)} mol d’un ester rare`], ["objectif : récupérer tout son alcool"], ["avec quoi le fait-on réagir ?"]] },
  };
  scene("carte", {
    p: { mode: "rdt", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      E("rect", { x: 30, y: 122, width: 940, height: 520, rx: 8, class: "nofill k-dim", "stroke-width": 2 }, g);
      this.sets = {};
      Object.entries(C).forEach(([id, d]) => {
        const gg = E("g", {}, g);
        this.sets[id] = { gg, lignes: d.l.map(([txt, cls, rv], i) => ({ el: lab(gg, 56, 196 + i * 78, txt, `ce-l ${cls || "s-ink"}`, "start", 36), rv: rv || 0 })) };
      });
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1);
      Object.entries(this.sets).forEach(([id, s]) => { show(s.gg, p.mode === id ? 1 : 0); s.lignes.forEach((l) => show(l.el, l.rv ? k : 1)); });
      const d = C[p.mode] || { t: "", s: "" };
      this.ti.set(d.t, d.s);
    },
  });

  /* ---------- les idées retenues ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = [
        "Anhydride + alcool → ester + acide.",
        "Rapide et totale : pas d’eau formée.",
        "Ester + HO⁻ → carboxylate + alcool.",
        "Un corps gras : 3 HO⁻, 3 ions du savon.",
        "Tête dans l’eau, chaîne dans l’huile.",
        "Catalyseur : accélère, choisit, reste.",
        "Reflux : chauffer sans rien perdre.",
      ].map((l, i) => {
        const gg = E("g", {}, g), y = 160 + i * 74;
        lab(gg, 60, y, String(i + 1), "ce-t s-a", "start", 36); lab(gg, 120, y, l, "ce-l s-ink", "start", 34);
        return gg;
      });
    },
    render() { this.items.forEach((gg, i) => show(gg, clamp(this.p.n - i, 0, 1))); },
  });
}
