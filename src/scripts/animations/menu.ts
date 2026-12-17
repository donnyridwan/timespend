import { gsap } from "gsap";
import { getLenis } from "./lenis";

const CLOSED = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";
const OPEN = "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)";
const LOCK_MS = 700;

/**
 * Mobile menu: the overlay drops like a curtain, links rise out of their masks
 * one after another, the footer follows. Closing reverses it quickly.
 */
export function initMenu({ reduced }: { reduced: boolean }) {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const overlay = document.querySelector<HTMLElement>("[data-menu]");
  if (!toggle || !overlay) return;

  const root = document.documentElement;
  const items = gsap.utils.toArray<HTMLElement>("[data-menu-item]", overlay);
  const footer = overlay.querySelector<HTMLElement>("[data-menu-footer]");
  let isOpen = false;
  let locked = false;
  let tl: gsap.core.Timeline | null = null;

  const setOpen = (next: boolean, force = false) => {
    if (next === isOpen || (locked && !force)) return;
    isOpen = next;
    locked = true;
    window.setTimeout(() => (locked = false), LOCK_MS);
    toggle.setAttribute("aria-expanded", String(next));
    tl?.kill();

    if (reduced) {
      root.classList.toggle("has-menu-open", next);
      gsap.set(overlay, { autoAlpha: next ? 1 : 0, clipPath: "none" });
      gsap.set([...items, footer], { clearProps: "all" });
      return;
    }

    const lenis = getLenis();

    if (next) {
      lenis?.stop();
      root.classList.add("has-menu-open");
      gsap.set(overlay, { autoAlpha: 1 });
      tl = gsap
        .timeline()
        .fromTo(overlay, { clipPath: CLOSED }, { clipPath: OPEN, duration: 1, ease: "power3.inOut" })
        .fromTo(
          items,
          { y: 80, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, stagger: 0.15, ease: "power3.out" },
          "<40%",
        )
        .fromTo(footer, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.inOut" }, "<60%");
    } else {
      tl = gsap
        .timeline({
          onComplete: () => {
            gsap.set(overlay, { autoAlpha: 0 });
            lenis?.start();
          },
        })
        .to(items, { y: -80, autoAlpha: 0, duration: 0.2, stagger: 0.05, ease: "power2.inOut" })
        .to(footer, { y: 80, autoAlpha: 0, duration: 0.2 }, "<")
        .to(overlay, { clipPath: CLOSED, duration: 0.4, ease: "power2.out" }, "<80%")
        .call(() => root.classList.remove("has-menu-open"), undefined, "<20%");
    }
  };

  toggle.addEventListener("click", () => setOpen(!isOpen));
  overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false, true)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false, true);
  });
  // The menu only exists below 768px; close it if the viewport grows past that.
  matchMedia("(min-width: 48rem)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false, true);
  });
}
