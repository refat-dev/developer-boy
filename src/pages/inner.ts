/**
 * Developer Boy — inner pages (Services, Projects, Blog, About, Contact).
 * NOTE: the live inner pages sit behind the host's bot-check, so these
 * are reconstructed in the exact same design system, header, footer,
 * animations and copy voice as the verified home page.
 */
import { url } from "../base";
import { ctaSection, pageHero } from "../components";
import { arrowRight, arrowUpRight } from "../icons";
import { softwareCloud, stackCards } from "./home";

/* ============================ SERVICES ============================ */
export function servicesPage(): string {
  const services = [
    {
      title: "Frontend Development",
      text: "Component-driven interfaces with clean code, pixel-perfect layouts and buttery animations — fast on every device, accessible to every user.",
      points: ["HTML, CSS & JavaScript", "React & TypeScript", "Responsive design", "Performance optimization"],
    },
    {
      title: "Backend Development",
      text: "Scalable architectures, seamless API integrations and optimized runtimes that turn abstract concepts into production-ready systems.",
      points: ["Node.js & REST APIs", "Database design", "Authentication & security", "Cloud deployment"],
    },
    {
      title: "WordPress Development",
      text: "From WordPress websites to custom digital experiences — clean, responsive and high-performing websites made to grow with your business.",
      points: ["Custom themes", "Elementor builds", "WooCommerce stores", "Speed & SEO setup"],
    },
  ];
  return `
  <main>
    ${pageHero(
      "OUR SERVICES",
      "Build a website that works for you.",
      "From clean frontend experiences to powerful backend systems, create fast, responsive, and user-friendly websites.",
    )}
    <section class="section">
      ${stackCards()}
      <p class="section-note reveal">Responsive design, clean code, and performance built into every website.</p>
    </section>
    <section class="section">
      <div class="card-grid">
        ${services
          .map(
            (service) => `
          <article class="info-card reveal">
            <h3>${service.title}</h3>
            <p>${service.text}</p>
            <ul>${service.points.map((point) => `<li>${point}</li>`).join("")}</ul>
            <a class="link-arrow" href="${url("contact-us/")}">Start a Project ${arrowUpRight}</a>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    ${softwareCloud()}
    <section class="section">
      <h2 class="section-title reveal">How We Work</h2>
      <p class="section-sub reveal">A simple, proven process from first idea to a high-converting website.</p>
      <div class="steps">
        ${["Discover", "Design", "Develop", "Deploy"]
          .map(
            (step, i) => `
          <article class="step reveal">
            <span class="step-number">0${i + 1}</span>
            <h3>${step}</h3>
            <p>${[
              "We learn your business, your customers and what your website must achieve.",
              "Clean, premium layouts designed around your brand — no clutter, no guesswork.",
              "Clean code, modern technologies and performance built into every line.",
              "Launch, test and optimize — a website that keeps working harder than you do.",
            ][i]}</p>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    ${ctaSection()}
  </main>`;
}

/* ============================ PROJECTS ============================ */
interface Project {
  title: string;
  category: string;
  label: string;
  image: string;
  text: string;
}

const PROJECTS: Project[] = [
  { title: "Developer Boy Agency", category: "wordpress", label: "WordPress", image: url("images/hero-vr-man.svg"), text: "Black-and-white agency website with typing hero, glitch effects and an expanding gallery." },
  { title: "Scalable Application Architecture", category: "backend", label: "Backend", image: url("images/gallery-architecture.svg"), text: "Architecture-first web platform engineered for performance and structured to evolve." },
  { title: "Advanced Rendering Experience", category: "frontend", label: "Frontend", image: url("images/gallery-rendering.svg"), text: "High-impact interface work focused on rendering speed and runtime performance." },
  { title: "Distributed Backend Systems", category: "backend", label: "Backend", image: url("images/gallery-backend.svg"), text: "Reliable distributed services with clean APIs and production-grade security." },
  { title: "Data Architecture & Persistence", category: "backend", label: "Backend", image: url("images/gallery-data.svg"), text: "Data infrastructure designed for integrity, speed and long-term growth." },
  { title: "Immersive VR Product Page", category: "frontend", label: "Frontend", image: url("images/software-vr.svg"), text: "A bold product story page with scan-line motion and striking monochrome visuals." },
];

function filterBar(categories: Array<[string, string]>): string {
  return `
  <div class="filter-bar reveal" role="group" aria-label="Filter">
    ${categories
      .map(
        ([value, label], i) =>
          `<button type="button" data-filter="${value}" class="${i === 0 ? "is-active" : ""}">${label}</button>`,
      )
      .join("")}
  </div>`;
}

export function projectsPage(): string {
  return `
  <main>
    ${pageHero(
      "OUR PROJECTS",
      "Websites that bring you business.",
      "From WordPress websites to custom digital experiences — clean, responsive and high-performing work, made to grow with your business.",
    )}
    <section class="section">
      ${filterBar([
        ["all", "All Projects"],
        ["frontend", "Frontend"],
        ["backend", "Backend"],
        ["wordpress", "WordPress"],
      ])}
      <div class="project-grid">
        ${PROJECTS.map(
          (project) => `
          <article class="project-card reveal" data-category="${project.category}">
            <figure><img src="${project.image}" alt="${project.title}" loading="lazy" /></figure>
            <div class="project-card-body">
              <span class="tag">${project.label}</span>
              <h3>${project.title}</h3>
              <p>${project.text}</p>
              <a class="link-arrow" href="${url("contact-us/")}">Start a similar project ${arrowUpRight}</a>
            </div>
          </article>`,
        ).join("")}
      </div>
    </section>
    ${ctaSection()}
  </main>`;
}

/* ============================== BLOG ============================== */
const POSTS = [
  { title: "Build modern websites with clean code", category: "development", label: "Development", image: url("images/extra-code.svg"), text: "Why clean, component-driven code makes websites faster to build, easier to maintain and ready to scale.", guide: "guides/clean-code/" },
  { title: "Learn HTML CSS JavaScript for websites", category: "tutorials", label: "Tutorials", image: url("images/extra-code.svg"), text: "The core trio behind every website — and how to use them to create beautiful, responsive web pages.", guide: "guides/html-css-javascript/" },
  { title: "Create beautiful and responsive web pages", category: "design", label: "Design", image: url("images/extra-responsive.svg"), text: "Responsive design, clean code, and performance built into every website, on every screen size.", guide: "guides/responsive-design/" },
  { title: "Develop powerful websites using modern technologies", category: "development", label: "Development", image: url("images/software-vr.svg"), text: "From scalable architectures to seamless API integrations — the modern stack, explained simply.", guide: "guides/performance/" },
  { title: "Turn creative ideas into amazing websites", category: "design", label: "Design", image: url("images/hero-vr-man.svg"), text: "How abstract concepts become production-ready digital experiences, step by step.", guide: "guides/clean-code/" },
  { title: "Grow your skills through regular practice", category: "tutorials", label: "Tutorials", image: url("images/extra-responsive.svg"), text: "Improve your coding skills every day with small, consistent, deliberate practice.", guide: "guides/html-css-javascript/" },
];

export function blogPage(): string {
  return `
  <main>
    ${pageHero(
      "OUR BLOG",
      "Ideas, guides & engineering notes.",
      "Design user friendly websites with confidence — practical writing on clean code, modern technologies and building for the web.",
    )}
    <section class="section">
      ${filterBar([
        ["all", "All Posts"],
        ["development", "Development"],
        ["design", "Design"],
        ["tutorials", "Tutorials"],
      ])}
      <div class="project-grid">
        ${POSTS.map(
          (post) => `
          <article class="project-card reveal" data-category="${post.category}">
            <figure><img src="${post.image}" alt="${post.title}" loading="lazy" /></figure>
            <div class="project-card-body">
              <span class="tag">${post.label}</span>
              <h3>${post.title}</h3>
              <p>${post.text}</p>
              <a class="link-arrow" href="${url(post.guide)}">Read more ${arrowUpRight}</a>
            </div>
          </article>`,
        ).join("")}
      </div>
    </section>
    ${ctaSection()}
  </main>`;
}

/* ============================= ABOUT ============================== */
export function aboutPage(): string {
  const stats: Array<[number, string, string]> = [
    [60, "+", "Projects completed"],
    [3, "+", "Years of experience"],
    [100, "%", "Responsive builds"],
    [24, "/7", "Support mindset"],
  ];
  return `
  <main>
    ${pageHero(
      "ABOUT US",
      "Building Digital Experiences That Make an Impact.",
      "Developer Boy architects and builds high-performance web applications where clean code meets complex systems — every line of code has a purpose.",
    )}
    <section class="section about-split">
      <figure class="about-image reveal">
        <img src="${url("images/hero-vr-man.svg")}" alt="Stylish developer in a dark suit and sunglasses, black and white portrait" />
      </figure>
      <div class="about-copy reveal">
        <p class="eyebrow">WHO WE ARE</p>
        <h2 class="serif-title">Build fast, <em>build it better.</em></h2>
        <p>From WordPress websites to custom digital experiences, we build clean, responsive and high-performing websites that are made to grow with your business.</p>
        <p>Built with modern technologies, engineered for performance, and structured to evolve — from component-driven interfaces and scalable architectures to seamless API integrations and optimized runtimes.</p>
        <a class="btn btn-white" href="${url("contact-us/")}">Start a Project ${arrowRight}</a>
      </div>
    </section>
    <section class="section">
      <div class="stats">
        ${stats
          .map(
            ([value, suffix, label]) => `
          <article class="stat reveal">
            <strong data-count="${value}" data-suffix="${suffix}">0${suffix}</strong>
            <span>${label}</span>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    <section class="section">
      <h2 class="section-title reveal">What We Do Best</h2>
      <p class="section-sub reveal">Responsive design, clean code, and performance built into every website.</p>
      ${stackCards()}
    </section>
    ${ctaSection()}
  </main>`;
}

/* ============================ CONTACT ============================= */
export function contactPage(): string {
  const faqs: Array<[string, string]> = [
    ["How do we start a project?", "Send the form or book a demo. We learn your business first, then design and build around your goals."],
    ["What kind of websites do you build?", "WordPress websites, WooCommerce stores, and custom frontend/backend web applications with modern technologies."],
    ["Will my website be mobile friendly?", "Yes — responsive design, clean code, and performance are built into every website we ship."],
    ["Can you redesign my existing website?", "Absolutely. Your business deserves a better website — we rebuild it clean, fast and high-converting."],
  ];
  return `
  <main>
    ${pageHero(
      "CONTACT US",
      "Your Business Deserves a Better Website",
      "Time to do something different. Something unique. Something BIG. Tell us about your project and let's build it.",
    )}
    <section class="section contact-split">
      <div class="contact-info reveal">
        <h2>Start a Project</h2>
        <p>We build websites that bring you business. Share a few details and we will get back to you soon.</p>
        <ul class="contact-list">
          <li><strong>Agency</strong><span>Developer Boy</span></li>
          <li><strong>Developer</strong><span>MD Refat Sheikh</span></li>
          <li><strong>GitHub</strong><span><a href="https://github.com/refat-dev" target="_blank" rel="noopener">github.com/refat-dev</a></span></li>
          <li><strong>Services</strong><span>Frontend · Backend · WordPress</span></li>
        </ul>
      </div>
      <form class="contact-form reveal" data-contact-form novalidate>
        <label>Your Name<input type="text" name="name" placeholder="Your name" required /></label>
        <label>Email Address<input type="email" name="email" placeholder="you@example.com" required /></label>
        <label>Project Type
          <select name="type" required>
            <option value="">Select a service</option>
            <option>Frontend Development</option>
            <option>Backend Development</option>
            <option>WordPress Website</option>
            <option>WooCommerce Store</option>
            <option>Website Redesign</option>
          </select>
        </label>
        <label>Project Details<textarea name="message" rows="5" placeholder="Tell us about your project..." required></textarea></label>
        <button class="btn btn-white" type="submit">Send Message ${arrowRight}</button>
        <p class="form-note" data-form-note role="status"></p>
      </form>
    </section>
    <section class="section">
      <h2 class="section-title reveal">Frequently Asked Questions</h2>
      <div class="faq-list">
        ${faqs
          .map(
            ([question, answer]) => `
          <article class="faq reveal" data-faq>
            <button type="button" aria-expanded="false">${question}<span aria-hidden="true">+</span></button>
            <div class="faq-answer"><p>${answer}</p></div>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    ${ctaSection()}
  </main>`;
}
