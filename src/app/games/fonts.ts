import localFont from "next/font/local";

// Handwriting for this design only: Caveat for titles, Indie Flower (the blog's margin-note
// face) for annotations. Distinct variable names so they don't collide with src/fonts/.
export const caveat = localFont({
  src: "../../../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-nb-caveat",
});

export const notebookIndie = localFont({
  src: "../../../node_modules/@fontsource/indie-flower/files/indie-flower-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-nb-indie",
});
