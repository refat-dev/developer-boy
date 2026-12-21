/**
 * Developer Boy — application entry point.
 * Each page shell (index.html, services/index.html, ...) loads this
 * module; it renders the shared chrome + the requested page, then
 * starts every animation. All copy and logic is TypeScript.
 */
import "./style.css";
import { footer, header, type PageId } from "./components";
import {
  initAnnouncement,
  initChrome,
  initClickLogo,
  initCloudCarousel,
  initContactForm,
  initCounters,
  initFaq,
  initFilter,
  initGallery,
  initGlitch,
  initReveal,
  initTyping,
} from "./animations";
import { homePage } from "./pages/home";
import { aboutPage, blogPage, contactPage, projectsPage, servicesPage } from "./pages/inner";
import { DETAIL_PAGES, detailPage } from "./pages/detail";

/** Hero typing phrases, exactly as seen cycling on the original home page. */
const TYPING_PHRASES = ["Shipping Ideas", "Engineering Interfaces"];

const PAGES: Record<PageId, () => string> = {
  home: homePage,
  services: servicesPage,
  projects: projectsPage,
  blog: blogPage,
  about: aboutPage,
  contact: contactPage,
};

function boot(): void {
  const page = (document.body.dataset.page ?? "home") as PageId;
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  // Detail pages (footer Services/Solutions/Guides links) render from
  // the data table in pages/detail.ts; main pages from PAGES above.
  const isDetail = DETAIL_PAGES.some((entry) => entry.id === page);
  const body = isDetail ? detailPage(page) : (PAGES[page] ?? PAGES.home)();
  app.innerHTML = `${header(page)}${body}${footer()}`;

  // Start the animation engine (each init is a no-op when its
  // markup is not present on the current page).
  initAnnouncement();
  initTyping(TYPING_PHRASES);
  initGlitch();
  initReveal();
  initGallery();
  initCounters();
  initFilter();
  initFaq();
  initContactForm();
  initChrome();
  initCloudCarousel();
  initClickLogo(); // logo burst wherever the user clicks/taps
}

boot();
