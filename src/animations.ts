/**
 * Developer Boy — animation engine.
 * Every moving part of the original site lives here:
 * rotating announcement, typing headline, white glitch/scan lines,
 * scroll reveals, counters, accordion gallery, filters and forms.
 * Pure TypeScript + requestAnimationFrame, no animation library.
 */
import { ANNOUNCEMENTS } from "./components";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* 1. Rotating announcement bar (top of every page)                    */
/* ------------------------------------------------------------------ */
export function initAnnouncement(): void {
  const el = document.querySelector<HTMLElement>("[data-announce]");
  if (!el) return;
  let index = 0;
  window.setInterval(() => {
    el.classList.add("is-leaving");
    window.setTimeout(() => {
      index = (index + 1) % ANNOUNCEMENTS.length;
      el.textContent = ANNOUNCEMENTS[index];
      el.classList.remove("is-leaving");
      el.classList.add("is-entering");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => el.classList.remove("is-entering")),
      );
    }, 350);
  }, 2600);
}

/* ------------------------------------------------------------------ */
/* 2. Typing headline — "Shipping Ideas" / "Engineering Interfaces"    */
/* ------------------------------------------------------------------ */
export function initTyping(phrases: string[]): void {
  const el = document.querySelector<HTMLElement>("[data-typing]");
  if (!el) return;
  if (prefersReducedMotion) {
    el.textContent = phrases[0];
    return;
  }
  let phrase = 0;
  let chars = 0;
  let deleting = false;

  const tick = (): void => {
    const current = phrases[phrase];
    chars += deleting ? -1 : 1;
    el.textContent = current.slice(0, chars);

    let delay = deleting ? 42 : 82;
    if (!deleting && chars === current.length) {
      delay = 1900; // hold the finished phrase, like the original
      deleting = true;
    } else if (deleting && chars === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 380;
    }
    window.setTimeout(tick, delay);
  };
  tick();
}

/* ------------------------------------------------------------------ */
/* 3. White glitch / scan lines sweeping across the hero               */
/*    Random horizontal streaks burst in clusters, exactly the         */
/*    noisy CRT feel of the original hero.                             */
/* ------------------------------------------------------------------ */
interface Streak {
  y: number;
  x: number;
  length: number;
  speed: number;
  alpha: number;
  width: number;
  life: number;
}

export function initGlitch(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-glitch]");
  const host = canvas?.parentElement;
  if (!canvas || !host || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let streaks: Streak[] = [];
  let burstCooldown = 0;

  const resize = (): void => {
    canvas.width = host.clientWidth;
    canvas.height = host.clientHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const spawnBurst = (): void => {
    const count = 6 + Math.floor(Math.random() * 14);
    for (let i = 0; i < count; i++) {
      streaks.push({
        y: Math.random() * canvas.height,
        x: Math.random() * canvas.width * 0.7,
        length: 40 + Math.random() * 340,
        speed: 6 + Math.random() * 26,
        alpha: 0.25 + Math.random() * 0.75,
        width: Math.random() < 0.12 ? 3 : 1.4,
        life: 14 + Math.random() * 30,
      });
    }
  };

  const frame = (): void => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    burstCooldown -= 1;
    if (burstCooldown <= 0) {
      spawnBurst();
      burstCooldown = 26 + Math.random() * 70; // quiet gaps between bursts
    }
    streaks = streaks.filter((s) => s.life > 0);
    for (const s of streaks) {
      s.x += s.speed;
      s.life -= 1;
      const fade = Math.min(1, s.life / 12);
      ctx.strokeStyle = `rgba(255,255,255,${(s.alpha * fade).toFixed(3)})`;
      ctx.lineWidth = s.width;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.length, s.y + (Math.random() - 0.5) * 2);
      ctx.stroke();
      // Occasional doubled "echo" line, a signature of the original effect.
      if (s.width > 2) {
        ctx.strokeStyle = `rgba(255,255,255,${(s.alpha * fade * 0.4).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(s.x - 18, s.y + 5);
        ctx.lineTo(s.x + s.length * 0.7, s.y + 5);
        ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  };
  frame();
}

/* ------------------------------------------------------------------ */
/* 4. Scroll reveal — sections fade/rise in as they enter view         */
/* ------------------------------------------------------------------ */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );
  items.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------------ */
/* 5. Expanding accordion gallery (Web Engineering & Architecture)     */
/* ------------------------------------------------------------------ */
export function initGallery(): void {
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
  if (!panels.length) return;
  const activate = (panel: HTMLElement): void => {
    panels.forEach((p) => p.classList.toggle("is-active", p === panel));
  };
  panels.forEach((panel) => {
    panel.addEventListener("mouseenter", () => activate(panel));
    panel.addEventListener("click", () => activate(panel));
    panel.addEventListener("focus", () => activate(panel));
  });
}

/* ------------------------------------------------------------------ */
/* 6. Animated stat counters (About page)                              */
/* ------------------------------------------------------------------ */
export function initCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>("[data-count]");
  if (!counters.length) return;
  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.count ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min(1, (now - start) / 1600);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          run(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  counters.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------------ */
/* 7. Category filter (Projects / Blog grids)                          */
/* ------------------------------------------------------------------ */
export function initFilter(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter]"));
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-category]"));
  if (!buttons.length || !cards.length) return;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.toggle("is-active", b === button));
      const wanted = button.dataset.filter ?? "all";
      cards.forEach((card) => {
        const show = wanted === "all" || card.dataset.category === wanted;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.remove("is-visible");
          requestAnimationFrame(() => card.classList.add("is-visible"));
        }
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* 8. FAQ accordion (Contact page)                                     */
/* ------------------------------------------------------------------ */
export function initFaq(): void {
  document.querySelectorAll<HTMLElement>("[data-faq]").forEach((item) => {
    const button = item.querySelector<HTMLButtonElement>("button");
    button?.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
}

/* ------------------------------------------------------------------ */
/* 9. Contact form — validates and confirms without a backend          */
/* ------------------------------------------------------------------ */
export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector<HTMLElement>("[data-form-note]");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (note) {
      note.textContent = "Thank you — your message has been received. We will get back to you soon.";
      note.classList.add("is-success");
    }
    form.reset();
  });
}

/* ------------------------------------------------------------------ */
/* 10. Mobile nav toggle + blue back-to-top button                     */
/* ------------------------------------------------------------------ */
export function initChrome(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  toggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open") ?? false;
    toggle.setAttribute("aria-expanded", String(open));
  });

  const topButton = document.querySelector<HTMLButtonElement>("[data-back-to-top]");
  if (!topButton) return;
  const onScroll = (): void => {
    topButton.classList.toggle("is-shown", window.scrollY > 420);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topButton.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }),
  );
}

