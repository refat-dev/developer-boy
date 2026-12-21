import { resolve } from "node:path";
import { defineConfig } from "vite";

/**
 * Developer Boy is a classic multi-page site (one real URL per page,
 * exactly like the WordPress original), bundled by Vite.
 * Every page is a tiny HTML shell; all markup, copy and animation
 * logic lives in TypeScript under src/.
 */
export default defineConfig({
  // GitHub Pages serves this repo from /developer-boy/, not the domain
  // root. The deploy workflow sets GITHUB_PAGES=true so asset, image
  // and nav URLs get the right prefix; local dev stays at "/".
  base: process.env.GITHUB_PAGES === "true" ? "/developer-boy/" : "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        services: resolve(__dirname, "services/index.html"),
        projects: resolve(__dirname, "projects/index.html"),
        blog: resolve(__dirname, "blog/index.html"),
        aboutUs: resolve(__dirname, "about-us/index.html"),
        contactUs: resolve(__dirname, "contact-us/index.html"),
      },
    },
  },
});
