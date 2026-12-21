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

/** Software & Cloud Engineering — two white cards around the VR image. */
export function softwareCloud(): string {
  return `
  <section class="section software-cloud">
    <h2 class="section-title reveal">Software &amp; Cloud Engineering</h2>
    <p class="section-sub reveal">Master the architecture, development, deployment, and infrastructure behind scalable, reliable, and production-ready software systems.</p>
    <div class="cloud-grid">
      <article class="cloud-card reveal">
        <h3>Software Engineering &amp;<br />System Design</h3>
        <p>Build scalable and maintainable software through system architecture, algorithms, clean code, concurrency, testing, and reliability-focused engineering practices.</p>
      </article>
      <figure class="cloud-image reveal">
        <img src="${url("images/software-vr.svg")}" alt="Person wearing a VR headset with a green scan line" loading="lazy" />
        <span class="scan-line" aria-hidden="true"></span>
      </figure>
      <article class="cloud-card reveal">
        <h3>Cloud Computing &amp;<br />Infrastructure</h3>
        <p>Design scalable cloud systems using containers, CI/CD, infrastructure as code, networking, automation, monitoring, and resilient deployment strategies.</p>
      </article>
    </div>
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
          <img src="${url("images/hero-vr-man.svg")}" alt="Man laughing while wearing a VR headset" />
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
