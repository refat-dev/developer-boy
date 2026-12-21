# Developer Boy

Agency website of **Developer Boy** — Building Digital Experiences That Make an Impact.
Developer of [MD Refat Sheikh](https://github.com/refat-dev).

A black-and-white, animation-heavy multi-page site: rotating announcement bar,
typing hero headline with glitch scan lines, scrolling marquee, orbiting tool
icons, hover-inverting service cards, an expanding image gallery and the giant
gradient DEVELOPER footer.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| Services | `/services/` |
| Projects | `/projects/` |
| Blog | `/blog/` |
| About Us | `/about-us/` |
| Contact Us | `/contact-us/` |
| Service detail pages | `/services/frontend/` · `/services/backend/` · `/services/wordpress/` · `/services/woocommerce/` · `/services/redesign/` · `/services/software-cloud/` |
| Solution pages | `/solutions/agency-websites/` · `/solutions/ecommerce/` · `/solutions/business-websites/` · `/solutions/landing-pages/` · `/solutions/web-applications/` |
| Guide pages | `/guides/html-css-javascript/` · `/guides/clean-code/` · `/guides/responsive-design/` · `/guides/wordpress/` · `/guides/performance/` |
| Community | `/community/open-source/` |

## Tech stack

- **TypeScript** — all markup, copy and animation logic (`src/`)
- **CSS** — the full design system (`src/style.css`)
- **Node.js + Vite** — dev server and multi-page production build
- Tiny HTML shells per page; everything else is TypeScript

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build      # type-checks, then outputs dist/
npm run preview    # preview the production build
```

Deploy the `dist/` folder to any static host (GitHub Pages, Netlify, Vercel…).

GitHub Pages is wired up: `.github/workflows/deploy.yml` builds with the
`/developer-boy/` base path and deploys on every push to `main`
(one-time: Settings → Pages → Source: **GitHub Actions**).
Live URL: https://refat-dev.github.io/developer-boy/

## Project structure

```
index.html                  Home shell
services/ projects/ blog/   Inner page shells (real URLs)
about-us/ contact-us/
services/*/ solutions/*/     Footer detail page shells
guides/*/ community/*/
src/
  main.ts                   Entry point — renders chrome + page, starts animations
  components.ts             Announcement bar, header, footer, CTA
  animations.ts             Typing, glitch lines, marquee helpers, gallery, filters…
  icons.ts                  Original brand icons (Simple Icons) as inline SVG
  style.css                 Design system + responsive rules
  pages/home.ts             Home page sections
  pages/inner.ts            Services / Projects / Blog / About / Contact
  pages/detail.ts           Footer Services/Solutions/Guides detail pages (data-driven)
public/images/              Site imagery
```

Copyright © 2026 Developer Boy — Developer of MD Refat Sheikh.
