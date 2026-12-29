/**
 * Le manifeste web : le site s'ajoute à l'écran d'accueil (ADR 0056).
 *
 * `minimal-ui` et non `standalone` : sur Android l'élève garde un bouton retour ; sur iPhone, `standalone` ouvrirait un
 * stockage À PART, où ses reprises et ses réponses auraient l'air perdues (iOS 26 le fait peut-être malgré tout).
 */
import type { MetadataRoute } from "next";
import { themes } from "@/lib/tokens";

export default function manifest(): MetadataRoute.Manifest {
  const fond = themes.light.vars["--color-surface-base"];
  return {
    id: "/",
    name: "BAC · sciences",
    short_name: "BAC",
    description: "Leçons, exercices corrigés et épreuves du baccalauréat scientifique marocain.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "minimal-ui",
    background_color: fond,
    theme_color: fond,
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icones/icone-masque-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
