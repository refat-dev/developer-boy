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
        // Detail pages behind the footer columns (pages/detail.ts)
        servicesFrontend: resolve(__dirname, "services/frontend/index.html"),
        servicesBackend: resolve(__dirname, "services/backend/index.html"),
        servicesWordpress: resolve(__dirname, "services/wordpress/index.html"),
        servicesWoocommerce: resolve(__dirname, "services/woocommerce/index.html"),
        servicesRedesign: resolve(__dirname, "services/redesign/index.html"),
        servicesSoftwareCloud: resolve(__dirname, "services/software-cloud/index.html"),
        solutionsAgencyWebsites: resolve(__dirname, "solutions/agency-websites/index.html"),
        solutionsEcommerce: resolve(__dirname, "solutions/ecommerce/index.html"),
        solutionsBusinessWebsites: resolve(__dirname, "solutions/business-websites/index.html"),
        solutionsLandingPages: resolve(__dirname, "solutions/landing-pages/index.html"),
        solutionsWebApplications: resolve(__dirname, "solutions/web-applications/index.html"),
        guidesHtmlCssJavascript: resolve(__dirname, "guides/html-css-javascript/index.html"),
        guidesCleanCode: resolve(__dirname, "guides/clean-code/index.html"),
        guidesResponsiveDesign: resolve(__dirname, "guides/responsive-design/index.html"),
        guidesWordpress: resolve(__dirname, "guides/wordpress/index.html"),
        guidesPerformance: resolve(__dirname, "guides/performance/index.html"),
        communityOpenSource: resolve(__dirname, "community/open-source/index.html"),
      },
    },
  },
});
