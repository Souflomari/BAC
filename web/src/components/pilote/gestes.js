/* eslint-disable */
// @ts-nocheck
/**
 * Les gestes des leçons vitrines (ADR 0054) : tenir le doigt posé pour que le temps passe, tracer une courbe au doigt
 * avant de voir la vraie. Rien ici ne connaît une leçon : le moteur donne ce qu'il faut dessiner.
 *
 * Chaque geste a une autre porte : le clavier (Espace ou Entrée tenus), un appui bref (qui fait passer un court moment),
 * des formes toutes prêtes au lieu du tracé. Un lecteur d'écran, une main qui tremble ou un contrôle automatique passent
 * par là, et la leçon reste la même.
 */

/**
 * Tenir un bouton : `image(ms)` reçoit, à chaque image, le temps écoulé depuis la précédente ; `fin()` quand le temps
 * s'arrête (relâchement, ou `image` qui rend false). Un appui de moins de 220 ms continue seul pendant `bref` ms. En
 * mouvement réduit, `image(bref)` est rendu d'un coup.
 *
 * `lache()` vient après `fin()`, quand plus aucun doigt ni aucune touche n'est posé. C'est là, et pas dans `fin()`, que le
 * bouton peut s'éteindre et le focus partir : sinon le relâchement clique ce qui a pris sa place, ou la touche encore
 * enfoncée passe à l'étape suivante.
 */
export function tenir(btn, { debut, image, fin, lache, bref = 1200, RM }) {
  let raf = 0, t = 0, t0 = 0, actif = false, arret = Infinity;
  let pose = false, reste = false; // un doigt ou une touche est posé ; `lache` est encore dû
  const rendre = () => { if (reste && !pose) { reste = false; lache && lache(); } };
  const pas = (now) => {
    if (!actif) return;
    const dt = Math.min(64, Math.max(0, now - t));
    t = now;
    if (image(dt) === false || now >= arret) return stop();
    raf = requestAnimationFrame(pas);
  };
  function start() {
    if (btn.disabled) return;
    pose = true;
    if (actif) { arret = Infinity; return; }
    if (reste) return;
    if (RM && RM.matches) { debut && debut(); image(bref); reste = true; fin && fin(); return; }
    actif = true; arret = Infinity; t = t0 = performance.now();
    btn.classList.add("tenu");
    debut && debut();
    raf = requestAnimationFrame(pas);
  }
  function stop() {
    if (!actif) return;
    actif = false; cancelAnimationFrame(raf); btn.classList.remove("tenu"); reste = true; fin && fin(); rendre();
  }
  const lacher = () => {
    pose = false;
    if (!actif) return rendre();
    const now = performance.now();
    if (now - t0 < 220) arret = now + bref; else stop();
  };
  const bas = (e) => { if (e.button) return; e.preventDefault(); btn.focus({ preventScroll: true }); try { btn.setPointerCapture(e.pointerId); } catch { /* pointeur déjà parti */ } start(); };
  const touche = (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) start(); };
  const relache = (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); e.stopPropagation(); lacher(); };
  const perdu = () => { pose = false; stop(); rendre(); };
  const menu = (e) => e.preventDefault();
  // un « clic » sans pointeur ni touche : un lecteur d'écran, une commande vocale
  const clic = (e) => { if (e.detail === 0 && !actif) { start(); lacher(); } };
  btn.addEventListener("pointerdown", bas);
  btn.addEventListener("pointerup", lacher);
  btn.addEventListener("pointercancel", perdu);
  btn.addEventListener("keydown", touche);
  btn.addEventListener("keyup", relache);
  btn.addEventListener("contextmenu", menu);
  btn.addEventListener("click", clic);
  btn.addEventListener("blur", perdu);
  // démonté au changement d'étape : le temps s'arrête, mais rien ne prend plus le focus
  return { stop() { lache = null; stop(); }, get actif() { return actif; } };
}

/**
 * Tracer une courbe y(x) au doigt dans un cadre de la scène (coordonnées de la toile). `vers(p)` rend la position du
 * doigt en { u, v } : u de 0 à 1 en abscisse, v de 0 à 1 en ordonnée (vers le haut). Une valeur par colonne : repasser
 * corrige. `surTrace(vals, couvert)` à chaque mouvement, `couvert` étant la part de la largeur déjà tracée.
 */
export function traceur({ zone, vers, n = 48, depart = null, surTrace, surFin }) {
  const vals = Array(n + 1).fill(null);
  if (depart != null) vals[0] = depart;
  let bas = false, der = null, neuve = false; // neuve : une courbe finie, et le doigt reposé au départ sans avoir encore bougé
  const mettre = (u, v) => {
    const i = Math.round(Math.max(0, Math.min(1, u)) * n), w = Math.max(0, Math.min(1, v));
    if (der == null || Math.abs(i - der.i) <= 1) { if (!(i === 0 && depart != null)) vals[i] = w; }
    else for (let k = Math.min(i, der.i); k <= Math.max(i, der.i); k++) { if (k === 0 && depart != null) continue; const q = (k - der.i) / (i - der.i); vals[k] = der.w + (w - der.w) * q; }
    der = { i, w };
    // un petit trou laissé par un doigt rapide se comble tout seul
    let d = -1;
    for (let k = 0; k <= n; k++) if (vals[k] != null) { if (d >= 0 && k - d > 1 && k - d <= 5) for (let m = d + 1; m < k; m++) vals[m] = vals[d] + ((vals[k] - vals[d]) * (m - d)) / (k - d); d = k; }
    surTrace(vals, couvert());
  };
  const couvert = () => vals.filter((v) => v != null).length / (n + 1);
  const b = (e) => { if (e.button) return; e.preventDefault(); bas = true; der = null; try { zone.setPointerCapture(e.pointerId); } catch { /* idem */ } const p = vers(e);
    // une courbe entière est là et l'on repart du début : c'est une nouvelle courbe, pas une retouche
    // (mais seulement s'il avance : un simple toucher ne doit pas effacer ce que l'élève a dessiné)
    neuve = p.u < 0.1 && couvert() > 0.9;
    if (!neuve) mettre(p.u, p.v); };
  const m = (e) => { if (!bas) return; e.preventDefault(); for (const x of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) {
    const p = vers(x);
    if (neuve) { if (p.u < 0.1) continue; neuve = false; vals.fill(null); if (depart != null) { vals[0] = depart; der = { i: 0, w: depart }; } }
    mettre(p.u, p.v);
  } };
  const f = () => { if (!bas) return; bas = false; der = null; if (neuve) { neuve = false; return; } surFin && surFin(vals, couvert()); };
  zone.addEventListener("pointerdown", b);
  zone.addEventListener("pointermove", m);
  zone.addEventListener("pointerup", f);
  zone.addEventListener("pointercancel", f);
  return {
    vals,
    couvert,
    /** pose une forme toute prête : f(u) → v */
    poser(g) { for (let k = 0; k <= n; k++) vals[k] = k === 0 && depart != null ? depart : Math.max(0, Math.min(1, g(k / n))); surTrace(vals, 1); surFin && surFin(vals, 1); },
    effacer() { vals.fill(null); if (depart != null) vals[0] = depart; surTrace(vals, couvert()); },
    demonter() { zone.removeEventListener("pointerdown", b); zone.removeEventListener("pointermove", m); zone.removeEventListener("pointerup", f); zone.removeEventListener("pointercancel", f); },
  };
}

/**
 * Le compteur Geiger : un « tic » très court à chaque désintégration. Muet tant que l'élève n'a pas touché « Son » ;
 * le contexte audio naît dans ce toucher (iOS l'exige). Au plus un tic toutes les 18 ms.
 */
export function compteurGeiger() {
  let ac = null, actif = false, der = 0;
  return {
    get actif() { return actif; },
    basculer() {
      actif = !actif;
      if (actif && !ac) { const A = window.AudioContext || window.webkitAudioContext; if (A) ac = new A(); }
      if (actif && ac && ac.state === "suspended") ac.resume();
      return actif;
    },
    tic(force = 1) {
      if (!actif || !ac) return;
      const t = ac.currentTime;
      if (t - der < 0.018) return;
      der = t;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "square"; o.frequency.setValueAtTime(1900 + Math.random() * 500, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.012);
      g.gain.setValueAtTime(0.11 * force, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.03);
    },
    fermer() { actif = false; if (ac) { ac.close(); ac = null; } },
  };
}
