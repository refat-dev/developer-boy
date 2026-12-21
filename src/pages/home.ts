/**
 * Developer Boy — Home page.
 * Rebuilt section-for-section from the original
 * developerboy.kesug.com/agency/ home page (screenshots + recording):
 * typing hero with glitch lines, two-row marquee, serif "Build fast"
 * with orbiting tool icons, Software & Cloud white cards,
 * Frontend/Backend/WordPress invert cards, expanding gallery, CTA.
 */
import { url } from "../base";
import { ctaSection } from "../components";
import {
  arrowRight,
  arrowUpRight,
  codeIcon,
  elementorIcon,
  githubIcon,
  html5Icon,
  jsIcon,
  wooIcon,
  wordpressIcon,
} from "../icons";

/** Marquee phrases — both rows exactly as seen scrolling on the original. */
const MARQUEE_ROW_ONE = [
  "Build modern websites with clean code",
  "Learn HTML CSS JavaScript for websites",
  "Create beautiful and responsive web pages",
  "Improve your coding skills every day",
];
const MARQUEE_ROW_TWO = [
  "Design user friendly websites with confidence",
  "Turn creative ideas into amazing websites",
  "Develop powerful websites using modern technologies",
  "Grow your skills through regular practice",
];

function marqueeRow(phrases: string[], reverse = false): string {
  // The track is duplicated so the CSS loop is perfectly seamless.
  const items = [...phrases, ...phrases]
    .map((phrase) => `<span>${phrase}</span>`)
    .join("");
  return `<div class="marquee-row ${reverse ? "is-reverse" : ""}"><div class="marquee-track">${items}</div></div>`;
}

/** Orbiting circular tool badges around the centre code icon. */
function orbit(): string {
  const badges = [
    { icon: githubIcon, label: "GitHub" },
    { icon: wordpressIcon, label: "WordPress" },
    { icon: elementorIcon, label: "Elementor" },
    { icon: wooIcon, label: "WooCommerce" },
  ];
  const items = badges
    .map(
      (badge, i) => `
      <span class="orbit-badge" style="--i:${i}" title="${badge.label}" aria-label="${badge.label}">
        <span class="orbit-badge-inner">${badge.icon}</span>
      </span>`,
    )
    .join("");
  return `
  <div class="orbit" aria-hidden="true">
    <div class="orbit-ring">${items}</div>
    <div class="orbit-centre">${codeIcon}</div>
  </div>`;
}

/** Frontend / Backend / WordPress cards that invert to white on hover. */
export function stackCards(): string {
  const cards = [
    { icon: html5Icon, eyebrow: "BUILD", title: "Frontend" },
    { icon: jsIcon, eyebrow: "DEVELOP", title: "Backend" },
    { icon: wordpressIcon, eyebrow: "CREATE", title: "WordPress" },
  ];
  return `
  <div class="stack-cards">
    ${cards
      .map(
        (card) => `
      <a class="stack-card reveal" href="${url("services/")}">
        <span class="stack-card-icon">${card.icon}</span>
        <span class="stack-card-text"><small>${card.eyebrow}</small><strong>${card.title}</strong></span>
        <span class="stack-card-arrow">${arrowUpRight}</span>
      </a>`,
      )
      .join("")}
  </div>`;
}

/** Small stroke icons for the Software & Cloud carousel cards. */
const cloudIcons: Record<string, string> = {
  architecture: '<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',
  api: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
  database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  devops: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  security: '<path d="M12 3l7 2.6V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.6Z"/><path d="m9 11.6 2.2 2.2L15.4 9.6"/>',
  performance: '<path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14l4.2-4.2"/><circle cx="12" cy="14" r="1.4"/>',
  scale: '<path d="M4 20h16M6 20v-5M11 20V9M16 20v-8M21 20V5"/>',
  deploy: '<path d="M12 15c5-4 6.5-9.5 6.5-13.5C15 1.5 9.5 3 6.5 8L4 13l5-2.5M6.5 8 3 9.5 5 14M12 15l-1.5 5L15 17.5M9 15c-1.8.6-3.4 2.4-4 6 3.6-.6 5.4-2.2 6-4"/>',
};

function cloudIcon(name: string): string {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cloudIcons[name]}</svg>`;
}

/**
 * Software & Cloud Engineering — redesigned as a curved, draggable
 * carousel. Cards loop right-to-left; dragging spins the arc faster
 * with momentum, then it settles back into the auto-loop.
 * Motion lives in animations.ts (initCloudCarousel).
 */
export function softwareCloud(): string {
  const cards = [
    { icon: "architecture", title: "Cloud Architecture", text: "Scalable system design on AWS, GCP and Azure — services, queues and storage shaped around your traffic, not the other way round.", tags: "AWS · GCP · Azure" },
    { icon: "api", title: "APIs & Integrations", text: "Clean REST and GraphQL APIs, payment gateways, CRMs and third-party services connected with contracts that never break silently.", tags: "REST · GraphQL · Webhooks" },
    { icon: "database", title: "Databases & Data", text: "PostgreSQL, MySQL, Redis and search indexes tuned for fast queries, safe migrations and data that stays consistent under load.", tags: "PostgreSQL · Redis · MySQL" },
    { icon: "devops", title: "DevOps & CI/CD", text: "Docker containers, automated pipelines and infrastructure as code — every release tested, built and shipped the same way, every time.", tags: "Docker · GitHub Actions · IaC" },
    { icon: "security", title: "Security & Reliability", text: "Authentication, encryption, backups and monitoring baked in from day one, so production stays safe and recoverable.", tags: "Auth · Backups · Monitoring" },
    { icon: "performance", title: "Performance Engineering", text: "Caching layers, CDN delivery and runtime profiling that keep pages fast for the first visitor and the hundred-thousandth.", tags: "Caching · CDN · Profiling" },
    { icon: "scale", title: "Scalability", text: "Horizontal scaling, load balancing and queue-based workers that grow with your business instead of falling over at peak time.", tags: "Load Balancing · Queues" },
    { icon: "deploy", title: "Deployment & Support", text: "Zero-downtime deploys, staging environments and ongoing maintenance — launch day is calm, and so is every day after it.", tags: "Zero Downtime · Staging" },
  ];
  const items = cards
    .map(
      (card, i) => `
      <article class="cloud-slide">
        <div class="cloud-slide-top">
          <span class="cloud-slide-icon">${cloudIcon(card.icon)}</span>
          <span class="cloud-slide-number">0${i + 1}</span>
        </div>
        <h3>${card.title}</h3>
        <p>${card.text}</p>
        <span class="cloud-slide-tags">${card.tags}</span>
        <a class="cloud-slide-link" href="${url("services/software-cloud/")}">Explore ${arrowUpRight}</a>
      </article>`,
    )
    .join("");
  return `
  <section class="section software-cloud">
    <p class="eyebrow reveal" style="text-align:center">SOFTWARE &amp; CLOUD</p>
    <h2 class="section-title reveal">Software &amp; Cloud Engineering</h2>
    <p class="section-sub reveal">Master the architecture, development, deployment, and infrastructure behind scalable, reliable, and production-ready software systems.</p>
    <div class="cloud-carousel reveal" data-cloud-carousel aria-label="Software and cloud engineering services — drag to explore">
      <div class="cloud-track" data-cloud-track>${items}</div>
    </div>
    <p class="cloud-hint reveal">Drag to spin — it loops on its own</p>
  </section>`;
}

/** Expanding accordion gallery panels, labels exactly as the original. */
function gallery(): string {
  const panels = [
    { image: url("images/gallery-architecture.svg"), alt: "System architecture infrastructure in black and white", title: "Scalable Application Architecture" },
    { image: url("images/gallery-rendering.svg"), alt: "Rendering and runtime performance visuals in black and white", title: "Advanced Rendering &amp; Runtime Performance" },
    { image: url("images/gallery-backend.svg"), alt: "Server room corridor for distributed backend systems", title: "Distributed Backend Systems" },
    { image: url("images/gallery-data.svg"), alt: "Database and storage infrastructure in black and white", title: "Data Architecture &amp; Persistence" },
  ];
  return `
  <section class="section engineering">
    <h2 class="section-title reveal">Web Engineering &amp; Architecture</h2>
    <p class="section-sub reveal">Explore the engineering principles that power modern web platforms from scalable application architecture and distributed systems to performance optimization, data infrastructure, and production-grade security.</p>
    <div class="gallery reveal" role="list">
      ${panels
        .map(
          (panel, i) => `
        <article class="gallery-panel ${i === 2 ? "is-active" : ""}" data-panel tabindex="0" role="listitem">
          <img src="${panel.image}" alt="${panel.alt}" loading="lazy" />
          <div class="gallery-caption">
            <h3>${panel.title}</h3>
            <a class="btn btn-white btn-small" href="${url("services/")}">Explore more</a>
          </div>
        </article>`,
        )
        .join("")}
    </div>
  </section>`;
}

export function homePage(): string {
  return `
  <main>
    <!-- ================= HERO ================= -->
    <section class="hero">
      <canvas class="glitch-canvas" data-glitch aria-hidden="true"></canvas>
      <div class="hero-inner">
        <div class="hero-copy">
          <h1 class="hero-title"><span data-typing></span><span class="typing-caret" aria-hidden="true"></span></h1>
          <p>We architect and build high-performance web applications where <strong>clean code meets complex systems.</strong> From component-driven interfaces and scalable architectures to seamless API integrations and optimized runtimes, we turn abstract concepts into production-ready digital experiences.</p>
          <p>Built with modern technologies, engineered for performance, and structured to evolve — <strong>every line of code has a purpose.</strong></p>
          <a class="btn btn-white" href="${url("services/")}">View Our Stack ${arrowRight}</a>
        </div>
        <figure class="hero-image">
          <img src="${url("images/hero-vr-man.svg")}" alt="Stylish developer in a dark suit and sunglasses, black and white portrait" />
        </figure>
      </div>
    </section>

    <!-- ================= MARQUEE ================= -->
    <section class="marquee" aria-hidden="true">
      ${marqueeRow(MARQUEE_ROW_ONE)}
      ${marqueeRow(MARQUEE_ROW_TWO, true)}
    </section>

    <!-- ================= BUILD FAST ================= -->
    <section class="section build-fast">
      <div class="build-fast-copy reveal">
        <p class="eyebrow">WEB DEVELOPMENT</p>
        <h2 class="serif-title">Build fast, <em>build it better.</em></h2>
        <p>From <strong>WordPress websites</strong> to custom digital experiences, I build clean, responsive and high-performing websites that are made to grow with your business.</p>
        <div class="build-fast-actions">
          <a class="link-arrow" href="${url("projects/")}">View projects ${arrowUpRight}</a>
          <a class="btn btn-white" href="${url("contact-us/")}">Start a project</a>
        </div>
      </div>
      <div class="build-fast-orbit reveal">${orbit()}</div>
    </section>

    ${softwareCloud()}

    <!-- ================= BUILD A WEBSITE ================= -->
    <section class="section build-website">
      <h2 class="section-title reveal">Build a website that works for you.</h2>
      <p class="section-sub reveal">From clean frontend experiences to powerful backend systems, create fast, responsive, and user-friendly websites.</p>
      ${stackCards()}
      <p class="section-note reveal">Responsive design, clean code, and performance built into every website.</p>
    </section>

    ${gallery()}
    ${ctaSection()}
  </main>`;
}
