/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'énergie de l'oscillateur solide-ressort », première partie : la scène `mobile`, avec le jeu `ressort` de la
 * leçon précédente (même montage, mêmes flèches, même axe).
 */
import { jeuRessort } from "./oscillateur-elastique-scenes-a";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const J = jeuRessort(ctx, O, outilsDessin(ctx));
  scene("mobile", {
    p: { jeu: "ressort", tit: "", sub: "", ...J.p },
    build(g) { this.ti = O.titre(g, "", ""); J.build(E("g", {}, g), this); },
    render() { J.render(this); this.ti.set(this.p.tit, this.p.sub); },
  });
}
