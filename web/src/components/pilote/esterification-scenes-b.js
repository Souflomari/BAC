/* eslint-disable */
// @ts-nocheck
/**
 * Scènes d'« Estérification et hydrolyse », deuxième partie : les formules semi-développées en texte (`mol`), le tableau
 * d'avancement (`tableau`), l'axe de Q_r avec les quantités (`qr`), les cartes de calcul et de sujets (`carte`), les idées
 * retenues (`end`). Aucun dessin de liaison : une formule s'écrit sur une ligne (spec §3).
 */
import {
  K, N0, X_EQ, RESTE, APRES_AJOUT, QR_AJOUT, AJOUT, X_RAPPEL, N_RAPPEL, X_EXCES, B_EXCES, B23, B13, B12, B15, COPIE, XEQ_03, fr,
} from "./esterification-outils";

const n2 = (x) => fr(x, 2);

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  /** une ligne de formule en morceaux colorés : [[texte, classe]] */
  const formule = (parent, x, y, morceaux, fs = 34, anchor = "middle") => {
    const t = E("text", { x, y, class: "eh-f s-ink", "text-anchor": anchor }, parent);
    t.style.fontSize = fs + "px";
    morceaux.forEach(([txt, cls]) => E("tspan", cls ? { text: txt, class: cls } : { text: txt }, t));
    return t;
  };

  /* ---------- les formules ---------- */
  scene("mol", {
    p: { mode: "acide", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      const M = this.M = {};
      const groupe = (k) => (M[k] = E("g", {}, g));
      let a, b;

      a = groupe("acide");
      formule(a, 500, 330, [["CH₃–CH₂–CO–OH"]], 56);
      this.acideR = lab(a, 500, 440, "l’acide propanoïque : 3 carbones", "eh-l s-a", "middle", 32);

      a = groupe("groupes");
      formule(a, 500, 230, [["CH₃–CH₂–CO–OH"]], 38);
      formule(a, 500, 380, [["CH₃–CO–O–CH₂–CH₃"]], 38);
      formule(a, 500, 530, [["CH₃–CO–O–CO–CH₃"]], 38);
      ["A", "B", "C"].forEach((n, i) => lab(a, 180, 230 + i * 150, n, "eh-l s-ink", "middle", 34));
      this.gr = [
        lab(a, 500, 276, "–CO₂H, carboxyle : un acide", "eh-l s-a", "middle", 28),
        lab(a, 500, 426, "–CO₂R : un ester", "eh-l s-a", "middle", 28),
        lab(a, 500, 576, "–CO–O–CO– : un anhydride", "eh-l s-a", "middle", 28),
      ];

      a = groupe("equation");
      formule(a, 500, 210, [["CH₃–CO–"], ["OH", "s-a"]], 46);
      lab(a, 500, 262, "+", "eh-l s-ink", "middle", 36);
      formule(a, 500, 322, [["H", "s-a"], ["O–CH₂–CH₃"]], 46);
      lab(a, 500, 372, "en couleur : ce qui est perdu", "eh-s s-c", "middle", 26);
      this.eqR = E("g", {}, a);
      lab(this.eqR, 500, 452, "⇄", "eh-t s-ink", "middle", 46);
      formule(this.eqR, 500, 526, [["CH₃–CO–O–CH₂–CH₃"]], 42);
      lab(this.eqR, 500, 590, "+  H₂O", "eh-l s-ink", "middle", 36);

      a = groupe("nommer");
      formule(a, 500, 270, [["CH₃–CH₂–CO–"], ["O–CH₃", "s-a"]], 50);
      lab(a, 500, 334, "en couleur : la partie après CO", "eh-s s-c", "middle", 26);
      this.noR = E("g", {}, a);
      lab(this.noR, 500, 440, "partie avec CO : propanoate", "eh-l s-ink", "middle", 32);
      lab(this.noR, 500, 494, "autre partie : de méthyle", "eh-l s-a", "middle", 32);

      a = groupe("remonter");
      formule(a, 500, 250, [["H–CO–O–CH₂–CH₃"]], 52);
      this.reR = E("g", {}, a);
      lab(this.reR, 500, 334, "on coupe entre CO et O", "eh-s s-c", "middle", 26);
      formule(this.reR, 500, 440, [["H–CO–"], ["OH", "s-a"]], 42);
      lab(this.reR, 500, 484, "l’acide méthanoïque", "eh-s s-c", "middle", 26);
      formule(this.reR, 500, 560, [["H", "s-a"], ["O–CH₂–CH₃"]], 42);
      lab(this.reR, 500, 604, "l’éthanol", "eh-s s-c", "middle", 26);

      a = groupe("hydrolyse");
      formule(a, 500, 210, [["CH₃–CH₂–CO–O–CH₃"]], 44);
      lab(a, 500, 268, "+  H₂O", "eh-l s-ink", "middle", 36);
      lab(a, 500, 348, "⇄", "eh-t s-ink", "middle", 46);
      this.hyQ = lab(a, 500, 440, "?", "eh-t s-a", "middle", 60);
      this.hyR = E("g", {}, a);
      formule(this.hyR, 500, 440, [["CH₃–CH₂–CO–OH"]], 42);
      lab(this.hyR, 500, 508, "+", "eh-l s-ink", "middle", 36);
      formule(this.hyR, 500, 576, [["CH₃–OH"]], 42);
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1);
      Object.entries(this.M).forEach(([id, el]) => show(el, p.mode === id ? 1 : 0));
      const titres = {
        acide: ["Une molécule", ""], groupes: ["Trois formules", ""], equation: ["Un acide et un alcool", ""],
        nommer: ["Un ester à nommer", ""], remonter: ["D’où vient cet ester ?", ""], hydrolyse: ["Un ester et de l’eau", ""],
      };
      this.ti.set(...(titres[p.mode] || ["", ""]));
      show(this.acideR, k); this.gr.forEach((x) => show(x, k)); show(this.eqR, k); show(this.noR, k); show(this.reR, k);
      show(this.hyR, k); show(this.hyQ, k > 0.01 ? 0 : 1);
    },
  });

  /* ---------- le tableau d'avancement ---------- */
  const T = {
    compo: { sous: "acide éthanoïque + éthanol", cols: ["acide", "alcool", "ester", "eau"], lignes: [["au départ (mol)", [n2(N0), n2(N0), "0", "0"]], ["en cours", [`${n2(N0)} − x`, `${n2(N0)} − x`, "x", "x"]]], fin: [`x = ${n2(X_EQ)} mol`, [n2(RESTE), n2(RESTE), n2(X_EQ), n2(X_EQ)]] },
    kq: { sous: "au palier", cols: ["acide", "alcool", "ester", "eau"], lignes: [["à l’équilibre (mol)", [n2(RESTE), n2(RESTE), n2(X_EQ), n2(X_EQ)]]] },
    quatre: { sous: "quatre espèces dans un volume V", cols: ["acide", "alcool", "ester", "eau"], lignes: [["à l’équilibre (mol)", ["n₁", "n₂", "n₃", "n₄"]]] },
    hydro: { sous: "départ : ester et eau", cols: ["ester", "eau", "acide", "alcool"], lignes: [["au départ (mol)", [n2(N0), n2(N0), "0", "0"]]] , fin: ["à l’équilibre", [n2(X_EQ), n2(X_EQ), n2(RESTE), n2(RESTE)]] },
    c03: { sous: "0,30 mol de chaque réactif", cols: ["acide", "alcool", "ester", "eau"], lignes: [["au départ (mol)", ["0,30", "0,30", "0", "0"]], ["à l’équilibre", ["0,30 − x", "0,30 − x", "x", "x"]]], fin: ["x trouvé", [n2(0.3 - XEQ_03), n2(0.3 - XEQ_03), n2(XEQ_03), n2(XEQ_03)]] },
    rappel: { sous: "K = 4,0", cols: ["acide", "alcool", "ester", "eau"], lignes: [["au départ (mol)", [fr(N_RAPPEL, 1), fr(N_RAPPEL, 1), "0", "0"]], ["à l’équilibre", ["?", "?", "?", "?"]]], fin: ["trouvé", [n2(N_RAPPEL - X_RAPPEL), n2(N_RAPPEL - X_RAPPEL), n2(X_RAPPEL), n2(X_RAPPEL)]] },
    exces: { sous: "deux moles d’alcool", cols: ["acide", "alcool", "ester", "eau"], lignes: [["au départ (mol)", [n2(N0), n2(B_EXCES), "0", "0"]], ["à l’équilibre", [`${n2(N0)} − x`, `${n2(B_EXCES)} − x`, "x", "x"]]], fin: [`x = ${n2(X_EXCES)} mol`, [n2(N0 - X_EXCES), n2(B_EXCES - X_EXCES), n2(X_EXCES), n2(X_EXCES)]] },
    b23: { sous: "sujet 2023 N : acide éthanoïque + méthanol", cols: ["acide", "alcool", "ester", "eau"], lignes: [["au départ (mol)", [n2(B23.n0), n2(B23.n0), "0", "0"]], ["à l’équilibre", [`${n2(B23.n0)} − x`, `${n2(B23.n0)} − x`, "x", "x"]]], fin: ["palier lu sur C₂", [n2(B23.neq), n2(B23.neq), n2(B23.x), n2(B23.x)]] },
  };
  scene("tableau", {
    p: { mode: "compo", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.sets = {};
      const cx = [300, 490, 680, 850];
      Object.entries(T).forEach(([id, d]) => {
        const gg = E("g", {}, g);
        d.cols.forEach((c, i) => { lab(gg, cx[i] + 40, 190, c, "eh-l s-ink", "middle", 30); });
        L(gg, "k-ink", 3, 20, 214, 980, 214);
        d.lignes.forEach(([nom, vals], j) => {
          const y = 300 + j * 130;
          lab(gg, 20, y - 36, nom, "eh-s s-c", "start", 24);
          vals.forEach((v, i) => lab(gg, cx[i] + 40, y + 14, v, "eh-l s-ink", "middle", 30));
          L(gg, "k-dim", 1.5, 20, y + 52, 980, y + 52);
        });
        let fin = null;
        if (d.fin) {
          const y = 300 + d.lignes.length * 130;
          fin = E("g", {}, gg);
          lab(fin, 20, y - 36, d.fin[0], "eh-s s-a", "start", 24);
          d.fin[1].forEach((v, i) => lab(fin, cx[i] + 40, y + 14, v, "eh-l s-a", "middle", 30));
        }
        this.sets[id] = { gg, fin };
      });
    },
    render() {
      const p = this.p;
      Object.entries(this.sets).forEach(([id, s]) => { show(s.gg, p.mode === id ? 1 : 0); if (s.fin) show(s.fin, clamp(p.rv, 0, 1)); });
      this.ti.set("Tableau d’avancement", (T[p.mode] || {}).sous || "");
    },
  });

  /* ---------- l'axe des quotients ---------- */
  scene("qr", {
    p: { mode: "critere", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      const X = this.X = (q) => 80 + (q / 5) * 840;
      this.ax = E("g", {}, g);
      L(this.ax, "k-ink", 3, X(0), 590, X(5) + 16, 590, { "marker-end": "url(#arw)" });
      for (let q = 0; q <= 5; q++) { L(this.ax, "k-ink", 2, X(q), 583, X(q), 599); lab(this.ax, X(q), 634, fr(q, 0), "eh-s s-c", "middle", 24); }
      this.kG = E("g", {}, this.ax);
      L(this.kG, "k-ink", 3, X(K), 548, X(K), 602, { "stroke-dasharray": "6 5" });
      lab(this.kG, X(K), 534, `*K* = ${fr(K, 1)}`, "eh-l s-ink", "middle", 30);
      this.cur = E("g", {}, this.ax);
      E("circle", { cx: 0, cy: 590, r: 12, class: "s-a" }, this.cur);
      this.curT = lab(this.cur, 0, 534, "", "eh-l s-a", "middle", 30);

      this.big = E("g", {}, g);
      // la taille de la classe l'emporterait sur celle de `lab` : on la pose sur le texte
      [lab(this.big, 500, 250, `*K* = ${fr(K, 1)}`, "eh-t s-ink", "middle", 54),
        lab(this.big, 500, 350, `*Q*_{r} = ${fr(1, 1)}`, "eh-t s-a", "middle", 54)].forEach((t) => { t.style.fontSize = "54px"; });

      this.bG = E("g", {}, g);
      const noms = ["acide", "alcool", "ester", "eau"];
      const vals = [RESTE, RESTE, X_EQ, X_EQ];
      L(this.bG, "k-dim", 2, 90, 430, 910, 430);
      this.bars = noms.map((n, i) => {
        const x = 200 + i * 200, h = (v) => (v / 2) * 230;
        E("rect", { x: x - 55, y: 430 - h(vals[i]), width: 110, height: h(vals[i]), class: "f-b k-ink", "stroke-width": 3 }, this.bG);
        const v = lab(this.bG, x, 430 - h(vals[i]) - 14, n2(vals[i]), "eh-l s-ink", "middle", 28);
        lab(this.bG, x, 468, n, "eh-l s-ink", "middle", 28);
        let plus = null;
        if (i === 1) {
          plus = E("g", {}, this.bG);
          E("rect", { x: x - 55, y: 430 - h(APRES_AJOUT.alcool), width: 110, height: h(APRES_AJOUT.alcool) - h(vals[i]), class: "f-a k-a", "stroke-width": 3 }, plus);
          lab(plus, x, 430 - h(APRES_AJOUT.alcool) - 14, n2(APRES_AJOUT.alcool), "eh-l s-a", "middle", 28);
        }
        return { v, plus };
      });
      this.ajT = lab(this.bG, 500, 150, `+ ${n2(AJOUT)} mol d’alcool`, "eh-l s-a", "middle", 30);
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1), aj = p.mode === "ajout";
      this.ti.set(aj ? "On ajoute de l’alcool" : "Un quotient et sa constante", aj ? "au palier, puis juste après" : "");
      show(this.big, p.mode === "critere" ? 1 : 0);
      show(this.bG, aj ? 1 : 0);
      this.bars.forEach(({ v, plus }) => { if (plus) { show(plus, k); show(v, 1 - clamp(k * 2, 0, 1)); } });
      const q = aj ? QR_AJOUT : 1;
      this.cur.setAttribute("transform", `translate(${this.X(q).toFixed(1)} 0)`);
      setFx(this.curT, `*Q*_{r} = ${fr(q, 1)}`);
      show(this.cur, k);
    },
  });

  /* ---------- les cartes : [texte, classe, révélation (0 : toujours ; 1 : avec la réponse), taille] ---------- */
  const C = {
    enonce03: { t: "Un nouveau mélange", s: "", l: [["0,30 mol d’acide éthanoïque"], ["0,30 mol d’éthanol"], ["K = 4,0"]] },
    exp: { t: "Qui compare quoi ?", s: "deux ballons identiques", l: [["ballon 1 : acide + alcool"], ["ballon 2 : le même mélange,"], ["avec de l’acide sulfurique"], ["on compare la quantité d’ester"]] },
    chaud: { t: "Le même mélange, chauffé", s: "K ne varie presque pas ici", l: [["à 20 °C, puis à 60 °C"]] },
    calc_exces: { t: "Deux moles d’alcool", s: "une équation du second degré", l: [["x² / [(1,00 − x)(2,00 − x)] = 4,0"], ["3x² − 12x + 8 = 0"], ["deux racines : 0,85 et 3,15"]] },
    rdt: { t: "Le rendement", s: "", l: [["r = n(ester obtenu) / n(ester maximal)"], ["1,00 mol d’acide"], ["2,00 mol d’alcool"], [`${n2(X_EXCES)} mol d’ester obtenu`], ["si la réaction était totale : ?", "s-c"], [`n maximal = ${n2(1)} mol (l’acide)`, "s-a", 1]] },
    copie: { t: "La copie d’un élève", s: `${n2(COPIE.n)} mol d’acide et ${n2(COPIE.n)} mol d’alcool, à l’équilibre`, l: [[`1.  n(acide) = n(alcool) = ${n2(COPIE.reste)} mol`], [`2.  n(ester) = n(eau) = ${n2(COPIE.x)} mol`], [`3.  K = n(ester) / (n(acide) × n(alcool))`], [`4.  K = ${fr(COPIE.faux, 0)}`], ["Correction : K = n(ester) × n(eau)", "s-a", 1], [`/ (n(acide) × n(alcool)) = ${fr(COPIE.juste, 1)}`, "s-a", 1]] },
    bac23: { t: "Sujet PC 2023, session normale", s: "partie 3 : acide éthanoïque + méthanol", l: [["n₀(acide) = n₀(méthanol) = 0,9 mol"], ["deux mélanges, à la même température θ"], ["une courbe avec catalyseur, l’autre sans"]] },
    q31: { t: "3-1 : la rédaction", s: "écrire l’équation (0,5 point)", l: [["CH₃–CO–OH + CH₃–OH"], ["⇄ CH₃–CO–O–CH₃ + H₂O"]] },
    b23aj: { t: "3-6 : on ajoute de l’acide", s: "", l: [["au palier : ester 0,60 ; eau 0,60"], ["acide 0,30 + 0,1 = 0,40"], ["méthanol 0,30"], [`x nouveau = ${n2(B23.xNeuf)} mol ; limitant : méthanol`, "s-a", 1]] },
    b13: { t: "Sujet PC 2013, rattrapage", s: "2 : synthèse du méthanoate d’éthyle", l: [[`${B13.n0} mmol d’acide méthanoïque`], [`${B13.n0} mmol d’éthanol`], ["quelques gouttes d’acide sulfurique"]] },
    b13ex: { t: "Question 2-6", s: "sujet PC 2013, rattrapage", l: [[`n₁ = ${B13.n1} mmol d’acide méthanoïque`], [`n₂ = ${B13.n2} mmol d’éthanol`], [`à vérifier : x′éq = ${fr(B13.xf2, 1)} mmol`], [`même K qu’en 2-5, à la précision près`, "s-a", 1]] },
    b12: { t: "Sujet PC 2012, session normale", s: "synthèse de l’ester E (acétate de linalyle)", l: [[`${fr(B12.mA, 1)} g d’alcool ROH`], [`${B12.mE} g d’ester E obtenu`], ["mélange équimolaire, catalyseur, reflux"], [`M(ROH) = ${B12.MA} g·mol⁻¹`], [`M(E) = ${B12.ME} g·mol⁻¹`]] },
    b12m: { t: "Question 2-3-b", s: "sujet PC 2012, session normale", l: [["« Proposer deux méthodes différentes"], ["permettant l’augmentation du rendement"], ["de cette réaction. »"]] },
    b15: { t: "Sujet PC 2015, rattrapage", s: "synthèse de la phéromone (P)", l: [[`${fr(B15.V, 1)} mL d’acide éthanoïque pur`], [`${fr(B15.nB, 2)} mol d’alcool (B) C₅H₁₁–OH`], [`${fr(B15.mP, 2)} g de phéromone (P) à l’équilibre`], [`ρ = ${fr(B15.rho, 2)} g·mL⁻¹ (acide pur)`], [`M : acide ${B15.M}, (P) ${B15.MP} g·mol⁻¹`]] },
    retour: { t: "La dernière question", s: "", l: [["1,00 mol d’un acide cher"], ["objectif : plus de 0,90 mol d’ester"], ["et l’obtenir en quelques jours"], ["que prendre, et que faire ?"]] },
    rappelK: { t: "Sans regarder la leçon", s: "écris le tableau sur une feuille", l: [[`${fr(N_RAPPEL, 1)} mol d’acide, ${fr(N_RAPPEL, 1)} mol d’alcool`], [`K = ${fr(K, 1)}`], ["quel pourcentage de l’acide a réagi ?"]] },
  };
  scene("carte", {
    p: { mode: "bac23", rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      E("rect", { x: 30, y: 122, width: 940, height: 520, rx: 8, class: "nofill k-dim", "stroke-width": 2 }, g);
      this.sets = {};
      Object.entries(C).forEach(([id, d]) => {
        const gg = E("g", {}, g);
        const lignes = d.l.map(([txt, cls, rv, fs], i) => ({ el: lab(gg, 56, 196 + i * 74, txt, `eh-l ${cls || "s-ink"}`, "start", fs || 36), rv: rv || 0 }));
        this.sets[id] = { gg, lignes };
      });
    },
    render() {
      const p = this.p, k = clamp(p.rv, 0, 1);
      Object.entries(this.sets).forEach(([id, s]) => { show(s.gg, p.mode === id ? 1 : 0); s.lignes.forEach((l) => show(l.el, l.rv ? k : 1)); });
      const d = C[p.mode] || { t: "", s: "" };
      this.ti.set(d.t, d.s);
      // la carte du sujet rédigé est très réduite au téléphone : ses textes sont écrits plus grand pour rester lisibles
      this.ti.S.style.fontSize = this.ti.T.style.fontSize = p.mode === "b15" ? "36px" : "";
      if (this.sets.b15) this.sets.b15.lignes.forEach((l) => { l.el.style.fontSize = "36px"; });
    },
  });

  /* ---------- les idées retenues ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      const I = [
        "Acide + alcool ⇄ ester + eau.",
        "Lente et limitée : un palier, des mois.",
        "K compte l’eau : ce n’est pas le solvant.",
        "Catalyseur, chaleur : plus tôt.",
        "Excès, eau enlevée : plus loin.",
        "Rendement : sur le réactif limitant.",
        "Au palier, les deux sens continuent.",
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 160 + i * 74;
        lab(gg, 60, y, String(i + 1), "eh-t s-a", "start", 36);
        lab(gg, 120, y, l, "eh-l s-ink", "start", 34);
        return gg;
      });
    },
    render() {
      this.items.forEach((gg, i) => show(gg, clamp(this.p.n - i, 0, 1)));
    },
  });
}
