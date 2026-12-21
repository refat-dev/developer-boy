/**
 * Developer Boy — detail pages behind the footer columns.
 *
 * Every Services / Solutions / Guides footer link lands on its own
 * designed page (same black & white theme, header, footer and
 * animations as the rest of the site). Pages are data-driven: one
 * renderer, one entry per page, so copy stays clean and consistent.
 */
import { url } from "../base";
import { ctaSection, pageHero } from "../components";
import { arrowRight, arrowUpRight } from "../icons";

export interface DetailPage {
  /** data-page key used by the HTML shell, e.g. "service-frontend". */
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Two overview paragraphs beside the image. */
  overview: [string, string];
  /** Checklist shown under the overview copy. */
  points: string[];
  /** Three feature cards. */
  features: Array<{ title: string; text: string }>;
  /** Related footer pages, as [label, path] pairs. */
  related: Array<[string, string]>;
}

const img = {
  hero: url("images/hero-vr-man.svg"),
  software: url("images/software-vr.svg"),
  architecture: url("images/gallery-architecture.svg"),
  rendering: url("images/gallery-rendering.svg"),
  backend: url("images/gallery-backend.svg"),
  data: url("images/gallery-data.svg"),
  code: url("images/extra-code.svg"),
  responsive: url("images/extra-responsive.svg"),
};

export const DETAIL_PAGES: DetailPage[] = [
  /* ============================ SERVICES ============================ */
  {
    id: "service-frontend",
    eyebrow: "SERVICES — FRONTEND",
    title: "Frontend Development",
    intro: "Component-driven interfaces where clean code meets complex systems — fast, responsive and beautiful on every screen.",
    image: img.code,
    imageAlt: "Developer writing frontend code on a laptop in the dark",
    overview: [
      "We build the part of your website your customers actually touch: layouts, animations and interactions engineered for speed. Every component is structured to evolve, so new pages and features slot in without breaking what already works.",
      "From pixel-perfect marketing pages to full web application interfaces, the goal is the same — a website that works for you, loads instantly and feels premium on phone, tablet and desktop.",
    ],
    points: ["HTML, CSS & JavaScript", "React & TypeScript", "Responsive design", "Animation & interaction", "Performance optimization", "Accessibility built in"],
    features: [
      { title: "Clean Component Code", text: "Reusable, readable components instead of copy-pasted markup — easier to maintain, faster to extend." },
      { title: "Buttery Motion", text: "Typing headlines, glitch effects, scroll reveals and hover states that feel alive without slowing the page." },
      { title: "Fast on Every Device", text: "Optimized assets and runtimes keep first paint quick, even on mid-range phones and slow networks." },
    ],
    related: [["Backend Development", "services/backend/"], ["Responsive Design Guide", "guides/responsive-design/"], ["Our Projects", "projects/"]],
  },
  {
    id: "service-backend",
    eyebrow: "SERVICES — BACKEND",
    title: "Backend Development",
    intro: "Scalable architectures, seamless API integrations and optimized runtimes — production-ready systems behind the interface.",
    image: img.backend,
    imageAlt: "Server room corridor for distributed backend systems",
    overview: [
      "A beautiful frontend needs a serious engine behind it. We design backend systems that stay fast under load: clean APIs, sensible data models, authentication and security treated as first-class citizens.",
      "Whether it is a custom web application, an API for your mobile app, or integrations with payment and third-party services, every line of code has a purpose.",
    ],
    points: ["Node.js & REST APIs", "Database design", "Authentication & security", "Third-party integrations", "Cloud deployment", "Monitoring & reliability"],
    features: [
      { title: "Distributed by Design", text: "Services structured so traffic spikes scale horizontally instead of taking the whole site down." },
      { title: "Data Architecture", text: "Schemas and persistence layers designed for integrity today and growth tomorrow." },
      { title: "Production-Grade Security", text: "Auth, validation and hardened deployment pipelines from day one, not bolted on later." },
    ],
    related: [["Frontend Development", "services/frontend/"], ["Software & Cloud", "services/software-cloud/"], ["Web Applications", "solutions/web-applications/"]],
  },
  {
    id: "service-wordpress",
    eyebrow: "SERVICES — WORDPRESS",
    title: "WordPress Development",
    intro: "From WordPress websites to custom digital experiences — clean, responsive and high-performing sites made to grow with your business.",
    image: img.responsive,
    imageAlt: "Responsive WordPress website shown across devices",
    overview: [
      "WordPress powers a huge share of the web for a reason: you can edit everything yourself. We build custom themes and Elementor layouts that look premium, load fast and stay easy for your team to update.",
      "No bloated page-builder mess. Clean structure, sensible plugins only, and speed and SEO setup included from the start.",
    ],
    points: ["Custom themes", "Elementor builds", "Speed optimization", "SEO setup", "Security hardening", "Easy content editing"],
    features: [
      { title: "Custom, Not Cookie-Cutter", text: "Layouts designed around your brand instead of a generic template everyone else is using." },
      { title: "Fast & Secure", text: "Caching, image optimization and hardening so the site stays quick and safe after launch." },
      { title: "Yours to Edit", text: "Pages, posts and products you can update yourself — no developer needed for everyday changes." },
    ],
    related: [["WooCommerce Stores", "services/woocommerce/"], ["WordPress Guide", "guides/wordpress/"], ["Agency Websites", "solutions/agency-websites/"]],
  },
  {
    id: "service-woocommerce",
    eyebrow: "SERVICES — E-COMMERCE",
    title: "WooCommerce Stores",
    intro: "Online stores that bring you business — product pages, checkout and payments engineered to convert visitors into customers.",
    image: img.data,
    imageAlt: "Data infrastructure behind an online store",
    overview: [
      "Your store should work harder than you do. We build WooCommerce shops with clear product presentation, a frictionless checkout and payment gateways your customers already trust.",
      "Inventory, orders, coupons and shipping are set up properly from day one, with performance work so product pages stay fast even with a large catalogue.",
    ],
    points: ["Product & category design", "Payment gateway setup", "Checkout optimization", "Shipping & tax rules", "Coupons & offers", "Speed for large catalogues"],
    features: [
      { title: "Built to Convert", text: "Product pages and checkout flows designed around one job: turning visits into orders." },
      { title: "Easy to Run", text: "Manage products, stock and orders from a clean dashboard — no technical skills required." },
      { title: "Scales With You", text: "From ten products to ten thousand, the structure and hosting advice grow with your store." },
    ],
    related: [["E-commerce Solutions", "solutions/ecommerce/"], ["WordPress Development", "services/wordpress/"], ["Start a Project", "contact-us/"]],
  },
  {
    id: "service-redesign",
    eyebrow: "SERVICES — REDESIGN",
    title: "Website Redesign",
    intro: "Stop losing customers to a bad website. We rebuild outdated sites into clean, fast, high-converting experiences.",
    image: img.hero,
    imageAlt: "Man laughing while wearing a VR headset",
    overview: [
      "Your business deserves a better website. If your current site looks dated, loads slowly or does not bring enquiries, a redesign fixes the root causes instead of painting over them.",
      "We keep what already works — your content, your rankings, your brand equity — and rebuild the design, structure and performance around it.",
    ],
    points: ["Full site audit first", "Modern premium design", "Mobile-first rebuild", "Speed & SEO preserved", "Content migration", "Launch without downtime"],
    features: [
      { title: "Audit Before Design", text: "We find what is actually costing you customers before touching a single pixel." },
      { title: "Rankings Protected", text: "URLs, redirects and SEO signals are mapped carefully so Google traffic survives the move." },
      { title: "A Site That Sells", text: "Clear messaging, strong calls to action and trust signals placed where visitors decide." },
    ],
    related: [["Business Websites", "solutions/business-websites/"], ["Performance Guide", "guides/performance/"], ["Our Projects", "projects/"]],
  },
  {
    id: "service-software-cloud",
    eyebrow: "SERVICES — SOFTWARE & CLOUD",
    title: "Software & Cloud Engineering",
    intro: "Master the architecture, development, deployment and infrastructure behind scalable, reliable, production-ready software systems.",
    image: img.software,
    imageAlt: "Person wearing a VR headset with a scan line",
    overview: [
      "Software engineering and system design: scalable, maintainable software through architecture, algorithms, clean code, concurrency, testing and reliability-focused practices.",
      "Cloud computing and infrastructure: containers, CI/CD, infrastructure as code, networking, automation, monitoring and resilient deployment strategies.",
    ],
    points: ["System design", "Containers & CI/CD", "Infrastructure as code", "Cloud networking", "Automation", "Monitoring & resilience"],
    features: [
      { title: "Architecture First", text: "Decisions made on paper before they become expensive in production." },
      { title: "Automated Delivery", text: "Pipelines that test and deploy every change the same safe way, every time." },
      { title: "Observable Systems", text: "Logging, metrics and alerts so problems are found before customers report them." },
    ],
    related: [["Backend Development", "services/backend/"], ["Web Applications", "solutions/web-applications/"], ["Clean Code Guide", "guides/clean-code/"]],
  },

  /* ============================ SOLUTIONS =========================== */
  {
    id: "solution-agency",
    eyebrow: "SOLUTIONS — AGENCIES",
    title: "Agency Websites",
    intro: "A bold black-and-white presence for agencies that sell creativity — portfolio, services and enquiries in one premium site.",
    image: img.hero,
    imageAlt: "Man laughing while wearing a VR headset",
    overview: [
      "Agencies are judged by their own website first. We build agency sites with striking typography, motion that demonstrates your craft, and case-study layouts that turn visitors into briefs.",
      "Developer Boy itself is the proof: typing headlines, glitch effects, orbiting tool icons and an expanding gallery — design that sells the designer.",
    ],
    points: ["Portfolio & case studies", "Services presentation", "Team & about pages", "Enquiry forms", "Blog for authority", "Premium motion design"],
    features: [
      { title: "Show, Don't Tell", text: "The site itself demonstrates the quality clients will get when they hire you." },
      { title: "Built for Briefs", text: "Clear services, proof of work and one obvious next step on every page." },
      { title: "Fast to Update", text: "Add projects and posts yourself as the portfolio grows." },
    ],
    related: [["Our Projects", "projects/"], ["Frontend Development", "services/frontend/"], ["Start a Project", "contact-us/"]],
  },
  {
    id: "solution-ecommerce",
    eyebrow: "SOLUTIONS — E-COMMERCE",
    title: "E-commerce Stores",
    intro: "From idea to high-converting store — product discovery, checkout and payments that keep customers coming back.",
    image: img.responsive,
    imageAlt: "Online store displayed across phone and laptop",
    overview: [
      "Selling online is a system, not a page: catalogue, search, cart, checkout, payments, shipping and follow-up all have to work together. We build that whole system on WooCommerce or custom stacks.",
      "Every step is measured against one question — does this help the customer buy? If not, it does not ship.",
    ],
    points: ["Catalogue & search", "Cart & checkout", "Payments & shipping", "Offers & coupons", "Order management", "Analytics ready"],
    features: [
      { title: "Frictionless Checkout", text: "Fewer fields, clear totals, trusted payment options — fewer abandoned carts." },
      { title: "Mobile-First Shopping", text: "Most customers shop on phones; the store is designed for thumbs first." },
      { title: "Ready to Grow", text: "New products, categories and campaigns without rebuilding the store." },
    ],
    related: [["WooCommerce Stores", "services/woocommerce/"], ["Business Websites", "solutions/business-websites/"], ["Performance Guide", "guides/performance/"]],
  },
  {
    id: "solution-business",
    eyebrow: "SOLUTIONS — BUSINESS",
    title: "Business Websites",
    intro: "We build websites that bring you business — clear services, local trust signals and enquiries straight to your inbox.",
    image: img.code,
    imageAlt: "Developer building a business website",
    overview: [
      "For service businesses, the website has one job: turn searches into calls and enquiries. We structure pages around your services, your area and the questions customers actually ask.",
      "Clean design, fast loading and obvious contact options on every page — because a visitor who cannot reach you in ten seconds will call your competitor.",
    ],
    points: ["Service pages that rank", "Click-to-call & forms", "Reviews & trust signals", "Google-ready structure", "Fast mobile pages", "Easy updates"],
    features: [
      { title: "Found on Google", text: "Page structure and speed that give local searches a reason to pick you." },
      { title: "Enquiries, Not Just Visits", text: "Calls to action placed where ready-to-buy visitors actually look." },
      { title: "Professional First Impression", text: "A site that makes a small business look like the safe, established choice." },
    ],
    related: [["Website Redesign", "services/redesign/"], ["Landing Pages", "solutions/landing-pages/"], ["Start a Project", "contact-us/"]],
  },
  {
    id: "solution-landing",
    eyebrow: "SOLUTIONS — CAMPAIGNS",
    title: "Landing Pages",
    intro: "One page, one goal. Campaign landing pages engineered to convert ad clicks and social traffic into leads and sales.",
    image: img.rendering,
    imageAlt: "High-performance rendering visuals in black and white",
    overview: [
      "Sending paid traffic to a homepage wastes money. A dedicated landing page matches the ad's promise, answers objections in order, and asks for exactly one action.",
      "We build landing pages with fast load times, strong headlines and forms that respect the visitor's time — then iterate based on what the numbers say.",
    ],
    points: ["Message-matched headlines", "Single clear call to action", "Fast load for ad traffic", "Lead forms that convert", "A/B test ready", "Analytics & pixels set up"],
    features: [
      { title: "Built for the Click", text: "The page continues the exact conversation your ad started." },
      { title: "Speed Is Conversion", text: "Every second of load time costs leads; these pages are ruthlessly light." },
      { title: "Measured & Improved", text: "Tracking in place from day one so improvements are based on data." },
    ],
    related: [["Business Websites", "solutions/business-websites/"], ["Frontend Development", "services/frontend/"], ["Clean Code Guide", "guides/clean-code/"]],
  },
  {
    id: "solution-webapps",
    eyebrow: "SOLUTIONS — WEB APPS",
    title: "Web Applications",
    intro: "High-performance web applications where clean code meets complex systems — dashboards, portals and tools your team lives in.",
    image: img.architecture,
    imageAlt: "System architecture infrastructure in black and white",
    overview: [
      "When a website is not enough, we build the application behind the business: user accounts, dashboards, data workflows and integrations, architected to scale from the first release.",
      "Component-driven interfaces on the front, distributed backend systems behind them, and data architecture that keeps everything consistent as you grow.",
    ],
    points: ["User accounts & roles", "Dashboards & reporting", "API integrations", "Real-time features", "Data architecture", "Cloud deployment"],
    features: [
      { title: "Scalable Architecture", text: "Structured to evolve — new features without rewriting the foundation." },
      { title: "Secure by Default", text: "Authentication, permissions and validation designed in, not patched on." },
      { title: "Interfaces People Enjoy", text: "Complex systems presented through clean, fast, learnable screens." },
    ],
    related: [["Backend Development", "services/backend/"], ["Software & Cloud", "services/software-cloud/"], ["Our Projects", "projects/"]],
  },

  /* ============================= GUIDES ============================= */
  {
    id: "guide-html-css-js",
    eyebrow: "GUIDES — GETTING STARTED",
    title: "Learn HTML, CSS & JavaScript",
    intro: "The core trio behind every website — how the three languages fit together, and the order to learn them in.",
    image: img.code,
    imageAlt: "Writing HTML CSS and JavaScript code",
    overview: [
      "HTML gives a page its structure, CSS gives it style, and JavaScript gives it behaviour. Every framework you will ever use is built on these three, which is why learning them properly pays off forever.",
      "Start with semantic HTML, then layout with Flexbox and Grid, then add JavaScript for interaction. Build small pages at every step — reading alone does not make websites.",
    ],
    points: ["Semantic HTML first", "Flexbox & Grid layouts", "Responsive units", "DOM & events", "Fetch & APIs", "Build projects weekly"],
    features: [
      { title: "Structure, Style, Behaviour", text: "Keep the three layers separate and your code stays understandable as it grows." },
      { title: "Learn by Building", text: "One small finished page teaches more than ten unfinished tutorials." },
      { title: "Then Add Frameworks", text: "React and TypeScript make sense quickly once the fundamentals are solid." },
    ],
    related: [["Clean Code Guide", "guides/clean-code/"], ["Responsive Design Guide", "guides/responsive-design/"], ["Our Blog", "blog/"]],
  },
  {
    id: "guide-clean-code",
    eyebrow: "GUIDES — ENGINEERING",
    title: "Build Modern Websites with Clean Code",
    intro: "Why clean, component-driven code makes websites faster to build, easier to maintain and ready to scale.",
    image: img.architecture,
    imageAlt: "Clean system architecture in black and white",
    overview: [
      "Clean code is not about perfection — it is about the next person (often future you) understanding the system quickly. Clear names, small components and consistent structure turn changes from risky to routine.",
      "Every line of code has a purpose. If a line's purpose is not obvious, it either needs a better name, a comment explaining why, or deleting.",
    ],
    points: ["Name things clearly", "Small single-purpose components", "Consistent formatting", "Comment the why, not the what", "Delete dead code", "Review before shipping"],
    features: [
      { title: "Faster Changes", text: "Well-structured code lets you add features without fear of breaking old ones." },
      { title: "Fewer Bugs", text: "Small, clear units are easier to test and easier to reason about." },
      { title: "Team Friendly", text: "Other developers can pick up the project and be productive on day one." },
    ],
    related: [["HTML CSS JavaScript Guide", "guides/html-css-javascript/"], ["Frontend Development", "services/frontend/"], ["Our Blog", "blog/"]],
  },
  {
    id: "guide-responsive",
    eyebrow: "GUIDES — DESIGN",
    title: "Create Beautiful & Responsive Web Pages",
    intro: "Responsive design, clean code and performance built into every website, on every screen size.",
    image: img.responsive,
    imageAlt: "Responsive web pages on phone tablet and laptop",
    overview: [
      "Most visitors arrive on a phone. Responsive design means the layout adapts fluidly — grids that reflow, type that scales, and touch targets that respect thumbs.",
      "Design mobile-first: get the small screen right, then enhance for larger ones. The result is a site that feels intentional everywhere instead of squeezed somewhere.",
    ],
    points: ["Mobile-first layouts", "Fluid grids & type", "Breakpoints with purpose", "Touch-friendly targets", "Optimized images", "Test on real devices"],
    features: [
      { title: "One Site, Every Screen", text: "No separate mobile site to maintain — one codebase adapts to all." },
      { title: "Better Rankings", text: "Google indexes the mobile version first; responsive done right helps SEO." },
      { title: "Happier Visitors", text: "Readable text and tappable buttons keep people on the page longer." },
    ],
    related: [["Frontend Development", "services/frontend/"], ["WordPress Guide", "guides/wordpress/"], ["Our Projects", "projects/"]],
  },
  {
    id: "guide-wordpress",
    eyebrow: "GUIDES — WORDPRESS",
    title: "WordPress, Done Properly",
    intro: "Custom themes, Elementor builds and WooCommerce — how to get a fast, secure WordPress site instead of a bloated one.",
    image: img.software,
    imageAlt: "Person wearing a VR headset with a scan line",
    overview: [
      "WordPress gets a bad reputation from sites loaded with forty plugins and a heavy theme. Done properly — lean theme, few quality plugins, caching and image optimization — it is fast, secure and easy to run.",
      "The rules are simple: update everything, back up automatically, and never install a plugin to do what ten lines of code can do.",
    ],
    points: ["Lean custom themes", "Plugins: fewer, better", "Caching & image optimization", "Automatic backups", "Security hardening", "Regular updates"],
    features: [
      { title: "Speed Without Bloat", text: "Performance comes from restraint: light themes and optimized media." },
      { title: "Security Basics", text: "Updates, strong passwords and backups stop the overwhelming majority of attacks." },
      { title: "Edit With Confidence", text: "A clean editor setup means content changes never break the design." },
    ],
    related: [["WordPress Development", "services/wordpress/"], ["WooCommerce Stores", "services/woocommerce/"], ["Performance Guide", "guides/performance/"]],
  },
  {
    id: "guide-performance",
    eyebrow: "GUIDES — PERFORMANCE",
    title: "Performance: Fast Sites Win",
    intro: "Advanced rendering and runtime performance — why speed decides rankings, conversions and whether visitors stay at all.",
    image: img.rendering,
    imageAlt: "Rendering performance visuals in black and white",
    overview: [
      "Visitors decide in seconds. A slow site loses customers before the headline even renders, and search engines know it — page speed is a ranking factor and a revenue factor.",
      "The wins are usually unglamorous: right-sized images, fewer requests, cached assets, and JavaScript that only loads what the page needs.",
    ],
    points: ["Right-size every image", "Cache aggressively", "Trim JavaScript", "Lazy-load below the fold", "Use a CDN", "Measure with real data"],
    features: [
      { title: "Images Are the Budget", text: "Media is usually most of a page's weight — compress and resize ruthlessly." },
      { title: "Render Fast, Then Enhance", text: "Show meaningful content first; animations and extras layer in after." },
      { title: "Measure, Don't Guess", text: "Lighthouse and real-user data tell you exactly where the time goes." },
    ],
    related: [["Website Redesign", "services/redesign/"], ["Responsive Design Guide", "guides/responsive-design/"], ["Our Blog", "blog/"]],
  },
  {
    id: "community-open-source",
    eyebrow: "COMMUNITY — OPEN SOURCE",
    title: "Open Source & GitHub",
    intro: "Developer Boy builds in the open — clean code, public repositories and a portfolio you can inspect line by line.",
    image: img.backend,
    imageAlt: "Server infrastructure in black and white",
    overview: [
      "Our work lives on GitHub under refat-dev: the Developer Boy site itself, portfolio projects and experiments with modern web technologies.",
      "Building in public keeps the code honest. Every project is structured, commented and committed the way client work should be — because it is client work.",
    ],
    points: ["Public repositories", "TypeScript & Vite projects", "Clean commented code", "Regular commits", "Portfolio in the open", "Always learning"],
    features: [
      { title: "Inspect the Work", text: "Clients can read the actual code behind the sites they are considering." },
      { title: "Modern Stack", text: "TypeScript, Vite, Node.js and WordPress — tools chosen per project, not by habit." },
      { title: "Grow in Public", text: "Skills sharpen faster when the work is visible and accountable." },
    ],
    related: [["Our Projects", "projects/"], ["About Us", "about-us/"], ["Our Blog", "blog/"]],
  },
];

/** Render one detail page by its data-page id. */
export function detailPage(id: string): string {
  const page = DETAIL_PAGES.find((entry) => entry.id === id) ?? DETAIL_PAGES[0];
  return `
  <main>
    ${pageHero(page.eyebrow, page.title, page.intro)}
    <section class="section about-split detail-split">
      <figure class="detail-image reveal">
        <img src="${page.image}" alt="${page.imageAlt}" />
      </figure>
      <div class="about-copy reveal">
        <p class="eyebrow">${page.eyebrow}</p>
        <h2 class="serif-title">${page.title}</h2>
        <p>${page.overview[0]}</p>
        <p>${page.overview[1]}</p>
        <ul class="detail-points">
          ${page.points.map((point) => `<li>${point}</li>`).join("")}
        </ul>
        <a class="btn btn-white" href="${url("contact-us/")}">Start a Project ${arrowRight}</a>
      </div>
    </section>
    <section class="section">
      <div class="card-grid">
        ${page.features
          .map(
            (feature) => `
          <article class="info-card reveal">
            <h3>${feature.title}</h3>
            <p>${feature.text}</p>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    <section class="section detail-related">
      <h2 class="section-title reveal">Keep Exploring</h2>
      <div class="related-links reveal">
        ${page.related
          .map(([label, path]) => `<a class="related-link" href="${url(path)}">${label} ${arrowUpRight}</a>`)
          .join("")}
      </div>
    </section>
    ${ctaSection()}
  </main>`;
}
