// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// French is the default locale (no URL prefix); Arabic lives under /ar/.
// Remove "ar" (and src/pages/ar) if the client only needs French; add "en" the same way.
export default defineConfig({
  site: "https://example.tn", // set to the real domain before launch
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true, layout: "constrained" },
  build: { inlineStylesheets: "auto" },
});
