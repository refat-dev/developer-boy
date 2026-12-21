/**
 * Developer Boy — shared page chrome.
 * Announcement bar, header/nav, giant DEVELOPER footer and the
 * blue back-to-top button are identical on every page of the
 * original site, so they are rendered from here for all pages.
 */
import { url } from "./base";
import {
  arrowRight,
  facebookIcon,
  githubIcon,
  instagramIcon,
  linkedinIcon,
  logoMark,
  xIcon,
} from "./icons";

export type PageId = "home" | "services" | "projects" | "blog" | "about" | "contact";

/** Nav structure exactly as on developerboy.kesug.com/agency/ */
export const NAV: Array<{ id: PageId; label: string; href: string }> = [
  { id: "home", label: "Home", href: url("") },
  { id: "services", label: "Services", href: url("services/") },
  { id: "projects", label: "Projects", href: url("projects/") },
  { id: "blog", label: "Blog", href: url("blog/") },
  { id: "about", label: "About Us", href: url("about-us/") },
  { id: "contact", label: "Contact Us", href: url("contact-us/") },
];

/** Rotating announcement lines, in the order seen in the screen recording. */
export const ANNOUNCEMENTS = [
  "Your Website Should Work Harder Than You Do",
  "Time to do something different. Something unique. Something BIG",
  "We Build Websites That Bring You Business",
  "Stop Losing Customers to a Bad Website",
  "From Idea to High-Converting Website",
  "Your Business Deserves a Better Website",
];

export function logo(href = url("")): string {
  return `
  <a class="logo" href="${href}" aria-label="Developer Boy — home">
    ${logoMark}
    <span class="logo-text">Developer<br /><strong>Boy</strong></span>
  </a>`;
}

export function header(active: PageId): string {
  const links = NAV.map(
    (item) =>
      `<a href="${item.href}" class="${item.id === active ? "is-active" : ""}">${item.label}</a>`,
  ).join("");
  return `
  <div class="announce" role="status" aria-live="polite">
    <span class="announce-text" data-announce>${ANNOUNCEMENTS[0]}</span>
  </div>
  <header class="site-header">
    ${logo()}
    <nav class="main-nav" data-nav aria-label="Main navigation">${links}</nav>
    <div class="header-actions">
      <a class="btn btn-white btn-header" href="${url("contact-us/")}">Start a Project ${arrowRight}</a>
      <button class="nav-toggle" data-nav-toggle aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

/** One footer link column — the original repeats the nav in all four. */
function footerColumn(title: string): string {
  const links = NAV.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("");
  return `<div class="footer-col"><h3>${title}</h3><ul>${links}</ul></div>`;
}

export function footer(): string {
  return `
  <footer class="site-footer">
    <div class="footer-giant" aria-hidden="true">DEVELOPER</div>
    <div class="footer-grid">
      <div class="footer-brand">
        ${logo()}
        <p>Building Digital Experiences<br />That Make an Impact.</p>
      </div>
      ${footerColumn("Services")}
      ${footerColumn("Solutions")}
      ${footerColumn("Community")}
      ${footerColumn("Guides")}
    </div>
    <div class="footer-bar">
      <span>Copyright © 2026 Developer Boy</span>
      <span class="footer-credit">Developer of <a href="https://github.com/refat-dev" target="_blank" rel="noopener">MD Refat Sheikh</a></span>
      <span class="footer-socials">
        <a href="#" aria-label="Facebook">${facebookIcon}</a>
        <a href="#" aria-label="Instagram">${instagramIcon}</a>
        <a href="#" aria-label="X">${xIcon}</a>
        <a href="https://github.com/refat-dev" target="_blank" rel="noopener" aria-label="GitHub">${githubIcon}</a>
        <a href="#" aria-label="LinkedIn">${linkedinIcon}</a>
      </span>
    </div>
  </footer>
  <button class="back-to-top" data-back-to-top aria-label="Back to top">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 15 7-7 7 7"/></svg>
  </button>`;
}

/** "Ready to Build Something Powerful?" closing CTA from the home page. */
export function ctaSection(): string {
  return `
  <section class="cta reveal">
    <h2>Ready to Build<br />Something Powerful?</h2>
    <div class="cta-actions">
      <a class="link-plain" href="${url("contact-us/")}">Book a Demo</a>
      <a class="btn btn-white" href="${url("contact-us/")}">Get Started</a>
    </div>
  </section>`;
}

/** Inner-page hero: eyebrow + big title + intro, same type system as home. */
export function pageHero(eyebrow: string, title: string, intro: string): string {
  return `
  <section class="page-hero">
    <canvas class="glitch-canvas" data-glitch aria-hidden="true"></canvas>
    <p class="eyebrow reveal">${eyebrow}</p>
    <h1 class="reveal">${title}</h1>
    <p class="page-hero-intro reveal">${intro}</p>
  </section>`;
}
