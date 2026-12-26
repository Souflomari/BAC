/* eslint-disable */
// @ts-nocheck
/**
 * Scène NOUVELLE de la leçon « La génétique humaine » : `arbre` (accordée par le propriétaire, plan §3.2).
 *
 * Une famille lue dans `FAM` (genetique-humaine-outils.js) : les générations en chiffres romains à gauche ;
 * un carré (homme), un cercle (femme) ; plein : malade, vide : sain ; le numéro en indice sous chaque
 * symbole (III₄, la forme des sujets) ; un trait entre les conjoints, doublé si l'union est consanguine ;
 * le trait de fratrie ; l'enfant attendu, un losange « ? » ; la légende à quatre entrées, mot pour mot celle
 * des sujets. Les positions sont CALCULÉES par `disposer` (centrage des unions, largeur des fratries).
 *
 * Paramètres :
 *   fam    la famille (clé de FAM), ou null : une scène presque vide (les questions de la Partie I)
 *   leg    1 : la légende ; lcd : 1 y ajoute « conductrice » ; cd : 1 pose le point des conductrices
 *   gt     { individu: génotype } écrit sous le symbole, un par un (250 ms entre deux)
 *   win    la « fenêtre de test » : les individus encadrés ; wcap : sa légende d'une ligne ; le cadre
 *          naît sur sa première position, puis GLISSE d'un couple à l'autre (transition CSS)
 *   hl     les individus soulignés en accent
 *   q      0, 1, 2 : l'enfant attendu naît puis est révélé (voir FAM.q)
 *   inc    les individus dessinés « ? » : phénotype caché, sexe visible
 *   gen    la première génération affichée (les ancêtres d'un cas consanguin n'apparaissent qu'à la fin)
 *   ti, su le titre et le sous-titre ; src : la référence d'un sujet ; nb : son NB
 * Ce que la scène cache jusqu'à la réponse : tout génotype (`gt` vide), la fenêtre, les points de
 * conductrice, les phénotypes `inc`, toute phrase sur le mode.
 * Couleurs : des classes seulement. Mouvement : seulement des fondus et le glissement de la fenêtre ; un
 * mouvement réduit les supprime.
 */
import { FAM, disposer, lab } from "./genetique-humaine-outils.js";

const RM = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
const PETIT = typeof matchMedia === "function" ? matchMedia("(max-width: 639px)") : { matches: false };
const ROMAINS = ["I", "II", "III", "IV", "V"];
const DEF = { fam: null, leg: 0, lcd: 0, cd: 0, gt: {}, win: [], wcap: "", hl: [], q: 0, inc: [], gen: 0, ti: "Une famille, trois générations", su: "carré : homme · cercle : femme · plein : malade", src: "", nb: "", cartes: [] };
// au téléphone, un indice Unicode (II₂) tombe à 4 ou 5 px : les chiffres en pleine taille (II2), comme sous les symboles
const SUBS = "₀₁₂₃₄₅₆₇₈₉";
const plat = (s) => (PETIT.matches ? String(s).replace(/[₀-₉]/g, (c) => String(SUBS.indexOf(c))) : s);

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
  const f1 = (v) => Number(v).toFixed(1);
  const trans = (css) => (RM.matches ? "none" : css);

  scene("arbre", {
    p: { ...DEF },
    build(g) {
      this.ti = titre(g, DEF.ti, DEF.su);
      this.srcT = fx(g, 500, 122, "", "t-sous", "middle");
      this.nbT = fx(g, 500, 144, "", "t-sous", "middle");
      this.F = E("g", {}, g);                 // la famille (reconstruite quand elle change)
      this.W = E("g", {}, g);                 // les cadres de la fenêtre
      this.capT = fx(g, 500, 568, "", "t-lab2 s-a", "middle", 22);
      this.L = E("g", {}, g);                 // la légende
      this.cartes = [0, 1, 2].map((i) => fx(g, 500, 300 + i * 70, "", i === 0 ? "t-big s-ink" : "t-lab2 s-dim", "middle", i === 0 ? 38 : 26));   // les données de la question, quand il n'y a pas d'arbre
      this._fam = undefined;
      this.buildLegende();
    },
    buildLegende() {
      const L = this.L, S = 22;
      this.leg = [];
      const items = [["M", 0, "Homme sain"], ["M", 1, "Homme malade"], ["F", 0, "Femme saine"], ["F", 1, "Femme malade"], ["C", 0, "conductrice"]];
      // largeur estimée du texte : 10,6 unités par caractère à 20 de corps
      this.legItems = items.map((it) => ({ it, g: E("g", {}, L) }));
      this.legItems.forEach(({ it, g: gg }) => {
        const [sx, ill, t] = it, k = `k-ink ${ill ? "s-ink" : "s-bg"}`;
        if (sx === "M") E("rect", { x: 0, y: -S / 2, width: S, height: S, class: k, "stroke-width": 2.5 }, gg);
        else { E("circle", { cx: S / 2, cy: 0, r: S / 2, class: k, "stroke-width": 2.5 }, gg); if (sx === "C") E("circle", { cx: S / 2, cy: 0, r: S * 0.2, class: "s-ink" }, gg); }
        fx(gg, S + 10, 7, t, "t-lab s-ink", "start", 20);
      });
    },
    posLegende(avec) {
      // la largeur d'un texte de légende : 10,6 unités par caractère à 20 de corps ; au téléphone, le noyau relève les textes à 11 px réels (28 unités)
      const cw = PETIT.matches ? 16.2 : 10.6, S = 22, gap = PETIT.matches ? 40 : 26, n = avec ? 5 : 4;
      const w = this.legItems.map((o) => S + 10 + o.it[2].length * cw);
      const rows = [[]]; let cur = 0;
      this.legItems.slice(0, n).forEach((o, i) => { if (cur && cur + gap + w[i] > 900) { rows.push([]); cur = 0; } rows[rows.length - 1].push(i); cur += (cur ? gap : 0) + w[i]; });
      this.legItems.forEach((o, i) => { o.g.style.opacity = i < n ? 1 : 0; });
      rows.forEach((r, k) => {
        const tot = r.reduce((a, i) => a + w[i], 0) + gap * (r.length - 1);
        let x = 500 - tot / 2;
        r.forEach((i) => { this.legItems[i].g.setAttribute("transform", `translate(${f1(x)} ${rows.length === 1 ? 612 : 604 + k * 36})`); x += w[i] + gap; });
      });
    },
    /* ---------- une famille ---------- */
    buildFam(key) {
      const F = this.F; clear(F); clear(this.W);
      this.P = {}; this.U = []; this.rings = [];
      const fam = key ? FAM[key] : null;
      this.fam = fam;
      if (!fam) return;
      // au téléphone, les textes sont relevés à 11 px réels : l'étiquette descend, l'arbre prend plus de hauteur
      const tel = PETIT.matches;
      const cad = fam.cadre || {};
      const D = disposer(fam, { gauche: 100, haut: cad.haut || (this.src ? (tel ? 190 : 200) : (tel ? 170 : 175)), bas: cad.bas || (this.src ? (tel ? 500 : 470) : (tel ? 490 : 465)) }), S = D.S, h = S / 2;
      this.tel = tel;
      // la barre de fratrie passe sous le numéro et le génotype, jamais à travers
      const yb = (y) => y + Math.min(h + (tel ? 74 : 62), D.dy - h - (tel ? 14 : 10));
      this.D = D;
      // les numéros de génération
      this.gl = fam.rows.map((_, gi) => {
        const y = D.pos[fam.rows[gi][0]].y;
        return { t: fx(F, 24, y + 8, ROMAINS[gi], "t-lab2 s-dim", "start", 22), gi };
      });
      // les unions : trait entre conjoints, trait de fratrie
      D.unions.forEach((u) => {
        const a = D.pos[u.a], b = D.pos[u.b], g = E("g", {}, F), ob = { u, g, kids: [] };
        const xa = Math.min(a.x, b.x) + h, xb = Math.max(a.x, b.x) - h;
        [u.cons ? -3.5 : 0, ...(u.cons ? [3.5] : [])].forEach((d) => E("line", { x1: f1(xa), y1: f1(a.y + d), x2: f1(xb), y2: f1(a.y + d), class: "k-ink", "stroke-width": 2.5 }, g));
        ob.drop = E("line", { x1: f1(u.xm), y1: f1(a.y), x2: f1(u.xm), y2: f1(yb(a.y)), class: "k-ink", "stroke-width": 2.5 }, g);
        u.kids.forEach((id) => {
          const k = D.pos[id];
          const path = E("path", { d: `M${f1(u.xm)} ${f1(yb(a.y))}H${f1(k.x)}V${f1(k.y - h)}`, class: "k-ink nofill", "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
          ob.kids.push({ id, path });
        });
        this.U.push(ob);
      });
      // les individus
      fam.pers.forEach((pe) => {
        const { x, y } = D.pos[pe.id], g = E("g", { transform: `translate(${f1(x)} ${f1(y)})` }, F), o = { pe, g, x, y };
        const q = fam.q[pe.id] || null;
        o.q = q;
        o.sym = E("g", {}, g);
        o.shape = pe.sx === "M" ? E("rect", { x: -h, y: -h, width: S, height: S, "stroke-width": 3 }, o.sym) : E("circle", { r: h, "stroke-width": 3 }, o.sym);
        o.dot = E("circle", { r: S * 0.16, class: "s-ink" }, o.sym);
        o.qm = fx(o.sym, 0, S * 0.18, "?", "t-lab2 s-dim", "middle", S * 0.55);
        o.unk = E("g", {}, g);
        E("polygon", { points: `0,${-h * 1.12} ${h * 1.12},0 0,${h * 1.12} ${-h * 1.12},0`, class: "k-dim s-bg", "stroke-width": 3, "stroke-dasharray": "7 5" }, o.unk);
        fx(o.unk, 0, S * 0.18, "?", "t-lab2 s-ink", "middle", S * 0.55);
        // le numéro : en indice au bureau (III₄), en chiffres de pleine taille au téléphone (III4), où l'indice ferait 4 px
        const nomL = pe.nom || (tel ? pe.id : lab(pe.id));
        o.lab = fx(g, 0, h + (tel ? 30 : 22), nomL, "t-lab s-ink", "middle", 19);
        const lw = Math.max(16, nomL.length * (tel ? 7 : 5.2)), yh = h + (tel ? 35 : 31);
        o.hl = E("line", { x1: -lw, y1: yh, x2: lw, y2: yh, class: "k-a", "stroke-width": tel ? 3.5 : 5, "stroke-linecap": "round" }, g);
        // le génotype : sous le numéro ; à côté du symbole (à gauche si -1, à droite si 1) pour les individus que `fam.gtCote` nomme (un arbre serré, où le trait de fratrie ou la légende passerait dessus)
        const cote = (fam.gtCote || {})[pe.id] || 0;
        o.gt = cote ? fx(g, cote * (h + 22), 6, "", "t-lab s-a", cote < 0 ? "end" : "start", 19) : fx(g, 0, h + (tel ? 62 : 52), "", "t-lab s-a", "middle", 19);
        o.gt.style.fontWeight = 700;
        o.gtS = "";
        [o.sym, o.unk, o.lab, o.gt, o.hl].forEach((el) => (el.style.transition = trans("opacity .3s ease")));
        this.P[pe.id] = o;
      });
      // les cadres de la fenêtre : trois au plus
      for (let i = 0; i < 3; i++) {
        const r = E("rect", { x: -(S + 26) / 2, y: -(h + 11), width: S + 26, height: S + (tel ? 58 : 45), rx: 12, class: "k-a nofill", "stroke-width": 4 }, this.W);
        r.style.opacity = 0; r.style.transition = "none"; r.__vu = false;
        this.rings.push(r);
      }
    },
    render() {
      const p = this.p;
      const cle = `${p.fam}|${p.src ? 1 : 0}|${PETIT.matches ? 1 : 0}`;
      if (cle !== this._fam) { this._fam = cle; this.src = !!p.src; this.buildFam(p.fam); this._gt = {}; }
      this.ti.set(plat(p.ti), plat(p.su));
      (p.cartes || []).concat(["", "", ""]).slice(0, 3).forEach((t, i) => { setFx(this.cartes[i], plat(t)); this.cartes[i].style.opacity = t && !p.fam ? 1 : 0; });
      setFx(this.srcT, p.src ? (p.nb ? `${p.src} · ${p.nb}` : p.src) : ""); setFx(this.nbT, "");
      setFx(this.capT, plat(p.wcap || ""));
      this.capT.style.opacity = p.wcap ? 1 : 0;
      const legOn = p.leg && p.fam ? 1 : 0;
      this.L.style.opacity = legOn; this.posLegende(!!p.lcd);
      const fam = this.fam;
      if (!fam) return;
      const D = this.D, q = p.q, gen = p.gen;
      // les individus
      const nouveaux = [];
      Object.values(this.P).forEach((o) => {
        const pe = o.pe, inc = (p.inc || []).includes(pe.id), qq = o.q;
        const vis = (qq ? q >= qq[0] : true) && pe.g >= gen;
        const inconnu = qq ? q < qq[1] : false;
        const cache = inconnu || inc;
        o.sym.style.opacity = vis && !inconnu ? 1 : 0; o.unk.style.opacity = vis && inconnu ? 1 : 0;
        o.shape.setAttribute("class", `k-ink ${pe.ill && !cache ? "s-ink" : "s-bg"}`);
        o.shape.setAttribute("stroke-dasharray", inc ? "7 5" : "none");
        o.qm.style.opacity = inc ? 1 : 0;
        o.dot.style.opacity = (p.cd >= 1 && fam.porteuses && fam.porteuses.includes(pe.id)) || (p.cd >= 2 && fam.porteuses2 && fam.porteuses2.includes(pe.id)) ? 1 : 0;
        o.lab.style.opacity = vis && !inconnu ? 1 : 0;
        o.hl.style.opacity = vis && (p.hl || []).includes(pe.id) ? 1 : 0;
        // le génotype : un par un, 250 ms entre deux
        const s = (p.gt || {})[pe.id] || "";
        if (s !== o.gtS) {
          o.gtS = s;
          if (s) { setFx(o.gt, s); o.gt.style.transitionDelay = RM.matches ? "0ms" : `${nouveaux.length * 250}ms`; nouveaux.push(pe.id); o.gt.style.opacity = vis ? 1 : 0; }
          else { o.gt.style.transitionDelay = "0ms"; o.gt.style.opacity = 0; }
        }
        // l'opacité se recalcule à chaque rendu : un génotype posé pendant que sa génération est encore cachée apparaît avec elle
        o.gt.style.opacity = s && vis ? 1 : 0;
        o.vis = vis;
      });
      // les traits
      this.U.forEach((ob) => {
        const a = this.P[ob.u.a], b = this.P[ob.u.b];
        const haut = Math.min(a.pe.g, b.pe.g) >= gen;
        let n = 0;
        ob.kids.forEach((k) => { const o = this.P[k.id], on = haut && o.vis ? 1 : 0; k.path.style.opacity = on; n += on; });
        ob.g.style.opacity = haut ? 1 : 0;
        ob.drop.style.opacity = n ? 1 : 0;
      });
      this.gl.forEach((o) => { o.t.style.opacity = o.gi >= gen ? 1 : 0; });
      // la fenêtre de test : le cadre naît sur sa première position, puis glisse
      const win = (p.win || []).filter((id) => this.P[id]);
      this.rings.forEach((r, i) => {
        const id = win[i], o = id ? this.P[id] : null;
        const tr = trans("transform .65s ease, opacity .35s ease");
        if (o) {
          const t = `translate(${f1(o.x)}px, ${f1(o.y)}px)`;
          if (!r.__vu) { r.style.transition = "none"; r.style.transform = t; void r.getBoundingClientRect(); r.style.transition = tr; r.__vu = true; }
          else { r.style.transition = tr; r.style.transform = t; }
          r.style.opacity = 1;
        } else if (r.__vu) { r.style.transition = tr; r.style.opacity = 0; r.__vu = false; }
      });
    },
  });
}
