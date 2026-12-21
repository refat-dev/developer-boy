/**
 * Developer Boy — animation engine.
 * Every moving part of the original site lives here:
 * rotating announcement, typing headline, white glitch/scan lines,
 * scroll reveals, counters, accordion gallery, filters and forms.
 * Pure TypeScript + requestAnimationFrame, no animation library.
 */
import { ANNOUNCEMENTS } from "./components";
import { logoMark } from "./icons";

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
/* 10. Mobile nav toggle                                               */
/* ------------------------------------------------------------------ */
export function initChrome(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  toggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open") ?? false;
    toggle.setAttribute("aria-expanded", String(open));
  });
}

/* ------------------------------------------------------------------ */
/* 11. Software & Cloud curved carousel                                */
/*     Cards auto-loop right-to-left along a shallow 3D arc.          */
/*     Dragging spins the arc with momentum; on release it eases       */
/*     back to the gentle auto-loop speed. Mouse + touch via          */
/*     Pointer Events, one rAF loop, transform-only updates.          */
/* ------------------------------------------------------------------ */
export function initCloudCarousel(): void {
  const viewport = document.querySelector<HTMLElement>("[data-cloud-carousel]");
  const track = document.querySelector<HTMLElement>("[data-cloud-track]");
  if (!viewport || !track) return;

  // Duplicate the card set so the loop wraps seamlessly.
  const originals = Array.from(track.children) as HTMLElement[];
  if (!originals.length) return;
  originals.forEach((card) => track.appendChild(card.cloneNode(true)));
  const cards = Array.from(track.children) as HTMLElement[];

  const AUTO_SPEED = prefersReducedMotion ? 0 : -0.55; // px/frame, right-to-left
  let offset = 0;
  let velocity = AUTO_SPEED;
  let setWidth = 0;
  let dragging = false;
  let lastX = 0;
  let dragVelocity = 0;

  const measure = (): void => {
    // Width of one full card set (half the doubled track).
    setWidth = track.scrollWidth / 2;
  };
  measure();
  window.addEventListener("resize", measure);

  viewport.addEventListener("pointerdown", (event) => {
    dragging = true;
    lastX = event.clientX;
    dragVelocity = 0;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    lastX = event.clientX;
    offset += dx;
    dragVelocity = dx; // px per move event, becomes spin momentum
  });
  const endDrag = (): void => {
    if (!dragging) return;
    dragging = false;
    velocity = dragVelocity * 1.6; // fling: spin fast, then decay
    viewport.classList.remove("is-dragging");
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  // A drag must not trigger the card links on release.
  viewport.addEventListener(
    "click",
    (event) => {
      if (Math.abs(dragVelocity) > 2) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true,
  );

  const frame = (): void => {
    if (!dragging) {
      offset += velocity;
      // Momentum decays smoothly back to the auto-loop speed.
      velocity += (AUTO_SPEED - velocity) * 0.035;
    }
    if (setWidth > 0) {
      offset = ((offset % setWidth) + setWidth) % setWidth;
      if (offset > 0) offset -= setWidth; // keep in [-setWidth, 0]
    }
    track.style.transform = `translate3d(${offset}px, 0, 0)`;

    // Curve: each card tilts and dips by its distance from centre,
    // like cards riding around a wide cylinder.
    const centre = viewport.clientWidth / 2;
    for (const card of cards) {
      const cardCentre = card.offsetLeft + offset + card.offsetWidth / 2;
      const dx = cardCentre - centre;
      const tilt = Math.max(-34, Math.min(34, dx * -0.026));
      const dip = Math.min(56, (dx * dx) / 9000);
      const scale = Math.max(0.86, 1 - Math.abs(dx) / 5200);
      card.style.transform =
        `translateY(${dip.toFixed(1)}px) rotateY(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }
    requestAnimationFrame(frame);
  };
  frame();
}

/* ------------------------------------------------------------------ */
/* 12. Cursor click effect — the Developer Boy logo pops wherever     */
/*     the user clicks/taps: logo scales in with a slight rotation,   */
/*     a ring ripples out, sparkles burst, then the logo floats up    */
/*     and fades (~820ms). Pure decoration: the burst layer is        */
/*     pointer-events:none and listeners are passive, so links and    */
/*     buttons are never blocked or delayed.                          */
/* ------------------------------------------------------------------ */
export function initClickLogo(): void {
  if (prefersReducedMotion) return;

  const MAX_ACTIVE = 12; // cap simultaneous bursts on rapid clicking
  const MAX_MOVE = 8; // px — beyond this it was a drag/selection, not a click
  const MAX_HOLD = 600; // ms — long-presses don't count as clicks
  let active: HTMLElement[] = [];
  let downX = 0;
  let downY = 0;
  let downAt = 0;
  let downId: number | null = null;

  const spawn = (x: number, y: number): void => {
    // Keep rapid clicking pretty, not chaotic: drop the oldest burst.
    while (active.length >= MAX_ACTIVE) active.shift()?.remove();

    const burst = document.createElement("div");
    burst.className = "click-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;

    // Expanding ripple rings (second one delayed, softer).
    burst.innerHTML =
      `<span class="click-burst-ring"></span>` +
      `<span class="click-burst-ring is-delayed"></span>` +
      `<span class="click-burst-logo">${logoMark}</span>`;

    // Sparkle particles flying out in every direction.
    const particles = 8;
    for (let i = 0; i < particles; i++) {
      const angle = (i / particles) * Math.PI * 2 + Math.random() * 0.5;
      const distance = 34 + Math.random() * 26;
      const dot = document.createElement("span");
      dot.className = i % 3 === 0 ? "click-burst-particle is-spark" : "click-burst-particle";
      dot.style.setProperty("--dx", `${(Math.cos(angle) * distance).toFixed(1)}px`);
      dot.style.setProperty("--dy", `${(Math.sin(angle) * distance).toFixed(1)}px`);
      dot.style.setProperty("--size", `${(3 + Math.random() * 3).toFixed(1)}px`);
      burst.appendChild(dot);
    }

    document.body.appendChild(burst);
    active.push(burst);
    window.setTimeout(() => {
      burst.remove();
      active = active.filter((el) => el !== burst);
    }, 900);
  };

  // Track the press, fire on release — so text-selection drags,
  // carousel drags and scroll swipes never trigger the effect.
  window.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0) return; // no right/middle click
      downId = event.pointerId;
      downX = event.clientX;
      downY = event.clientY;
      downAt = performance.now();
    },
    { passive: true },
  );
  window.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerId !== downId || event.button !== 0) return;
      downId = null;
      const moved = Math.hypot(event.clientX - downX, event.clientY - downY);
      if (moved > MAX_MOVE || performance.now() - downAt > MAX_HOLD) return;
      spawn(event.clientX, event.clientY);
    },
    { passive: true },
  );
  window.addEventListener(
    "pointercancel",
    () => {
      downId = null;
    },
    { passive: true },
  );
}
